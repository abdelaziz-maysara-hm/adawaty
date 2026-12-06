import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseJsonc } from 'jsonc-parser';

import { REDIRECT_PRESETS, TOOL_REDIRECTS, redirectLocationFor, redirectRunWorkerFirstPatterns } from '../../worker/tool-redirects.js';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDir, '../..');

/**
 * worker-entry.js is the single most consequential file added in this
 * session: it's the Worker script for the SAME Cloudflare project that
 * serves the entire live site (adawaty.tools), merged after the
 * separate `adawaty-workers` project was deleted. A bug here has a
 * fundamentally different blast radius than a bug in any tool's own
 * code -- it could, in principle, break every page on the site, not
 * just one tool.
 *
 * The safety design this file relies on: wrangler.jsonc's
 * `assets.run_worker_first: ["/api/*"]` means this Worker script is
 * only invoked at all for /api/* requests -- every other request is
 * served directly from static assets and never touches this file's
 * code. A second, independent guard inside the code itself
 * (`if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(...)`)
 * backs this up in case that configuration is ever changed by mistake.
 * All /api/* logic is wrapped in a single top-level try/catch, so an
 * unexpected error can only ever produce a JSON error response, never
 * an unhandled exception.
 *
 * This suite verifies both the static configuration (wrangler.jsonc)
 * AND the actual runtime behavior via mocked env.ASSETS/env.AI objects
 * (Node has no `caches` or Cloudflare-specific globals, but the
 * routing and error-handling logic itself is plain JavaScript and
 * fully exercisable this way) -- not just that the right strings
 * appear in the source.
 */

// ---------------------------------------------------------------------------
// Static configuration
// ---------------------------------------------------------------------------

{
    const wranglerConfigSource = await readFile(path.join(projectRoot, 'wrangler.jsonc'), 'utf8');
    const parseErrors = [];
    const wranglerConfig = parseJsonc(wranglerConfigSource, parseErrors, { allowTrailingComma: true });
    assert.equal(parseErrors.length, 0, `wrangler.jsonc must be valid JSONC (comments allowed, since this file genuinely contains them -- both here and as read by Wrangler itself): ${JSON.stringify(parseErrors)}`);
    assert.equal(wranglerConfig.main, 'worker-entry.js');
    assert.equal(wranglerConfig.assets?.directory, '.');
    assert.deepEqual(
        wranglerConfig.assets?.run_worker_first,
        ['/api/*', ...redirectRunWorkerFirstPatterns()],
        'run_worker_first must be scoped to /api/* and the exact paths of merged tools (worker/tool-redirects.js) -- this is what guarantees a bug in the Worker can never affect normal page serving. A bare `true` here would route every single request through this Worker script first, losing that guarantee entirely.',
    );
    assert.equal(
        wranglerConfig.assets?.not_found_handling,
        '404-page',
        'unknown paths must serve the nearest 404.html with HTTP 404, not an empty body or a soft 200',
    );
    assert.equal(
        wranglerConfig.workers_dev,
        false,
        'workers.dev must stay off so the site is only served on adawaty.tools',
    );
}

// ---------------------------------------------------------------------------
// Runtime behavior, via mocked Cloudflare-specific bindings
// ---------------------------------------------------------------------------

const { default: worker } = await import(path.join(projectRoot, 'worker-entry.js'));

function makeMockEnv({ aiImpl } = {}) {
    let assetsFetchCalled = false;
    return {
        env: {
            ASSETS: {
                fetch: async () => {
                    assetsFetchCalled = true;
                    return new Response('mock asset content', { status: 200 });
                },
            },
            AI: { run: aiImpl ?? (async () => ({ response: 'mock summary' })) },
        },
        wasAssetsFetchCalled: () => assetsFetchCalled,
    };
}

// Merged tools: a real 301 from the Worker, query string kept, nothing else touched.
{
    const merged = Object.keys(TOOL_REDIRECTS);
    assert.equal(merged.length, 60, '13 image converters (0.5.165) and 47 more tools (0.5.166) are merged');
    for (const id of merged) {
        for (const prefix of ['', '/en']) {
            for (const suffix of ['/', '', '/index.html']) {
                const { env, wasAssetsFetchCalled } = makeMockEnv();
                const response = await worker.fetch(new Request(`https://adawaty.tools${prefix}/tools/${id}${suffix}?utm_source=x&a=1`), env);
                assert.equal(response.status, 301, `${prefix}/tools/${id}${suffix} must answer 301`);
                assert.equal(
                    response.headers.get('location'),
                    `https://adawaty.tools${prefix}/tools/${TOOL_REDIRECTS[id]}/?utm_source=x&a=1${Object.entries(REDIRECT_PRESETS[id]).map(([key, value]) => `&${key}=${encodeURIComponent(value)}`).join('')}`,
                    `${prefix}/tools/${id}${suffix}: Location must keep the language and the query string and add the old settings after it`,
                );
                assert.ok(!wasAssetsFetchCalled(), 'a merged-tool redirect must not touch the assets');
            }
        }
    }
    const noQuery = await worker.fetch(new Request('https://adawaty.tools/tools/png-to-jpg-converter/'), makeMockEnv().env);
    assert.equal(noQuery.headers.get('location'), 'https://adawaty.tools/tools/image-format-converter/?target=jpg', 'the old settings become the query string');
    const noPreset = await worker.fetch(new Request('https://adawaty.tools/en/tools/jpg-to-pdf-converter/'), makeMockEnv().env);
    assert.equal(noPreset.headers.get('location'), 'https://adawaty.tools/en/tools/images-to-pdf-converter/', 'a merge without settings has no stray "?"');
    assert.equal(
        redirectLocationFor('https://adawaty.tools/tools/compress-image-to-50kb/?targetKb=70&x=1'),
        'https://adawaty.tools/tools/compress-image-to-target-size/?targetKb=70&x=1',
        'a value the visitor already put in the link wins over the old page\'s setting',
    );
    assert.equal(
        redirectLocationFor('https://adawaty.tools/tools/speed-converter/'),
        'https://adawaty.tools/tools/unit-converter/?from=speed%3AkilometreHour&to=speed%3AmileHour',
    );
    const head = await worker.fetch(new Request('https://adawaty.tools/tools/png-to-jpg-converter/', { method: 'HEAD' }), makeMockEnv().env);
    assert.equal(head.status, 301);
    // Not redirected: unrelated tool paths, look-alike ids, other methods.
    assert.equal(redirectLocationFor('https://adawaty.tools/tools/pdf-merge/'), null);
    assert.equal(redirectLocationFor('https://adawaty.tools/tools/png-to-jpg-converter-x/'), null);
    assert.equal(redirectLocationFor('https://adawaty.tools/tools/image-format-converter/'), null);
    assert.equal(redirectLocationFor('https://adawaty.tools/best/png-to-jpg-converter/'), null);
    const post = makeMockEnv();
    const postResponse = await worker.fetch(new Request('https://adawaty.tools/tools/png-to-jpg-converter/', { method: 'POST', body: 'x' }), post.env);
    assert.equal(postResponse.status, 200, 'only GET and HEAD are redirected; anything else falls through to the assets');
    assert.ok(post.wasAssetsFetchCalled());
    // The target of every redirect must be a live tool page.
    const { getToolDefinition } = await import('../../src/product/tool-definitions.js');
    for (const target of new Set(Object.values(TOOL_REDIRECTS))) assert.ok(getToolDefinition(target), `${target} must exist`);
    for (const id of merged) assert.equal(getToolDefinition(id), null, `${id} must be retired, not served next to its redirect`);

    // Presets must name real inputs of the target tool and values it accepts.
    for (const id of merged) {
        const target = getToolDefinition(TOOL_REDIRECTS[id]);
        for (const [key, value] of Object.entries(REDIRECT_PRESETS[id])) {
            const input = target.inputs.find((candidate) => candidate.id === key);
            assert.ok(input, `${id}: preset ${key} is not an input of ${target.id}`);
            if (input.type === 'select') assert.ok(input.options.some((option) => option.value === value), `${id}: ${key}=${value} is not an option of ${target.id}`);
            else assert.ok(input.type === 'number' && Number(value) >= input.min && Number(value) <= input.max, `${id}: ${key}=${value} is out of range`);
        }
        const unitPair = REDIRECT_PRESETS[id].from;
        if (unitPair) assert.equal(unitPair.split(':')[0], REDIRECT_PRESETS[id].to.split(':')[0], `${id}: from and to are in different unit categories`);
    }

    // run_worker_first: within wrangler's limit of 100 rules, no rule hidden by another,
    // every redirect matched in both languages, and every glob in use.
    const patterns = redirectRunWorkerFirstPatterns();
    assert.ok(patterns.length + 1 <= 100, 'wrangler allows at most 100 run_worker_first rules (including /api/*)');
    for (const rule of ['/api/*', ...patterns]) {
        if (rule.endsWith('*')) {
            assert.equal(['/api/*', ...patterns].find((other) => other !== rule && other.startsWith(rule.slice(0, -1))), undefined, `${rule} makes another rule redundant, which wrangler rejects`);
        }
    }
    const globToRegExp = (glob) => new RegExp(`^${glob.split('*').map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
    const matchers = patterns.map((pattern) => ({ pattern, regExp: globToRegExp(pattern) }));
    for (const id of merged) {
        for (const prefix of ['', '/en']) {
            for (const suffix of ['/', '', '/index.html']) {
                const requestPath = `${prefix}/tools/${id}${suffix}`;
                assert.ok(matchers.some(({ regExp }) => regExp.test(requestPath)), `${requestPath} must be matched by a run_worker_first rule, or static assets would answer it`);
            }
        }
    }
    for (const { pattern, regExp } of matchers) {
        assert.ok(merged.some((id) => regExp.test(pattern.startsWith('/en') ? `/en/tools/${id}/` : `/tools/${id}/`)), `${pattern} matches no merged tool; remove it`);
    }
}

{
    const { env, wasAssetsFetchCalled } = makeMockEnv();
    const response = await worker.fetch(new Request('https://adawaty.tools/tools/pdf-merge/'), env);
    assert.equal(response.status, 200);
    assert.ok(wasAssetsFetchCalled(), 'a normal page request must be served via env.ASSETS.fetch(), never touching the /api/* logic at all');
}

{
    // caches.default doesn't exist in this Node test environment (it's
    // a Cloudflare-specific global), so handleCurrencyRates() will
    // throw here -- what matters is that the top-level try/catch turns
    // that into a clean JSON error response, not an unhandled
    // exception, and critically, that it does NOT fall through to
    // ASSETS.fetch() (an /api/* request must never silently serve HTML
    // instead of JSON).
    const { env, wasAssetsFetchCalled } = makeMockEnv();
    const response = await worker.fetch(new Request('https://adawaty.tools/api/currency-rates?base=USD'), env);
    assert.equal(typeof response.status, 'number');
    assert.ok(response.status >= 400, 'an internal error in /api/* logic must produce an error status, not a silent 200');
    const body = await response.json();
    assert.ok(body.error, 'an /api/* error response must be structured JSON with an error field, not an unhandled crash');
    assert.ok(!wasAssetsFetchCalled(), 'an /api/* request must never fall through to serving a static asset, even when its own logic fails internally');
}

{
    // The core same-origin fix: a request with NO Origin header (the
    // normal case for a same-origin GET from the site's own pages)
    // must not be rejected as if it were an unauthorized cross-site
    // request.
    const { env } = makeMockEnv();
    const response = await worker.fetch(new Request('https://adawaty.tools/api/currency-rates?base=USD', { method: 'GET' }), env);
    assert.notEqual(response.status, 403, 'a request with no Origin header (the normal same-origin case) must not be rejected as origin_not_allowed');
}

{
    // A genuine cross-origin request (Origin header present, and not
    // adawaty.tools) must still be rejected -- the origin allowlist
    // must still do its job for actual third-party requests, not be
    // disabled entirely.
    const { env } = makeMockEnv();
    const response = await worker.fetch(
        new Request('https://adawaty.tools/api/currency-rates?base=USD', {
            method: 'GET',
            headers: { Origin: 'https://some-other-site.example' },
        }),
        env,
    );
    assert.equal(response.status, 403);
    const body = await response.json();
    assert.equal(body.error, 'origin_not_allowed');
}

{
    // An unknown /api/* path must return a clean 404, not fall through
    // to serving a static asset (which would silently serve an HTML
    // page where a caller expected JSON).
    const { env, wasAssetsFetchCalled } = makeMockEnv();
    const response = await worker.fetch(new Request('https://adawaty.tools/api/this-route-does-not-exist'), env);
    assert.equal(response.status, 404);
    assert.ok(!wasAssetsFetchCalled());
}

{
    // A thrown error from env.AI.run() (e.g. a genuine Workers AI
    // outage) must produce a clean JSON error response with the fallback
    // flag, never an unhandled exception. The quota Durable Object is
    // mocked in memory; see ai-routes.integration.mjs for the full suite.
    const { mockQuotaNamespace } = await import('./ai-mocks.js');
    const { env } = makeMockEnv({ aiImpl: async () => { throw new Error('simulated Workers AI outage'); } });
    env.AI_QUOTA = mockQuotaNamespace();
    const response = await worker.fetch(
        new Request('https://adawaty.tools/api/summarize', {
            method: 'POST',
            body: JSON.stringify({ text: 'A sentence to summarize.', language: 'en' }),
            headers: { 'Content-Type': 'application/json', Origin: 'https://adawaty.tools' },
        }),
        env,
    );
    assert.equal(response.status, 502);
    const body = await response.json();
    assert.equal(body.error, 'ai_failed');
    assert.equal(body.fallback, true);
}

{
    // Without the quota binding the AI routes stay closed (the tools fall
    // back to their in-browser modes) instead of calling Workers AI unmetered.
    let aiCalled = false;
    const { env } = makeMockEnv({ aiImpl: async () => { aiCalled = true; return {}; } });
    const response = await worker.fetch(
        new Request('https://adawaty.tools/api/ai/summarize', {
            method: 'POST',
            body: JSON.stringify({ text: 'x' }),
            headers: { 'Content-Type': 'application/json', 'Sec-Fetch-Site': 'same-origin' },
        }),
        env,
    );
    assert.equal(response.status, 503);
    assert.equal((await response.json()).error, 'ai_unavailable');
    assert.equal(aiCalled, false);
}

console.log('worker-entry.js safety design verified: run_worker_first scoping, ASSETS fallback, error isolation, and the same-origin fix to the origin check.');

// END OF FILE

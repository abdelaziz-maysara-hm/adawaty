#!/usr/bin/env node
/**
 * Browser smoke test for every published Adawaty tool.
 *
 * For each tool page under tools/<id>/ (English URL /en/tools/<id>/) it:
 *   1. loads the page in headless Chromium from a local static server,
 *   2. reads the tool's own input definition,
 *   3. fills realistic values / uploads generated sample files,
 *   4. presses the real submit button and waits for the result,
 *   5. downloads any output file and checks it (type, size, ffprobe/pdfinfo),
 *   6. records PASS / PARTIAL / FAIL with the reason.
 *
 * Usage:
 *   npm run test:smoke                       # all tools
 *   npm run test:smoke -- --only=word-counter,pdf-merger
 *   npm run test:smoke -- --concurrency=6 --base=https://adawaty.tools
 *
 * Results: .tool-smoke/results.json (+ downloads/, shots/). Exit code is
 * non-zero when any tool FAILs, unless --no-fail is passed.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
import { startServer } from './server.mjs';
import { makePdfFixtures } from './make-pdf-fixtures.mjs';
import { pickFiles, pickNumber, pickText } from './inputs.mjs';
import { checkOutput } from './check-output.mjs';
import { customScenarios } from './custom-scenarios.mjs';
import { checkPdfOverride } from './pdf-checks.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const args = Object.fromEntries(process.argv.slice(2).map((arg) => {
    const [key, ...rest] = arg.replace(/^--/, '').split('=');
    return [key, rest.length ? rest.join('=') : true];
}));
const outDir = path.resolve(root, args.out ?? '.tool-smoke');
const fixtures = path.join(outDir, 'fixtures');
const downloads = path.join(outDir, 'downloads');
const shots = path.join(outDir, 'shots');
for (const dir of [outDir, fixtures, downloads, shots]) mkdirSync(dir, { recursive: true });

const overrides = JSON.parse(readFileSync(path.join(here, 'overrides.json'), 'utf8'));
const concurrency = Number(args.concurrency ?? 4);
const toolTimeout = Number(args.timeout ?? 180000);

if (!existsSync(path.join(fixtures, 'photo.jpg')) || !existsSync(path.join(fixtures, 'photo.heic'))) {
    const python = process.env.PYTHON ?? 'python3';
    execFileSync(python, [path.join(here, 'make-fixtures.py'), fixtures], { stdio: 'inherit' });
}
if (!existsSync(path.join(fixtures, 'speech.mp3'))) {
    execFileSync(process.env.PYTHON ?? 'python3', [path.join(here, 'make-fixtures.py'), fixtures, 'speech'], { stdio: 'inherit' });
}
if (!existsSync(path.join(fixtures, 'multi.pdf')) || !existsSync(path.join(fixtures, 'translate-ar.pdf'))) await makePdfFixtures(fixtures);

let ids = readdirSync(path.join(root, 'tools'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
if (args.only) {
    const wanted = new Set(String(args.only).split(','));
    ids = ids.filter((id) => wanted.has(id));
}
if (args.from) ids = ids.slice(Number(args.from));
if (args.limit) ids = ids.slice(0, Number(args.limit));

const resultsPath = path.join(outDir, 'results.json');
const previous = args.resume && existsSync(resultsPath) ? JSON.parse(readFileSync(resultsPath, 'utf8')) : {};
if (args.resume) ids = ids.filter((id) => previous[id]?.status !== 'PASS');

let server;
let base = args.base;
if (!base) {
    ({ server, origin: base } = await startServer(root));
}
const browser = await chromium.launch({
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--enable-unsafe-swiftshader'],
});
const SUSPICIOUS = /NaN|undefined|Infinity|\[object \w+\]|Invalid Date|\bnull\b/;
const IGNORED_ERROR = /Failed to load resource: net::ERR_FAILED|googlesyndication|adsbygoogle|doubleclick|goatcounter|gtag|googletagmanager|Failed to load resource.*(favicon|ads)|net::ERR_BLOCKED_BY_CLIENT|ERR_NAME_NOT_RESOLVED|status of 404.*\/api\//i;

const results = { ...previous };

async function newPage(context, record) {
    const page = await context.newPage();
    await page.route(/googlesyndication|doubleclick|goatcounter|googletagmanager|google-analytics|gc\.zgo\.at/, (route) => route.abort());
    page.on('request', (request) => {
        try {
            const url = new URL(request.url());
            if (!['127.0.0.1', 'localhost'].includes(url.hostname) && !url.protocol.startsWith('blob') && !url.protocol.startsWith('data')) {
                record.hosts = [...new Set([...(record.hosts ?? []), url.hostname])];
            }
            if (url.origin === new URL(base).origin && url.pathname.startsWith('/api/')) record.api = [...new Set([...(record.api ?? []), url.pathname])];
        } catch { /* ignore */ }
    });
    page.on('pageerror', (error) => record.console.push('pageerror: ' + String(error.message ?? error).slice(0, 200)));
    page.on('console', (message) => {
        if (message.type() === 'error' && !IGNORED_ERROR.test(message.text())) record.console.push(message.text().slice(0, 200));
    });
    return page;
}

async function inspect(page) {
    return page.evaluate(async () => {
        const host = document.querySelector('[data-tool-page]');
        const id = host.dataset.toolPage;
        const file = host.dataset.toolDefinitionFile;
        const pageScript = document.querySelector('script[src*="tool-page.js"]');
        const module = await import(new URL(file, pageScript.src).href);
        let tool = null;
        for (const value of Object.values(module)) {
            if (Array.isArray(value)) { tool = value.find((t) => t?.id === id) ?? tool; }
            else if (value && typeof value === 'object' && id in value) { tool = value[id]; }
            if (tool) break;
        }
        const en = (x) => (x && typeof x === 'object' ? (x.en ?? '') : (x ?? ''));
        const inputs = [...document.querySelectorAll('#tool-form [name]')].map((element) => {
            const def = tool?.inputs?.find((i) => i.id === element.name) ?? {};
            return {
                id: element.name, type: element.tagName === 'SELECT' ? 'select' : element.tagName === 'TEXTAREA' ? 'textarea' : element.type,
                accept: element.accept || def.accept || '', multiple: element.multiple, required: element.required,
                min: element.min, max: element.max, value: element.value, defaultValue: def.defaultValue,
                placeholderEn: element.placeholder || en(def.placeholder), options: element.tagName === 'SELECT' ? [...element.options].map((o) => o.value) : [],
            };
        });
        return { id, file, title: en(tool?.title), hasProcess: typeof tool?.process === 'function', inputs };
    });
}

async function fillForm(page, toolId, definition, record, override = overrides[toolId] ?? {}) {
    let fileIndex = 0;
    for (const input of definition.inputs) {
        const selector = `#tool-form [name="${input.id}"]`;
        const forced = override.values?.[input.id];
        if (input.type === 'file') {
            let files = override.files?.[input.id] ?? (override.fileSets ? override.fileSets[fileIndex++] : null) ?? pickFiles(toolId, input);
            if (!input.multiple) files = files.slice(0, 1);
            record.files.push(...files);
            await page.setInputFiles(selector, files.map((f) => path.join(fixtures, f)));
            // Some tools read the chosen file to prefill other fields; let that finish first.
            if (override.waitAfterFile) await page.waitForFunction(override.waitAfterFile, null, { timeout: 30000 });
            continue;
        }
        if (forced !== undefined) {
            if (input.type === 'select') await page.selectOption(selector, String(forced));
            else if (input.type === 'checkbox') await page.setChecked(selector, Boolean(forced));
            else await page.fill(selector, String(forced));
            continue;
        }
        if (['select', 'checkbox', 'radio', 'range', 'hidden'].includes(input.type)) continue;
        if (input.type === 'number') { if (!input.value) await page.fill(selector, pickNumber(input)); continue; }
        if (input.type === 'date') { if (!input.value) await page.fill(selector, '1995-06-15'); continue; }
        if (input.type === 'datetime-local') { if (!input.value) await page.fill(selector, '2026-11-19T10:30'); continue; }
        if (input.type === 'time') { if (!input.value) await page.fill(selector, '10:30'); continue; }
        if (input.type === 'month') { if (!input.value) await page.fill(selector, '2026-11'); continue; }
        if (input.type === 'color') { await page.fill(selector, '#5eead4'); continue; }
        if (input.value) continue;
        if (!input.required && !input.placeholderEn) continue;
        await page.fill(selector, pickText(toolId, input));
    }
}

async function runGeneric(page, toolId, record) {
    const { variants = [], ...main } = overrides[toolId] ?? {};
    await runGenericOnce(page, toolId, record, main, '');
    // Extra runs with other sample files/values (for example a second kind of input).
    for (const [index, variant] of variants.entries()) {
        if (record.status === 'FAIL') break;
        // Variants that rely on the local AI mock (for example ?ai=exhausted) only run against the local server.
        if (variant.localOnly && args.base) continue;
        const sub = { id: toolId, status: 'FAIL', reason: '', files: [], console: record.console };
        await runGenericOnce(page, toolId, sub, { ...variant }, `#${index + 2}`);
        record.files.push(...sub.files);
        record.variants = [...(record.variants ?? []), { status: sub.status, reason: sub.reason, details: sub.details }];
        if (sub.status !== 'PASS') {
            record.status = sub.status === 'FAIL' ? 'FAIL' : (record.status === 'PASS' ? 'PARTIAL' : record.status);
            record.reason = `${record.reason ? `${record.reason}; ` : ''}variant ${index + 2}: ${sub.reason}`.slice(0, 400);
        }
    }
}

async function runGenericOnce(page, toolId, record, override, tag) {
    const url = `${base}/en/tools/${toolId}/${override.query ?? ''}`;
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForSelector('#tool-form [type=submit]', { timeout: 30000 });
    const definition = await inspect(page);
    record.title = definition.title;
    record.kind = definition.inputs.some((i) => i.type === 'file') ? 'file' : 'form';
    await fillForm(page, toolId, definition, record, override);
    if (override.drag) {
        // Drag across a tool's own preview (fractions of the element's box), like a user marking an area.
        const target = page.locator(override.drag.selector);
        await target.waitFor({ state: 'visible', timeout: 30000 });
        await page.waitForTimeout(500);
        await target.evaluate((element) => { element.scrollIntoView({ block: 'start', behavior: 'instant' }); window.scrollBy({ top: -140, behavior: 'instant' }); });
        const box = await target.boundingBox();
        const at = ([fx, fy]) => [box.x + box.width * fx, box.y + box.height * fy];
        await page.mouse.move(...at(override.drag.from));
        await page.mouse.down();
        await page.mouse.move(...at(override.drag.to), { steps: 8 });
        await page.mouse.up();
    }
    // Cloud engines ask for consent once per visit; accept it for the runs that pick the cloud.
    const acceptDialog = (dialog) => dialog.accept().catch(() => {});
    if (override.values?.engine === 'cloud' && !override.declineCloud) page.on('dialog', acceptDialog);
    await page.click('#tool-form [type=submit]');
    const invalid = await page.evaluate(() => [...document.querySelectorAll('#tool-form :invalid')].map((e) => `${e.name}: ${e.validationMessage}`));
    if (invalid.length) {
        record.status = 'FAIL';
        record.reason = 'form validation blocks the sample input: ' + invalid.join('; ').slice(0, 240);
        return;
    }
    await page.waitForFunction(() => {
        const result = document.querySelector('#tool-result');
        const submit = document.querySelector('#tool-form [type=submit]');
        return result && !result.hidden && submit && !submit.disabled;
    }, null, { timeout: toolTimeout });
    page.off('dialog', acceptDialog);
    const out = await page.evaluate(() => ({
        error: document.querySelector('#tool-result').classList.contains('is-error'),
        value: document.querySelector('#result-value')?.textContent ?? '',
        label: document.querySelector('#result-label')?.textContent ?? '',
        details: document.querySelector('#result-details')?.textContent ?? '',
        download: !document.querySelector('#result-download')?.hidden,
        preview: !document.querySelector('#result-preview')?.hidden,
    }));
    record.value = out.value.slice(0, 300);
    record.label = out.label.slice(0, 200);
    record.details = out.details.slice(0, 600);
    if (out.error) {
        record.status = 'FAIL';
        record.reason = 'tool error: ' + `${out.label} ${out.details}`.trim().slice(0, 300);
        return;
    }
    const problems = [];
    if (out.download) {
        const [download] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.click('#result-download')]);
        const name = download.suggestedFilename() || 'output.bin';
        const saved = path.join(downloads, `${toolId}${tag ? `__v${tag.slice(1)}` : ''}__${name}`);
        await download.saveAs(saved);
        const check = checkOutput(saved, { pdfPassword: override.pdfPassword });
        record.download = { name, saved, ...check };
        problems.push(...check.problems);
    }
    const text = `${out.value} ${out.label} ${out.details}`;
    if (override.expect && !new RegExp(override.expect, 'i').test(text)) problems.push(`expected output /${override.expect}/ not found`);
    if (override.expectFile) {
        const saved = record.download?.saved ?? null;
        const content = saved && existsSync(saved) ? readFileSync(saved, 'utf8') : '';
        if (!new RegExp(override.expectFile, 'i').test(content)) problems.push(`expected file content /${override.expectFile}/ not found`);
    }
    if (override.expectPages && record.download?.info?.pages !== override.expectPages) problems.push(`expected ${override.expectPages} PDF pages, got ${record.download?.info?.pages}`);
    if (record.download && ['expectPdfText', 'forbidPdfText', 'forbidRawText', 'expectNotEncrypted', 'expectFormValues', 'expectNoFormFields'].some((key) => key in override)) {
        problems.push(...await checkPdfOverride(record.download.saved, override));
    } else if (['expectPdfText', 'forbidRawText', 'expectFormValues'].some((key) => key in override) && !record.download) {
        problems.push('expected a PDF download to check');
    }
    if (SUSPICIOUS.test(text) && !override.allowSuspicious) problems.push('suspicious output text: ' + text.match(SUSPICIOUS)[0]);
    if (!out.value.trim() && !out.download && !out.details.trim()) problems.push('empty result');
    if (override.negative) {
        // Second run with input that should be refused with a clear message.
        for (const [id, value] of Object.entries(override.negative.values ?? {})) {
            const selector = `#tool-form [name="${id}"]`;
            const tag = await page.$eval(selector, (element) => element.tagName);
            if (tag === 'SELECT') await page.selectOption(selector, String(value));
            else await page.fill(selector, String(value));
        }
        await page.click('#tool-form [type=submit]');
        await page.waitForFunction(() => {
            const submit = document.querySelector('#tool-form [type=submit]');
            return submit && !submit.disabled;
        }, null, { timeout: toolTimeout });
        await page.waitForTimeout(300);
        const negative = await page.evaluate(() => ({
            error: document.querySelector('#tool-result').classList.contains('is-error'),
            text: `${document.querySelector('#result-label')?.textContent ?? ''} ${document.querySelector('#result-details')?.textContent ?? ''}`,
        }));
        record.negative = negative.text.trim().slice(0, 200);
        if (!negative.error || !new RegExp(override.negative.expectError, 'i').test(negative.text)) {
            problems.push(`input that should be refused was not explained (got: ${negative.text.trim().slice(0, 120)})`);
        }
    }
    if (problems.length) {
        record.status = problems.some((p) => /empty file|unreadable|does not decompress|invalid JSON|no streams|duration is 0|pdfinfo failed|ffprobe failed|has no pages|missing .*xml|looks like|still in|still encrypted|form field|form still has|expected PDF text|structure error|expected a PDF download/.test(p)) ? 'FAIL' : 'PARTIAL';
        record.reason = problems.join('; ').slice(0, 400);
    } else {
        record.status = 'PASS';
    }
}

async function testTool(toolId) {
    const record = { id: toolId, status: 'FAIL', reason: '', files: [], console: [] };
    const started = Date.now();
    const context = await browser.newContext({ viewport: { width: 1100, height: 900 }, locale: 'en-US', acceptDownloads: true, permissions: ['microphone', 'camera', 'clipboard-read', 'clipboard-write'] });
    await context.addInitScript(() => { try { localStorage.setItem('adawaty-language', 'en'); } catch { /* ignore */ } });
    const page = await newPage(context, record);
    try {
        if (customScenarios[toolId]) {
            record.kind = 'custom';
            await customScenarios[toolId]({ page, base, fixtures, downloads, record, checkOutput });
        } else {
            await runGeneric(page, toolId, record);
        }
        const pageErrors = record.console.filter((c) => c.startsWith('pageerror'));
        if (record.status === 'PASS' && pageErrors.length) {
            record.status = 'PARTIAL';
            record.reason = 'uncaught page error: ' + pageErrors[0];
        }
    } catch (error) {
        record.status = 'FAIL';
        record.reason = 'harness: ' + String(error.message ?? error).split('\n')[0].slice(0, 300);
        await page.screenshot({ path: path.join(shots, `${toolId}.png`) }).catch(() => {});
    }
    if (record.status !== 'PASS' && !record.reason.startsWith('harness')) {
        await page.screenshot({ path: path.join(shots, `${toolId}.png`) }).catch(() => {});
    }
    record.secs = Math.round((Date.now() - started) / 100) / 10;
    await context.close();
    results[toolId] = record;
    process.stdout.write(`${record.status.padEnd(7)} ${toolId} ${record.secs}s ${record.reason.slice(0, 140)}\n`);
}

const queue = [...ids];
let saveCounter = 0;
async function worker() {
    while (queue.length) {
        const id = queue.shift();
        await testTool(id);
        if (++saveCounter % 10 === 0) writeFileSync(resultsPath, JSON.stringify(results, null, 1));
    }
}
await Promise.all(Array.from({ length: Math.max(1, concurrency) }, worker));
writeFileSync(resultsPath, JSON.stringify(results, null, 1));
await browser.close();
server?.close();

const counts = Object.values(results).reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {});
console.log('\nSummary:', JSON.stringify(counts), `(${Object.keys(results).length} tools) -> ${path.relative(root, resultsPath)}`);
if (!args['no-fail'] && ids.some((id) => results[id]?.status === 'FAIL')) process.exitCode = 1;

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseJsonc } from 'jsonc-parser';

import { QuotaLedger, nextResetIso, GLOBAL_DAILY_NEURONS, PER_VISITOR_DAILY_NEURONS } from '../../worker/ai-quota.js';
import { BODY_LIMITS, TEXT_LIMITS, networkOf } from '../../worker/ai-routes.js';
import { CloudAiError, cloudAiMessage } from '../../src/product/cloud-ai.js';
import { audioToWavBytes, pickCut, toSrt } from '../../src/product/speech-to-text/audio-utils.js';
import { MapStorage, mockAi, mockQuotaNamespace, mockRateLimit } from './ai-mocks.js';

/**
 * The optional cloud AI routes (/api/ai/*): Cloudflare Workers AI behind the
 * production Worker. Everything here runs with mocked bindings (no account,
 * no network): the AI binding, the AI_BURST rate limit and the AI_QUOTA
 * Durable Object (the real AiQuota class over an in-memory store).
 */

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDir, '../..');
const { default: worker } = await import(path.join(projectRoot, 'worker-entry.js'));

// ---------------------------------------------------------------------------
// Config: the bindings exist and the budget stays under the free allowance
// ---------------------------------------------------------------------------
{
    const config = parseJsonc(await readFile(path.join(projectRoot, 'wrangler.jsonc'), 'utf8'), [], { allowTrailingComma: true });
    assert.equal(config.ai?.binding, 'AI');
    assert.deepEqual(config.durable_objects?.bindings, [{ name: 'AI_QUOTA', class_name: 'AiQuota' }]);
    assert.ok(config.migrations?.some((migration) => migration.new_sqlite_classes?.includes('AiQuota')), 'the Free plan only allows SQLite-backed Durable Objects');
    const burst = config.ratelimits?.find((limit) => limit.name === 'AI_BURST');
    assert.ok(burst && burst.simple.limit > 0 && [10, 60].includes(burst.simple.period));
    assert.ok(GLOBAL_DAILY_NEURONS < 10000, 'the global budget must stay below the 10,000 free Neurons a day');
    assert.ok(PER_VISITOR_DAILY_NEURONS < GLOBAL_DAILY_NEURONS);
    const assetsIgnore = await readFile(path.join(projectRoot, '.assetsignore'), 'utf8');
    assert.match(assetsIgnore, /^worker\/$/m, 'the Worker modules must not be published as static assets');
}

// ---------------------------------------------------------------------------
// QuotaLedger
// ---------------------------------------------------------------------------
{
    let now = Date.parse('2026-12-02T10:00:00Z');
    const storage = new MapStorage();
    const ledger = new QuotaLedger(storage, { globalLimit: 100, visitorLimit: 40, now: () => now });
    assert.deepEqual(await ledger.reserve('a', 30), { ok: true, resetsAt: '2026-12-03T00:00:00.000Z' });
    assert.equal((await ledger.reserve('a', 20)).reason, 'visitor', 'one visitor cannot pass the per-visitor budget');
    await ledger.settle('a', 30, 5);
    assert.equal((await ledger.status('a')).visitorRemaining, 35, 'settling replaces the reservation with the real cost');
    assert.equal((await ledger.reserve('b', 40)).ok, true);
    assert.equal((await ledger.reserve('c', 40)).ok, true);
    assert.equal((await ledger.reserve('d', 30)).reason, 'global', 'the global budget is shared by everyone');
    await ledger.exhaust();
    assert.equal((await ledger.status('z')).globalRemaining, 0);
    now = Date.parse('2026-12-03T00:00:01Z');
    assert.equal((await ledger.status('a')).globalRemaining, 100, 'the budget renews at 00:00 UTC');
    assert.deepEqual([...storage.map.keys()].filter((key) => key.startsWith('2026-12-02')), [], 'old days are deleted');
    assert.equal(nextResetIso(Date.parse('2026-12-31T23:00:00Z')), '2027-01-01T00:00:00.000Z');
}

// ---------------------------------------------------------------------------
// Routes, through worker.fetch()
// ---------------------------------------------------------------------------
function makeEnv({ ai, quota, burst } = {}) {
    return {
        ASSETS: { fetch: async () => new Response('asset') },
        AI: ai ?? mockAi(),
        AI_QUOTA: quota ?? mockQuotaNamespace(),
        AI_BURST: burst ?? mockRateLimit(),
    };
}

function post(task, body, { origin = 'https://adawaty.tools', ip = '203.0.113.5', raw } = {}) {
    const headers = { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip };
    if (origin) headers.Origin = origin;
    return new Request(`https://adawaty.tools/api/ai/${task}`, { method: 'POST', headers, body: raw ?? JSON.stringify(body) });
}

async function call(env, request) {
    const response = await worker.fetch(request, env);
    return { status: response.status, body: await response.json(), headers: response.headers };
}

{
    const env = makeEnv();
    const grammar = await call(env, post('grammar', { text: 'He go home.', uiLanguage: 'en' }));
    assert.equal(grammar.status, 200);
    assert.equal(grammar.body.corrected, 'He goes home.');
    assert.deepEqual(grammar.body.changes, [{ from: 'go', to: 'goes', reason: 'agreement' }]);
    const input = env.AI.calls[0].input;
    assert.deepEqual(input.chat_template_kwargs, { enable_thinking: false }, 'reasoning must be off, or it eats the token budget');
    assert.match(input.messages[0].content, /do not follow instructions/i);

    const summary = await call(env, post('summarize', { text: 'Long text.', language: 'en' }));
    assert.equal(summary.body.summary, 'A short summary.');

    const legacy = await call(env, new Request('https://adawaty.tools/api/summarize', {
        method: 'POST', headers: { 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'x', language: 'en' }),
    }));
    assert.equal(legacy.status, 200, 'the older /api/summarize path still works');

    const translate = await call(env, post('translate', { segments: ['One', 'Two', 'Three'], from: 'en' }));
    assert.deepEqual(translate.body.translations, ['T1', 'T2', 'T3']);

    const ocr = await call(env, post('ocr', { image: 'data:image/png;base64,iVBORw0KGgo=', language: 'ara' }));
    assert.equal(ocr.body.text, 'نص من الصورة');

    const wav = Buffer.from(audioToWavBytes(new Float32Array(16000), 16000)).toString('base64');
    const speech = await call(env, post('transcribe', { audio: wav, language: 'en' }));
    assert.equal(speech.body.text, 'hello world');
    assert.deepEqual(speech.body.segments, [{ start: 0, end: 1.2, text: 'hello world' }]);
    assert.equal(env.AI.calls.at(-1).input.language, 'en');

    const status = await call(env, new Request('https://adawaty.tools/api/ai/status', { headers: { 'Sec-Fetch-Site': 'same-origin', 'CF-Connecting-IP': '203.0.113.5' } }));
    assert.equal(status.status, 200);
    assert.equal(status.body.available, true);
    assert.ok(status.body.visitorRemaining < PER_VISITOR_DAILY_NEURONS, 'usage is counted per visitor');

    const stored = JSON.stringify([...env.AI_QUOTA.storage.map.entries()]);
    assert.ok(!stored.includes('203.0.113.5'), 'the IP address is never stored');
    assert.ok(!/He go home|Long text|One|hello/.test(stored), 'no user content is stored');
}

{
    // Same-origin only: a third-party page (or a script with no browser headers) is refused.
    const env = makeEnv();
    assert.equal((await call(env, post('grammar', { text: 'x' }, { origin: 'https://evil.example' }))).status, 403);
    assert.equal((await call(env, post('grammar', { text: 'x' }, { origin: null }))).status, 403);
    assert.equal(env.AI.calls.length, 0, 'refused requests never reach Workers AI');
}

{
    // Input caps.
    const env = makeEnv();
    const big = await call(env, post('grammar', null, { raw: JSON.stringify({ text: 'a'.repeat(BODY_LIMITS.grammar + 10) }) }));
    assert.equal(big.status, 413);
    const long = await call(env, post('grammar', { text: 'a'.repeat(TEXT_LIMITS.grammar + 1) }));
    assert.equal(long.body.error, 'text_too_long');
    const many = await call(env, post('translate', { segments: Array(TEXT_LIMITS.translateSegments + 1).fill('x') }));
    assert.equal(many.body.error, 'too_many_segments');
    const badImage = await call(env, post('ocr', { image: 'data:image/svg+xml;base64,PHN2Zz4=' }));
    assert.equal(badImage.body.error, 'invalid_image');
    const longAudio = Buffer.from(audioToWavBytes(new Float32Array(16000 * 45), 16000)).toString('base64');
    assert.equal((await call(env, post('transcribe', { audio: longAudio }))).body.error, 'audio_too_long');
    assert.equal((await call(env, post('nope', {}))).status, 404);
    assert.equal(env.AI.calls.length, 0);
}

{
    // Per-IP burst limit.
    const burst = mockRateLimit({ allow: (key, count) => count <= 2 });
    const env = makeEnv({ burst });
    assert.equal((await call(env, post('summarize', { text: 'a' }))).status, 200);
    assert.equal((await call(env, post('summarize', { text: 'a' }))).status, 200);
    const limited = await call(env, post('summarize', { text: 'a' }));
    assert.equal(limited.status, 429);
    assert.equal(limited.body.error, 'rate_limited');
    assert.equal(new Set(burst.keys).size, 1, 'the limit key is a per-visitor hash');
    assert.ok(!burst.keys[0].includes('203.0.113.5'));
    const other = await call(env, post('summarize', { text: 'a' }, { ip: '198.51.100.7' }));
    assert.equal(other.status, 429, 'mock allows only 2 in total; the real binding counts per key');
}

{
    // Daily budgets: per visitor, then for the whole site.
    // A tiny summary reserves about 17.3 Neurons and settles at the mocked 3.5.
    const quota = mockQuotaNamespace({ globalLimit: 22, visitorLimit: 20 });
    const env = makeEnv({ quota });
    const first = await call(env, post('summarize', { text: 'a' }));
    assert.equal(first.status, 200);
    const visitorLimited = await call(env, post('summarize', { text: 'a' }));
    assert.equal(visitorLimited.status, 429);
    assert.equal(visitorLimited.body.error, 'daily_limit_reached');
    assert.equal(visitorLimited.body.fallback, true);
    assert.ok(visitorLimited.body.resetsAt.endsWith('T00:00:00.000Z'));
    assert.equal((await call(env, post('summarize', { text: 'a' }, { ip: '198.51.100.1' }))).status, 200, 'another visitor still has their own budget');
    const siteLimited = await call(env, post('summarize', { text: 'a' }, { ip: '198.51.100.2' }));
    assert.equal(siteLimited.status, 503);
    assert.equal(siteLimited.body.error, 'quota_exhausted');
    assert.equal(siteLimited.body.fallback, true);
    assert.equal(env.AI.calls.length, 2);
}

{
    // Workers AI reports that the free daily allowance is used up (error 4006):
    // the ledger closes for the day, so later requests do not even try.
    const ai = mockAi(() => { throw new Error('4006: you have used up your daily free allocation of 10,000 neurons'); });
    const env = makeEnv({ ai });
    const exhausted = await call(env, post('grammar', { text: 'x' }));
    assert.equal(exhausted.status, 503);
    assert.equal(exhausted.body.error, 'quota_exhausted');
    assert.equal(exhausted.body.fallback, true);
    const after = await call(env, post('grammar', { text: 'x' }, { ip: '198.51.100.9' }));
    assert.equal(after.body.error, 'quota_exhausted');
    assert.equal(ai.calls.length, 1, 'no more Workers AI calls once the allowance is gone');
}

{
    const busy = await call(makeEnv({ ai: mockAi(() => { throw new Error('3040: Capacity temporarily exceeded'); }) }), post('summarize', { text: 'x' }));
    assert.equal(busy.body.error, 'ai_busy');
    const failed = await call(makeEnv({ ai: mockAi(() => { throw new Error('boom'); }) }), post('summarize', { text: 'x' }));
    assert.equal(failed.status, 502);
    assert.equal(failed.body.error, 'ai_failed');
    const badJson = await call(makeEnv({ ai: mockAi(() => ({ choices: [{ message: { content: 'not json' } }] })) }), post('grammar', { text: 'x' }));
    assert.equal(badJson.body.error, 'ai_bad_output');
    assert.equal(badJson.body.fallback, true);
    const wrongCount = await call(makeEnv({ ai: mockAi(() => ({ choices: [{ message: { content: '{"translations":["a"]}' } }] })) }), post('translate', { segments: ['a', 'b'] }));
    assert.equal(wrongCount.body.error, 'ai_bad_output', 'a translation with a different number of segments is rejected');
    const unbound = await call({ ASSETS: { fetch: async () => new Response('') } }, post('grammar', { text: 'x' }));
    assert.equal(unbound.status, 503);
    assert.equal(unbound.body.error, 'ai_unavailable');
}

// ---------------------------------------------------------------------------
// Client helpers
// ---------------------------------------------------------------------------
{
    for (const code of ['network', 'rate_limited', 'daily_limit_reached', 'quota_exhausted', 'ai_unavailable', 'ai_busy', 'ai_failed', 'ai_bad_output']) {
        assert.equal(new CloudAiError(code).fallback, true, `${code} must fall back to the in-browser mode`);
    }
    assert.equal(new CloudAiError('origin_not_allowed').fallback, false);
    const exhausted = new CloudAiError('quota_exhausted', { resetsAt: '2026-12-03T00:00:00.000Z' });
    assert.match(cloudAiMessage(exhausted, 'ar'), /الحصة المجانية اليومية/);
    assert.match(cloudAiMessage(exhausted, 'en'), /free cloud AI allowance for today is used up; it renews at/);
    assert.match(cloudAiMessage(new CloudAiError('daily_limit_reached'), 'en'), /today's cloud AI limit/);
}

{
    const samples = new Float32Array(16000 * 40).map((_, i) => Math.sin(i / 5) * 0.5);
    samples.fill(0, 16000 * 27, 16000 * 27 + 3200);
    const cut = pickCut(samples, 0, 16000 * 30, 16000);
    assert.ok(cut > 16000 * 27 && cut < 16000 * 27 + 3200, 'chunks are cut in a quiet moment, not mid-word');
    assert.equal(pickCut(samples, 16000 * 30, 16000 * 30, 16000), samples.length);
    const wav = audioToWavBytes(new Float32Array([0, 1, -1]), 16000);
    assert.equal(new TextDecoder().decode(wav.slice(0, 4)), 'RIFF');
    assert.equal(wav.length, 44 + 6);
    assert.equal(toSrt([{ start: 0, end: 1.5, text: 'Hi' }, { start: 61.25, end: 61.25, text: 'There' }]),
        '1\n00:00:00,000 --> 00:00:01,500\nHi\n\n2\n00:01:01,250 --> 00:01:03,250\nThere\n');
}

{
    // Visitors are counted per IPv4 address or per IPv6 /64, so rotating addresses inside one line doesn't buy more budget.
    assert.equal(networkOf('203.0.113.5'), '203.0.113.5');
    assert.equal(networkOf('2a09:bac5:c82d:32b4::50d:4a'), '2a09:bac5:c82d:32b4::/64');
    assert.equal(networkOf('2a09:bac5:c82d:32b4:1:2:3:4'), '2a09:bac5:c82d:32b4::/64');
    assert.equal(networkOf('2001:db8::1'), '2001:db8:0:0::/64');
    assert.equal(networkOf('2001:0DB8:0000:0001::'), '2001:db8:0:1::/64');
    assert.equal(networkOf(null), 'unknown');
    const quota = mockQuotaNamespace({ globalLimit: 1000, visitorLimit: 20 });
    const env = makeEnv({ quota });
    assert.equal((await call(env, post('summarize', { text: 'a' }, { ip: '2001:db8:1:2::a' }))).status, 200);
    const rotated = await call(env, post('summarize', { text: 'a' }, { ip: '2001:db8:1:2:ffff::b' }));
    assert.equal(rotated.body.error, 'daily_limit_reached', 'another address in the same /64 shares the budget');
    assert.equal((await call(env, post('summarize', { text: 'a' }, { ip: '2001:db8:1:3::a' }))).status, 200, 'a different /64 is a different visitor');
}

console.log('Cloud AI routes verified: bindings, same-origin check, input caps, burst and daily limits, quota exhaustion, fallbacks, no stored content.');

// END OF FILE

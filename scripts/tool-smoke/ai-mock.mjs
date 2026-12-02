/**
 * Local stand-ins for the Worker's Workers AI bindings, so the smoke test can
 * exercise the optional cloud modes without a Cloudflare account:
 *   - AI: answers like the real models, with recognisable "mock" output;
 *   - AI_QUOTA: the real AiQuota Durable Object class over an in-memory store;
 *   - AI_BURST: always allows.
 * A page opened with ?ai=exhausted in its URL (sent as the Referer) gets the
 * error Workers AI returns when the free daily allowance is used up, so the
 * fallback to the in-browser mode can be tested; the ledger is then reset so
 * other tools in the same run are not affected.
 * Set SMOKE_AI=off to run without the AI bindings (routes answer ai_unavailable).
 */
import { AiQuota } from '../../worker/ai-quota.js';

function memoryStorage() {
    const map = new Map();
    return {
        map,
        get: async (key) => map.get(key),
        put: async (key, value) => { map.set(key, value); },
        delete: async (key) => map.delete(key),
        list: async () => new Map(map),
    };
}

function reply(content) {
    return { choices: [{ message: { content } }], usage: { prompt_tokens: 50, completion_tokens: 20, neurons: 1 } };
}

function mockRun(model, input) {
    if (model.includes('whisper')) {
        return {
            text: 'Mock cloud transcript of the recording.',
            segments: [{ start: 0, end: 2.5, text: 'Mock cloud transcript' }, { start: 2.5, end: 4, text: 'of the recording.' }],
            transcription_info: { language: 'en', duration: 4 },
        };
    }
    const system = String(input.messages?.[0]?.content ?? '');
    const user = input.messages?.at(-1)?.content;
    if (Array.isArray(user)) return reply('Mock cloud OCR text\nنص تجريبي من السحابة');
    if (system.includes('"corrected"')) {
        const corrected = String(user).replace(/\bteh\b/g, 'the').replace(/\bgo\b/g, 'goes').replace(/ذهبو(?=\s|$)/g, 'ذهبوا');
        const changes = [];
        if (/\bteh\b/.test(user)) changes.push({ from: 'teh', to: 'the', reason: 'spelling' });
        if (/\bgo\b/.test(user)) changes.push({ from: 'go', to: 'goes', reason: 'agreement' });
        if (/ذهبو(?=\s|$)/.test(user)) changes.push({ from: 'ذهبو', to: 'ذهبوا', reason: 'ألف الجماعة' });
        return reply(JSON.stringify({ corrected, changes }));
    }
    if (system.includes('"translations"')) {
        const segments = JSON.parse(user);
        const toArabic = /to Arabic/.test(system);
        return reply(JSON.stringify({ translations: segments.map((_, i) => (toArabic ? `ترجمة سحابية تجريبية ${i + 1}` : `Mock cloud translation ${i + 1}`)) }));
    }
    return reply(`Mock cloud summary: ${String(user).split(/(?<=[.!؟?])\s/)[0].slice(0, 160)}`);
}

export function makeAiEnv() {
    if (process.env.SMOKE_AI === 'off') return {};
    const storage = memoryStorage();
    const quota = new AiQuota({ storage });
    let exhausted = false;
    return {
        AI: {
            run: async (model, input) => {
                if (exhausted) throw new Error('4006: you have used up your daily free allocation of 10,000 neurons');
                return mockRun(model, input);
            },
        },
        AI_QUOTA: { idFromName: () => ({}), get: () => ({ fetch: (url, init) => quota.fetch(new Request(url, init)) }) },
        AI_BURST: { limit: async () => ({ success: true }) },
        /** Runs one request, simulating an exhausted daily allowance when the page asks for it. */
        async around(request, handler) {
            if (!/[?&]ai=exhausted\b/.test(request.headers.get('referer') ?? '')) return handler();
            exhausted = true;
            try {
                return await handler();
            } finally {
                exhausted = false;
                storage.map.clear();
            }
        },
    };
}

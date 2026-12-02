// Mocks for the Cloudflare bindings used by the /api/ai/* routes (no network, no account).
import { AiQuota, QuotaLedger } from '../../worker/ai-quota.js';

export class MapStorage {
    constructor() { this.map = new Map(); }
    async get(key) { return this.map.get(key); }
    async put(key, value) { this.map.set(key, value); }
    async delete(key) { return this.map.delete(key); }
    async list() { return new Map(this.map); }
}

/** A Durable Object namespace whose single object is an in-memory AiQuota. */
export function mockQuotaNamespace(options = {}) {
    const storage = new MapStorage();
    const quota = new AiQuota({ storage });
    if (options.globalLimit || options.visitorLimit) {
        quota.ledger = new QuotaLedger(storage, options);
    }
    return {
        storage,
        quota,
        idFromName: (name) => ({ name }),
        get: () => ({ fetch: (input, init) => quota.fetch(new Request(input, init)) }),
    };
}

export function mockRateLimit({ allow = () => true } = {}) {
    const keys = [];
    return { keys, limit: async ({ key }) => { keys.push(key); return { success: allow(key, keys.length) }; } };
}

/** A Workers AI binding that answers like the real models do. */
export function mockAi(handler) {
    const calls = [];
    return {
        calls,
        run: async (model, input) => {
            calls.push({ model, input });
            if (handler) return handler(model, input);
            if (model.includes('whisper')) {
                return { text: 'hello world', segments: [{ start: 0, end: 1.2, text: 'hello world' }], transcription_info: { language: 'en', duration: 1.2 } };
            }
            const prompt = JSON.stringify(input.messages ?? '');
            let content = 'A short summary.';
            if (/corrected/.test(prompt)) content = JSON.stringify({ corrected: 'He goes home.', changes: [{ from: 'go', to: 'goes', reason: 'agreement' }] });
            if (/translations/.test(prompt)) {
                const user = input.messages.at(-1).content;
                const count = (JSON.parse(user.slice(user.indexOf('['))) ?? []).length;
                content = JSON.stringify({ translations: Array.from({ length: count }, (_, i) => `T${i + 1}`) });
            }
            if (Array.isArray(input.messages?.at(-1)?.content)) content = 'نص من الصورة';
            return { choices: [{ message: { content } }], usage: { prompt_tokens: 100, completion_tokens: 20, neurons: 3.5 } };
        },
    };
}

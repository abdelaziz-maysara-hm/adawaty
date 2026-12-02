/**
 * Daily Workers AI budget for adawaty.tools, kept in one Durable Object.
 *
 * Workers AI on the Workers Free plan includes 10,000 Neurons a day (reset at
 * 00:00 UTC); past that, requests fail instead of being billed. This ledger
 * keeps the site under that allowance and shares it fairly:
 *   - a global daily budget (GLOBAL_DAILY_NEURONS, below the allowance), and
 *   - a per-visitor daily budget (PER_VISITOR_DAILY_NEURONS).
 * Each request first reserves its worst-case cost, then settles with the cost
 * Workers AI reports. Visitors are counted under a hash of their IP and the
 * date (see visitorKey in ai-routes.js); no IP address and no content is stored.
 * Keys from earlier days are deleted on the first request of a new day.
 *
 * This is a plain fetch()-based Durable Object (SQLite storage backend, the
 * only kind the Workers Free plan offers), so the Worker module can still be
 * imported by the Node test suite without the `cloudflare:workers` runtime.
 */

export const GLOBAL_DAILY_NEURONS = 9000;
export const PER_VISITOR_DAILY_NEURONS = 1500;

export function utcDay(now = Date.now()) {
    return new Date(now).toISOString().slice(0, 10);
}

export function nextResetIso(now = Date.now()) {
    const date = new Date(now);
    return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1)).toISOString();
}

/**
 * The ledger logic, over a minimal async key-value store ({ get, put, delete, list }),
 * so it can be tested in Node with a Map.
 */
export class QuotaLedger {
    constructor(storage, { globalLimit = GLOBAL_DAILY_NEURONS, visitorLimit = PER_VISITOR_DAILY_NEURONS, now = () => Date.now() } = {}) {
        this.storage = storage;
        this.globalLimit = globalLimit;
        this.visitorLimit = visitorLimit;
        this.now = now;
    }

    async #prune(day) {
        if ((await this.storage.get('day')) === day) return;
        const keys = await this.storage.list();
        for (const key of keys.keys()) {
            if (key !== 'day' && !key.startsWith(`${day}:`)) await this.storage.delete(key);
        }
        await this.storage.put('day', day);
    }

    async status(visitor) {
        const day = utcDay(this.now());
        await this.#prune(day);
        const globalUsed = (await this.storage.get(`${day}:global`)) ?? 0;
        const visitorUsed = visitor ? ((await this.storage.get(`${day}:v:${visitor}`)) ?? 0) : 0;
        return {
            day,
            resetsAt: nextResetIso(this.now()),
            globalRemaining: Math.max(0, this.globalLimit - globalUsed),
            visitorRemaining: Math.max(0, Math.min(this.visitorLimit - visitorUsed, this.globalLimit - globalUsed)),
        };
    }

    async reserve(visitor, estimate) {
        const day = utcDay(this.now());
        await this.#prune(day);
        const amount = Math.max(0, Number(estimate) || 0);
        const globalKey = `${day}:global`;
        const visitorKey = `${day}:v:${visitor}`;
        const globalUsed = (await this.storage.get(globalKey)) ?? 0;
        const visitorUsed = (await this.storage.get(visitorKey)) ?? 0;
        const resetsAt = nextResetIso(this.now());
        if (globalUsed + amount > this.globalLimit) return { ok: false, reason: 'global', resetsAt };
        if (visitorUsed + amount > this.visitorLimit) return { ok: false, reason: 'visitor', resetsAt };
        await this.storage.put(globalKey, globalUsed + amount);
        await this.storage.put(visitorKey, visitorUsed + amount);
        return { ok: true, resetsAt };
    }

    /** Replace a reservation with the real cost (may be lower or higher). */
    async settle(visitor, reserved, actual) {
        const day = utcDay(this.now());
        const delta = (Number(actual) || 0) - (Number(reserved) || 0);
        if (!delta) return;
        for (const key of [`${day}:global`, `${day}:v:${visitor}`]) {
            const used = (await this.storage.get(key)) ?? 0;
            await this.storage.put(key, Math.max(0, used + delta));
        }
    }

    /** Workers AI said the daily allowance is used up: stop sending requests until the reset. */
    async exhaust() {
        const day = utcDay(this.now());
        await this.#prune(day);
        await this.storage.put(`${day}:global`, this.globalLimit);
    }
}

export class AiQuota {
    constructor(state) {
        this.ledger = new QuotaLedger(state.storage);
    }

    async fetch(request) {
        const { pathname } = new URL(request.url);
        const body = request.method === 'POST' ? await request.json() : {};
        let result;
        if (pathname === '/reserve') result = await this.ledger.reserve(body.visitor, body.estimate);
        else if (pathname === '/settle') result = (await this.ledger.settle(body.visitor, body.reserved, body.actual)) ?? { ok: true };
        else if (pathname === '/exhaust') result = (await this.ledger.exhaust()) ?? { ok: true };
        else if (pathname === '/status') result = await this.ledger.status(new URL(request.url).searchParams.get('visitor'));
        else return new Response('not found', { status: 404 });
        return Response.json(result);
    }
}

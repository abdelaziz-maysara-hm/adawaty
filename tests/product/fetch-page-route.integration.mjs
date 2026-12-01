import assert from 'node:assert/strict';

// /api/fetch-page lets the in-browser SEO checker read pages that block
// cross-origin requests. It must only serve the site's own pages, only fetch
// public http(s) pages, and only return HTML wrapped in JSON.
const worker = (await import('../../worker-entry.js')).default;
const env = { ASSETS: { fetch: () => new Response('asset') } };
const realFetch = globalThis.fetch;
const requested = [];
globalThis.fetch = async (url) => {
    requested.push(String(url));
    if (String(url).includes('image')) return new Response('binary', { headers: { 'Content-Type': 'image/png' } });
    return new Response('<html lang=en><title>Hi</title></html>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};

const call = (target, headers = { 'Sec-Fetch-Site': 'same-origin' }) => worker.fetch(
    new Request(`https://adawaty.tools/api/fetch-page?url=${encodeURIComponent(target)}`, { headers }),
    env,
);

try {
    const ok = await call('https://example.com/page');
    assert.equal(ok.status, 200);
    const body = await ok.json();
    assert.equal(body.status, 200);
    assert.match(body.html, /<title>Hi<\/title>/);
    assert.match(ok.headers.get('Content-Type'), /application\/json/, 'the page is returned inside JSON, never served as HTML');

    assert.equal((await call('https://example.com/', { Origin: 'https://adawaty.tools' })).status, 200);
    assert.equal((await call('https://example.com/', {})).status, 403, 'requests that are not from the site itself are refused');
    assert.equal((await call('https://example.com/', { Origin: 'https://evil.example' })).status, 403);

    for (const blocked of ['http://127.0.0.1/', 'http://localhost/', 'http://[::1]/', 'http://intranet/', 'https://example.com:8443/', 'file:///etc/passwd', 'ftp://example.com/', 'https://user:pw@example.com/', 'not a url']) {
        const response = await call(blocked);
        assert.equal(response.status, 400, `${blocked} must be refused`);
    }
    assert.equal((await call('https://example.com/image.png')).status, 415, 'non-HTML responses are refused');
    assert.ok(!requested.some((url) => /127\.0\.0\.1|localhost|::1|intranet|8443/.test(url)), 'refused URLs are never fetched');
} finally {
    globalThis.fetch = realFetch;
}

console.log('/api/fetch-page: same-site only, public http(s) HTML only, returned as JSON.');

/**
 * Minimal static file server for the browser tool smoke test.
 * Serves the repository root exactly like static hosting: directory
 * URLs resolve to index.html, and .wasm/.mjs get correct MIME types.
 * /api/* requests are handed to the real worker-entry.js. Workers-only features
 * such as caches.default are absent, so those routes may answer with an error
 * exactly as a broken upstream would; the Workers AI bindings are replaced by
 * local mocks (ai-mock.mjs) so the optional cloud modes and their fallback run.
 */
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { makeAiEnv } from './ai-mock.mjs';

const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
    '.wasm': 'application/wasm', '.onnx': 'application/octet-stream', '.txt': 'text/plain; charset=utf-8',
    '.xml': 'application/xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.map': 'application/json',
};

let workerPromise;
const aiEnv = makeAiEnv();

async function handleApi(root, request, response, url) {
    workerPromise ??= import(path.join(root, 'worker-entry.js'));
    const worker = (await workerPromise).default;
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const headers = new Headers();
    for (const [key, value] of Object.entries(request.headers)) if (typeof value === 'string') headers.set(key, value);
    // The local origin is not on the Worker's allowlist; present the request as same-origin.
    headers.delete('origin');
    headers.set('sec-fetch-site', 'same-origin');
    const apiRequest = new Request(`https://adawaty.tools${url.pathname}${url.search}`, {
        method: request.method,
        headers,
        body: ['GET', 'HEAD'].includes(request.method) ? undefined : Buffer.concat(chunks),
    });
    const { around, ...bindings } = aiEnv;
    const env = { ASSETS: { fetch: () => new Response('not found', { status: 404 }) }, ...bindings };
    const run = () => worker.fetch(apiRequest, env);
    const apiResponse = around ? await around(apiRequest, run) : await run();
    response.writeHead(apiResponse.status, Object.fromEntries(apiResponse.headers));
    response.end(Buffer.from(await apiResponse.arrayBuffer()));
}

export function startServer(root, port = 0) {
    const server = createServer(async (request, response) => {
        try {
            const url = new URL(request.url, 'http://localhost');
            if (url.pathname.startsWith('/api/')) {
                await handleApi(root, request, response, url);
                return;
            }
            let filePath = path.join(root, decodeURIComponent(url.pathname));
            if (!filePath.startsWith(root)) { response.writeHead(403).end(); return; }
            let info = await stat(filePath).catch(() => null);
            if (info?.isDirectory()) {
                filePath = path.join(filePath, 'index.html');
                info = await stat(filePath).catch(() => null);
            }
            if (!info) { response.writeHead(404, { 'Content-Type': 'text/plain' }).end('not found'); return; }
            response.writeHead(200, {
                'Content-Type': TYPES[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
                'Content-Length': info.size,
                'Cache-Control': 'no-store',
            });
            createReadStream(filePath).pipe(response);
        } catch (error) {
            response.writeHead(500).end(String(error));
        }
    });
    return new Promise((resolve) => {
        server.listen(port, '127.0.0.1', () => resolve({ server, origin: `http://127.0.0.1:${server.address().port}` }));
    });
}

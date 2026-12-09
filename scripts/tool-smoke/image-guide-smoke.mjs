/** AR and EN browser checks for the claims in the image guides.
 * Requires Playwright and Python Pillow. Set CHROME_PATH if Chromium is installed separately.
 * Only a pinned GET for the EXIF reader is allowed beyond the local development origin.
 */
import { chromium } from 'playwright';
import { startServer } from './server.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const dest = mkdtempSync(join(tmpdir(), 'adawaty-image-guides-'));
const python = process.env.PYTHON || 'python3';
const file = (name) => join(dest, name);
const inspector = 'import json,sys;from PIL import Image;im=Image.open(sys.argv[1]); print(json.dumps([im.size,im.getpixel((0,0)),list(im.getexif().keys())]))';
const info = (path) => JSON.parse(execFileSync(python, ['-c', inspector, path]));
const exifUrl = 'https://cdn.jsdelivr.net/npm/piexifjs@1.0.6/+esm';
let local;
let browser;
try {
    execFileSync(python, [fileURLToPath(new URL('image-guide-fixtures.py', import.meta.url)), dest]);
    const png = readFileSync(file('blue.png'));
    local = await startServer(fileURLToPath(new URL('../..', import.meta.url)));
    const origin = local.origin;
    browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    const vendor = execFileSync('curl', ['-fsSL', '--max-time', '15', exifUrl], { maxBuffer: 2 * 1024 * 1024 });
    for (const [prefix, width] of [['', 390], ['/en', 1280]]) {
        const page = await browser.newPage({ viewport: { width, height: 850 }, acceptDownloads: true });
        await page.route('**/*', (route) => {
            const request = route.request();
            if (request.url().startsWith(origin + '/')) return route.continue();
            if (request.url() === exifUrl && request.method() === 'GET') return route.fulfill({
                body: vendor, contentType: 'application/javascript', headers: { 'Access-Control-Allow-Origin': '*' },
            });
            return route.abort();
        });
        const run = async (id, image, fields = {}, download = false) => {
            const res = await page.goto(origin + prefix + '/tools/' + id + '/');
            assert.equal(res.status(), 200, id);
            assert.equal(await page.locator('.product-about h3').count(), 3, id);
            assert.equal(await page.locator('meta[name=robots]').count(), 0, id);
            if (image) await page.locator('#tool-form [name=image]').setInputFiles(file(image));
            for (const [key, value] of Object.entries(fields)) await page.locator(`#tool-form [name="${key}"]`).fill(value);
            await page.locator('#tool-form [type=submit]').click();
            await page.locator('#tool-result').waitFor({ state: 'visible' });
            const result = {};
            for (const name of ['value', 'details', 'label']) result[name] = await page.locator('#result-' + name).textContent();
            if (!download) return result;
            const link = page.locator('#result-download');
            assert.ok(await link.isVisible(), id + ': ' + result.value + ' ' + result.details);
            const [dl] = await Promise.all([page.waitForEvent('download'), link.click()]);
            return { ...result, path: await dl.path(), name: dl.suggestedFilename() };
        };
        for (const [id, suffix] of [['image-color-inverter', 'inverted'], ['image-grayscale-converter', 'grayscale'], ['image-sepia-filter', 'sepia']]) {
            const out = await run(id, 'blue.png', { strength: '100' }, true);
            const [size, pixel] = info(out.path);
            assert.deepEqual(size, [32, 24]);
            assert.equal(out.name, `blue-${suffix}.png`);
            if (suffix === 'inverted') assert.deepEqual(pixel.slice(0, 3), [223, 191, 127]);
            if (suffix === 'grayscale') assert.ok(pixel[0] === pixel[1] && pixel[1] === pixel[2]);
            if (suffix === 'sepia') assert.ok(pixel[0] > pixel[1] && pixel[1] > pixel[2]);
        }
        let out = await run('image-metadata-remover', 'marked.jpg', {}, true);
        assert.deepEqual(info(out.path)[0], [32, 24]);
        assert.deepEqual(info(out.path)[2], []);
        assert.ok(info(file('marked.jpg'))[2].length >= 3);
        out = await run('view-exif', 'marked.jpg');
        assert.match(out.details, /Fixture Camera/);
        assert.match(out.details, /Fixture Maker/);
        assert.equal((await run('view-exif', 'plain.jpg')).value, '0');
        out = await run('image-to-base64', 'blue.png', {}, true);
        const data = readFileSync(out.path, 'utf8');
        assert.equal(out.name, 'adawaty-image-base64.txt');
        assert.equal(data, 'data:image/png;base64,' + png.toString('base64'));
        for (const base64 of [data, data.split(',')[1]]) {
            out = await run('base64-to-image', null, { base64 }, true);
            assert.equal(out.name, 'adawaty-decoded-image.png');
            assert.deepEqual(readFileSync(out.path), png);
        }
        assert.equal((await run('dominant-color', 'blue.png')).value, '#204080');
        assert.equal((await run('noise-detector', 'blue.png')).value, '0.0');
        assert.equal((await run('noise-detector', 'stripe.png')).value, '255.0');
        out = await run('image-color-picker', 'blue.png', { xPercent: '50', yPercent: '50' });
        assert.equal(out.value.toUpperCase(), '#204080');
        assert.match(out.details, /\(16, 12\) px/);
        assert.match(out.label, /Alpha 1\.00/);
        console.log(`${prefix || '/ar'}: ten real image pages passed (filters, EXIF, Base64, dominant color, edge proxy and pixel pick)`);
        await page.close();
    }
} finally {
    await browser?.close();
    if (local) await new Promise((resolve, reject) => local.server.close((error) => error ? reject(error) : resolve()));
    rmSync(dest, { recursive: true, force: true });
}

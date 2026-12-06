/**
 * Real-browser check of the merged Image Format Converter: every input format
 * (JPG, JFIF, PNG, WebP, GIF, BMP, AVIF, TIFF) against every output format
 * (JPG, PNG, WebP, BMP, GIF) on /tools/image-format-converter/ in headless
 * Chromium. That covers the 13 single-pair converters it replaced and more.
 *
 *   npm run test:smoke:converter
 *   npm run test:smoke:converter -- --base=https://adawaty.tools
 *
 * Needs Playwright's Chromium and Python with Pillow (AVIF support) for the
 * sample images; nothing binary is committed. TIFF input and GIF output run in
 * the local media engine, which is downloaded from jsDelivr, so they need network.
 * Each result is checked by its magic bytes, by decoding it again in the
 * browser, and by its dimensions; transparency and the quality setting are
 * checked on top.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { sniff } from './check-output.mjs';
import { startServer } from './server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const fixtures = path.join(root, '.tool-smoke', 'image-converter-fixtures');
const args = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
mkdirSync(fixtures, { recursive: true });

execFileSync(process.env.PYTHON ?? 'python3', ['-c', `
import sys
from PIL import Image, ImageDraw
out = sys.argv[1]
img = Image.new('RGB', (160, 120))
px = img.load()
for y in range(120):
    for x in range(160):
        px[x, y] = (x * 255 // 160, y * 255 // 120, 140)
ImageDraw.Draw(img).ellipse((40, 25, 120, 95), fill=(240, 200, 160), outline=(20, 20, 20))
img.save(out + '/photo.jpg', quality=90)
img.save(out + '/photo.jfif', format='JPEG', quality=90)
img.save(out + '/photo.png')
img.save(out + '/photo.webp', quality=85)
img.save(out + '/photo.avif', quality=70)
img.save(out + '/photo.bmp')
img.save(out + '/photo.tiff')
img.convert('P', palette=Image.ADAPTIVE).save(out + '/photo.gif')
logo = Image.new('RGBA', (100, 100), (0, 0, 0, 0))
ImageDraw.Draw(logo).ellipse((30, 30, 70, 70), fill=(16, 185, 129, 255))
logo.save(out + '/logo.png')
logo.save(out + '/logo.webp', lossless=True)
open(out + '/notes.txt', 'w').write('not an image')
`, fixtures], { stdio: 'inherit' });

const SOURCES = [
    ['photo.jpg', 'jpg'], ['photo.jfif', 'jpg'], ['photo.png', 'png'], ['photo.webp', 'webp'],
    ['photo.gif', 'gif'], ['photo.bmp', 'bmp'], ['photo.avif', 'avif'], ['photo.tiff', 'tiff'],
];
const TARGETS = ['jpg', 'png', 'webp', 'bmp', 'gif'];

const local = args.base ? null : await startServer(root);
const origin = args.base ?? local.origin;
const browser = await chromium.launch();
const results = [];
let failures = 0;

function record(name, ok, detail = '') {
    results.push({ name, ok, detail });
    if (!ok) failures += 1;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  ${detail}` : ''}`);
}

async function convert(page, file, target, quality) {
    await page.goto(`${origin}/tools/image-format-converter/`, { waitUntil: 'load' });
    await page.waitForSelector('#tool-form [type=submit]', { timeout: 30000 });
    await page.setInputFiles('#tool-form [name="image"]', path.join(fixtures, file));
    await page.selectOption('#tool-form [name="target"]', target);
    if (quality !== undefined) await page.fill('#tool-form [name="quality"]', String(quality));
    await page.click('#tool-form [type=submit]');
    await page.waitForFunction(() => {
        const result = document.querySelector('#tool-result');
        const submit = document.querySelector('#tool-form [type=submit]');
        return result && !result.hidden && submit && !submit.disabled;
    }, null, { timeout: 60000 });
    return page.evaluate(async () => {
        const error = document.querySelector('#tool-result')?.classList.contains('is-error');
        const link = document.querySelector('#result-download');
        const out = {
            error,
            value: document.querySelector('#result-value')?.textContent ?? '',
            label: document.querySelector('#result-label')?.textContent ?? '',
            filename: link && !link.hidden ? link.download : '',
        };
        if (!error && link && !link.hidden) {
            const blob = await (await fetch(link.href)).blob();
            out.bytes = Array.from(new Uint8Array(await blob.arrayBuffer()));
            out.size = blob.size;
            try {
                const bitmap = await createImageBitmap(blob);
                out.decoded = [bitmap.width, bitmap.height];
                const canvas = document.createElement('canvas');
                canvas.width = bitmap.width; canvas.height = bitmap.height;
                const context = canvas.getContext('2d');
                context.drawImage(bitmap, 0, 0);
                out.corner = Array.from(context.getImageData(1, 1, 1, 1).data);
            } catch (decodeError) { out.decodeError = String(decodeError); }
        }
        return out;
    });
}

try {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.route(/googlesyndication|googletagmanager/, (route) => route.abort());

    for (const [file, sourceKey] of SOURCES) {
        for (const target of TARGETS) {
            const name = `${file} -> ${target}`;
            try {
                const out = await convert(page, file, target);
                if (out.error) { record(name, false, `${out.value} ${out.label}`); continue; }
                const type = sniff(Buffer.from(out.bytes));
                const expectedName = `${file.replace(/\.[^.]+$/, '')}-converted.${target}`;
                const problems = [];
                if (type !== target) problems.push(`file is ${type}`);
                if (out.filename !== expectedName) problems.push(`name ${out.filename}`);
                if (out.decodeError) problems.push(`does not decode: ${out.decodeError}`);
                else if (out.value !== `${out.decoded?.[0]} × ${out.decoded?.[1]}`) problems.push(`size label ${out.value} vs decoded ${out.decoded}`);
                if (!out.decodeError && out.decoded?.[0] !== 160) problems.push(`width ${out.decoded?.[0]}`);
                record(name, problems.length === 0, problems.join('; ') || `${out.size} bytes`);
            } catch (error) {
                record(name, false, String(error.message).split('\n')[0]);
            }
        }
        void sourceKey;
    }

    // Transparency: JPG and BMP flatten onto white, PNG, WebP and GIF keep the alpha channel.
    for (const [file, target, expectOpaqueWhite] of [['logo.png', 'jpg', true], ['logo.png', 'bmp', true], ['logo.png', 'png', false], ['logo.png', 'webp', false], ['logo.webp', 'png', false], ['logo.png', 'gif', false]]) {
        const out = await convert(page, file, target);
        const [r, g, b, a] = out.corner ?? [];
        const ok = expectOpaqueWhite ? r > 250 && g > 250 && b > 250 && a === 255 : a === 0;
        record(`transparency ${file} -> ${target}`, !out.error && ok, `corner pixel ${JSON.stringify(out.corner)}`);
    }

    // The quality setting changes JPG and WebP size, and is accepted for the others.
    for (const target of ['jpg', 'webp']) {
        const low = await convert(page, 'photo.png', target, 20);
        const high = await convert(page, 'photo.png', target, 100);
        record(`quality ${target}: 20 is smaller than 100`, !low.error && !high.error && low.size < high.size, `${low.size} < ${high.size}`);
    }

    // A file that is not an image is refused with a message, not converted.
    {
        await page.goto(`${origin}/tools/image-format-converter/`, { waitUntil: 'load' });
        await page.waitForSelector('#tool-form [type=submit]');
        await page.setInputFiles('#tool-form [name="image"]', path.join(fixtures, 'notes.txt'));
        await page.click('#tool-form [type=submit]');
        await page.waitForFunction(() => document.querySelector('#tool-result')?.classList.contains('is-error'), null, { timeout: 15000 });
        record('a text file is refused', true, await page.textContent('#result-label'));
    }

    record('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} finally {
    await browser.close();
    local?.server.close();
}

console.log(`\n${results.length - failures}/${results.length} checks passed.`);
process.exit(failures ? 1 : 0);

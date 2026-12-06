/**
 * Real-browser checks for tool fixes that need a browser (DOMParser, ffmpeg.wasm):
 *   - html-list-to-text-converter: nested lists are indented, not duplicated
 *   - video-merge-with-audio: the error names the real cause
 *   - pin-generator: the optional weak-pattern filter
 *
 *   npm run test:smoke:fixes
 *
 * Needs Playwright's Chromium and ffmpeg on the PATH (sample clips are made
 * with it; nothing binary is committed). The merge checks download the media
 * engine from jsDelivr, so they need network.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const fixtures = path.join(root, '.tool-smoke', 'fixes-fixtures');
mkdirSync(fixtures, { recursive: true });

function clip(name, size, withAudio, seconds = 1) {
    const args = ['-y', '-v', 'error', '-f', 'lavfi', '-i', `testsrc=size=${size}:rate=25:duration=${seconds}`];
    if (withAudio) args.push('-f', 'lavfi', '-i', `sine=frequency=440:duration=${seconds}`, '-c:a', 'aac', '-shortest');
    args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', path.join(fixtures, name));
    execFileSync('ffmpeg', args);
}
clip('a.mp4', '320x240', true);
clip('b.mp4', '320x240', true);
clip('small.mp4', '160x120', true);
clip('silent.mp4', '320x240', false);

const local = await startServer(root);
const browser = await chromium.launch();
let failures = 0;
function record(name, ok, detail = '') {
    if (!ok) failures += 1;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  ${detail}` : ''}`);
}

async function open(page, id, lang = 'ar') {
    await page.goto(`${local.origin}${lang === 'en' ? '/en' : ''}/tools/${id}/`, { waitUntil: 'load' });
    await page.waitForSelector('#tool-form [type=submit]', { timeout: 30000 });
}
async function submit(page, timeout = 120000) {
    await page.click('#tool-form [type=submit]');
    await page.waitForFunction(() => {
        const result = document.querySelector('#tool-result');
        const button = document.querySelector('#tool-form [type=submit]');
        return result && !result.hidden && button && !button.disabled;
    }, null, { timeout });
    return page.evaluate(async () => {
        const link = document.querySelector('#result-download');
        const out = {
            error: document.querySelector('#tool-result').classList.contains('is-error'),
            value: document.querySelector('#result-value').textContent,
            label: document.querySelector('#result-label').textContent,
            details: document.querySelector('#result-details').textContent,
        };
        if (link && !link.hidden) out.text = await (await fetch(link.href)).text();
        return out;
    });
}

try {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.route(/googlesyndication|googletagmanager/, (route) => route.abort());

    // --- html-list-to-text-converter
    const html = '<ul><li>Fruit<ul><li>Apple</li><li>Pear<ol><li>Green</li><li>Yellow</li></ol></li></ul></li><li>Veg</li></ul>'
        + '<p>skip me</p><ol><li>One</li><li>  Two\n   lines </li></ol>';
    await open(page, 'html-list-to-text-converter');
    await page.fill('#tool-form [name="html"]', html);
    let out = await submit(page);
    const expected = ['- Fruit', '  - Apple', '  - Pear', '    1. Green', '    2. Yellow', '- Veg', '1. One', '2. Two lines'].join('\n');
    record('html-list: nested lists are indented, text not duplicated', !out.error && out.text === expected, JSON.stringify(out.text));
    await page.fill('#tool-form [name="html"]', '<p>no lists here</p>');
    out = await submit(page);
    record('html-list: no lists gives an error', out.error);

    // --- video-merge-with-audio
    async function merge(first, second, lang = 'ar') {
        await open(page, 'video-merge-with-audio', lang);
        await page.setInputFiles('#tool-form [name="videoFirst"]', path.join(fixtures, first));
        await page.setInputFiles('#tool-form [name="videoSecond"]', path.join(fixtures, second));
        return submit(page);
    }
    out = await merge('a.mp4', 'b.mp4');
    record('merge: two matching clips merge', !out.error, `${out.value} ${out.label}`);
    out = await merge('a.mp4', 'small.mp4');
    record('merge (ar): different sizes are named', out.error && out.label.includes('160×120') && out.label.includes('320×240') && !out.label.includes('مسار صوت'), out.label);
    out = await merge('a.mp4', 'small.mp4', 'en');
    record('merge (en): different sizes are named', out.error && out.label.includes('160x120') && /different sizes/.test(out.label), out.label);
    out = await merge('a.mp4', 'silent.mp4');
    record('merge (ar): the silent second clip is named', out.error && out.label.includes('الثاني') && out.label.includes('مسار صوت'), out.label);
    out = await merge('silent.mp4', 'b.mp4', 'en');
    record('merge (en): the silent first clip is named', out.error && /first clip has no audio/.test(out.label), out.label);

    // --- pin-generator
    await open(page, 'pin-generator');
    await page.fill('#tool-form [name="length"]', '4');
    await page.selectOption('#tool-form [name="weak"]', 'avoid');
    const pins = [];
    for (let i = 0; i < 40; i += 1) {
        out = await submit(page);
        pins.push(out.value);
    }
    const weak = (pin) => /^(\d)\1+$/.test(pin) || /^(\d\d)\1$/.test(pin) || '01234567890'.includes(pin) || '09876543210'.includes(pin);
    record('pin: 40 filtered 4-digit PINs, none weak', pins.every((pin) => /^\d{4}$/.test(pin) && !weak(pin)), pins.slice(0, 6).join(' '));
    record('pin: the page says the filter was on', /استبعاد/.test(out.details));

    record('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} finally {
    await browser.close();
    local.server.close();
}
console.log(failures === 0 ? 'All checks passed.' : `${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);

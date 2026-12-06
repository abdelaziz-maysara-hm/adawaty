/**
 * Real-browser check of the tools that absorbed near-duplicate pages in 0.5.166
 * (the 13 image converters of 0.5.165 have their own matrix, test:smoke:converter):
 *
 *   - every old URL opens the merged tool with its old settings filled in
 *     (the 301 Location, then the form values the page read from it)
 *   - compress-image-to-target-size at 20/50/100/200/500 KB
 *   - images-to-pdf-converter with JPG and PNG, pdf-to-images-converter as JPG and PNG
 *   - audio-format-converter: WAV, M4A, FLAC, OGG, Opus and an MP4 video to MP3 at two
 *     bitrates, MP3 to WAV (each result is read back with ffprobe)
 *   - video-format-converter: MOV, MKV, AVI, WebM to MP4, MP4 to WebM and MOV
 *   - unit-converter: all 21 old categories at their preset pair, the "To" list that
 *     follows the "From" category, the swap button, and the refusal across categories
 *   - word-counter with the numbers the four counters gave
 *
 *   npm run test:smoke:merged
 *   npm run test:smoke:merged -- --base=https://adawaty.tools   (follows the real 301s)
 *
 * Needs Playwright's Chromium, ffmpeg/ffprobe, poppler (pdfinfo) and Python with
 * Pillow on the PATH; nothing binary is committed. Audio/video conversion loads the
 * media engine from jsDelivr, so it needs network.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { REDIRECT_PRESETS, TOOL_REDIRECTS, redirectLocationFor } from '../../worker/tool-redirects.js';
import { startServer } from './server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const fixtures = path.join(root, '.tool-smoke', 'merged-fixtures');
const outDir = path.join(root, '.tool-smoke', 'merged-output');
const args = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
mkdirSync(fixtures, { recursive: true });
mkdirSync(outDir, { recursive: true });
const f = (name) => path.join(fixtures, name);

// ---------------------------------------------------------------- fixtures
execFileSync(process.env.PYTHON ?? 'python3', ['-c', `
import random, sys
from PIL import Image, ImageDraw
out = sys.argv[1]
random.seed(7)
img = Image.new('RGB', (1600, 1200))
px = img.load()
for y in range(1200):
    for x in range(1600):
        n = random.randint(-14, 14)
        px[x, y] = (max(0, min(255, x * 255 // 1600 + n)), max(0, min(255, y * 255 // 1200 + n)), max(0, min(255, 140 + n)))
ImageDraw.Draw(img).ellipse((400, 250, 1200, 950), fill=(240, 200, 160), outline=(20, 20, 20), width=6)
img.save(out + '/big.jpg', quality=95)
small = img.resize((320, 240))
small.save(out + '/a.jpg', quality=90)
small.save(out + '/b.png')
`, fixtures], { stdio: 'inherit' });
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a]);
const tone = (name, codecArgs) => ff('-f', 'lavfi', '-i', 'sine=frequency=440:duration=2', ...codecArgs, f(name));
tone('tone.wav', ['-c:a', 'pcm_s16le']);
tone('tone.mp3', ['-c:a', 'libmp3lame', '-b:a', '192k']);
tone('tone.m4a', ['-c:a', 'aac']);
tone('tone.flac', ['-c:a', 'flac']);
tone('tone.ogg', ['-c:a', 'libvorbis']);
tone('tone.opus', ['-c:a', 'libopus']);
const videoClip = (name, codecArgs) => ff('-f', 'lavfi', '-i', 'testsrc=size=160x120:rate=25:duration=1', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=1', ...codecArgs, '-shortest', f(name));
videoClip('clip.mp4', ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac']);
videoClip('clip.mov', ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac']);
videoClip('clip.mkv', ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac']);
videoClip('clip.avi', ['-c:v', 'mpeg4', '-c:a', 'mp3']);
videoClip('clip.webm', ['-c:v', 'libvpx', '-c:a', 'libvorbis']);
writeFileSync(f('notes.txt'), 'not media');

const probe = (file) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file]).toString());

// ---------------------------------------------------------------- harness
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

async function gotoTool(page, id, query = '', lang = 'en') {
    await page.goto(`${origin}${lang === 'en' ? '/en' : ''}/tools/${id}/${query}`, { waitUntil: 'load' });
    await page.waitForSelector('#tool-form [type=submit]', { timeout: 30000 });
}

async function submitAndRead(page, timeout = 180000) {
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
            filename: link && !link.hidden ? link.download : '',
        };
        if (!out.error && link && !link.hidden) {
            const blob = await (await fetch(link.href)).blob();
            const bytes = new Uint8Array(await blob.arrayBuffer());
            let binary = '';
            for (let index = 0; index < bytes.length; index += 0x8000) binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
            out.base64 = btoa(binary);
        }
        return out;
    });
}

function save(out, name) {
    const file = path.join(outDir, name);
    writeFileSync(file, Buffer.from(out.base64, 'base64'));
    return file;
}

async function formValues(page) {
    return page.evaluate(() => Object.fromEntries(Array.from(document.querySelectorAll('#tool-form select, #tool-form input:not([type=file]), #tool-form textarea')).map((element) => [element.name, element.value])));
}

try {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.route(/googlesyndication|googletagmanager/, (route) => route.abort());

    // ------------------------------------------------ 1. old URLs open the merged tool with the old settings
    for (const [oldId, target] of Object.entries(TOOL_REDIRECTS)) {
        for (const lang of ['ar', 'en']) {
            const name = `${lang === 'en' ? '/en' : ''}/tools/${oldId}/ -> ${target}`;
            try {
                const oldUrl = `${origin}${lang === 'en' ? '/en' : ''}/tools/${oldId}/`;
                const destination = args.base ? oldUrl : redirectLocationFor(oldUrl.replace(origin, 'https://adawaty.tools')).replace('https://adawaty.tools', origin);
                await page.goto(destination, { waitUntil: 'load' });
                await page.waitForSelector('#tool-form [type=submit]', { timeout: 30000 });
                const finalPath = new URL(page.url()).pathname;
                const values = await formValues(page);
                const problems = [];
                if (finalPath !== `${lang === 'en' ? '/en' : ''}/tools/${target}/`) problems.push(`landed on ${finalPath}`);
                for (const [key, value] of Object.entries(REDIRECT_PRESETS[oldId])) {
                    if (values[key] !== value) problems.push(`${key} is "${values[key]}", wanted "${value}"`);
                }
                if (target === 'unit-converter') {
                    const fromCategory = values.from.split(':')[0];
                    const toOptions = await page.$$eval('#tool-form [name="to"] option', (options) => options.map((option) => option.value));
                    if (!toOptions.every((value) => value.startsWith(`${fromCategory}:`))) problems.push('the To list is not limited to the From category');
                }
                record(name, problems.length === 0, problems.join('; '));
            } catch (error) {
                record(name, false, String(error.message).split('\n')[0]);
            }
        }
    }

    // A link that already carries a value keeps it, and an unknown value is ignored.
    await gotoTool(page, 'compress-image-to-target-size', '?targetKb=70');
    record('?targetKb=70 is read', (await formValues(page)).targetKb === '70');
    await gotoTool(page, 'compress-image-to-target-size', '?targetKb=999999');
    record('?targetKb=999999 (out of range) is ignored', (await formValues(page)).targetKb === '100');
    await gotoTool(page, 'audio-format-converter', '?format=not-a-format');
    record('an unknown ?format is ignored', (await formValues(page)).format === 'mp3');

    // ------------------------------------------------ 2. compress to a size
    for (const target of [20, 50, 100, 200, 500]) {
        const name = `compress to ${target} KB`;
        try {
            await gotoTool(page, 'compress-image-to-target-size', `?targetKb=${target}`);
            await page.setInputFiles('#tool-form [name="image"]', f('big.jpg'));
            const out = await submitAndRead(page, 90000);
            if (out.error) { record(name, false, `${out.value} ${out.label}`); continue; }
            const file = save(out, `target-${target}.jpg`);
            const kb = Buffer.from(out.base64, 'base64').length / 1024;
            const info = probe(file).streams[0];
            record(name, kb <= target && info.codec_name === 'mjpeg' && out.filename.endsWith(`-${target}kb.jpg`), `${kb.toFixed(1)} KB, ${info.width}x${info.height}, ${out.filename}`);
        } catch (error) {
            record(name, false, String(error.message).split('\n')[0]);
        }
    }

    // ------------------------------------------------ 3. images <-> PDF
    {
        await gotoTool(page, 'images-to-pdf-converter');
        await page.setInputFiles('#tool-form [name="images"]', [f('a.jpg'), f('b.png')]);
        const out = await submitAndRead(page, 60000);
        const file = out.error ? '' : save(out, 'images.pdf');
        const pages = file ? Number(/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [file]).toString())?.[1]) : 0;
        record('JPG + PNG -> one PDF with 2 pages', !out.error && pages === 2, out.error ? `${out.value} ${out.label}` : `${pages} pages`);
        for (const [format, ext, sniffName] of [['image/jpeg', 'jpg', 'JPEG'], ['image/png', 'png', 'PNG']]) {
            const name = `PDF -> ${ext.toUpperCase()} images`;
            if (!file) { record(name, false, 'no PDF to start from'); continue; }
            await gotoTool(page, 'pdf-to-images-converter', `?format=${encodeURIComponent(format)}`);
            await page.setInputFiles('#tool-form [name="pdf"]', file);
            const converted = await submitAndRead(page, 90000);
            if (converted.error) { record(name, false, `${converted.value} ${converted.label}`); continue; }
            const zip = save(converted, `pdf-pages-${ext}.zip`);
            const names = execFileSync('unzip', ['-Z1', zip]).toString().trim().split('\n');
            const types = names.map((entry) => execFileSync('unzip', ['-p', zip, entry]).subarray(0, 8)).map((head) => (head[0] === 0x89 ? 'PNG' : head[0] === 0xff ? 'JPEG' : '?'));
            record(name, names.length === 2 && types.every((type) => type === sniffName), `${names.join(', ')} (${types.join(',')})`);
        }
    }

    // ------------------------------------------------ 4. audio
    const audioCases = [
        ['tone.wav', 'mp3', '128k'], ['tone.wav', 'mp3', '320k'], ['tone.m4a', 'mp3', '192k'], ['tone.flac', 'mp3', '192k'],
        ['tone.ogg', 'mp3', '192k'], ['tone.opus', 'mp3', '192k'], ['clip.mp4', 'mp3', '192k'], ['tone.mp3', 'wav', '192k'],
    ];
    const expectCodec = { mp3: 'mp3', wav: 'pcm_s16le' };
    for (const [file, format, bitrate] of audioCases) {
        const name = `audio ${file} -> ${format}${format === 'mp3' ? ` ${bitrate}` : ''}`;
        try {
            await gotoTool(page, 'audio-format-converter', `?format=${format}&bitrate=${bitrate}`);
            await page.setInputFiles('#tool-form [name="audio"]', f(file));
            const out = await submitAndRead(page);
            if (out.error) { record(name, false, `${out.value} ${out.label}`); continue; }
            const info = probe(save(out, `audio-${file}-${bitrate}.${format}`));
            const audio = info.streams.filter((stream) => stream.codec_type === 'audio');
            const problems = [];
            if (info.streams.some((stream) => stream.codec_type === 'video')) problems.push('has a video stream');
            if (audio[0]?.codec_name !== expectCodec[format]) problems.push(`codec ${audio[0]?.codec_name}`);
            if (format === 'mp3') {
                const kbps = Number(info.format.bit_rate) / 1000;
                const wanted = Number.parseInt(bitrate, 10);
                if (Math.abs(kbps - wanted) > wanted * 0.15) problems.push(`bitrate ${kbps.toFixed(0)} kbps, wanted ${wanted}`);
            }
            if (Math.abs(Number(info.format.duration) - (file.startsWith('clip') ? 1 : 2)) > 0.3) problems.push(`duration ${info.format.duration}`);
            if (!out.filename.endsWith(`.${format}`)) problems.push(`name ${out.filename}`);
            record(name, problems.length === 0, problems.join('; ') || `${audio[0]?.codec_name}, ${(Number(info.format.bit_rate) / 1000).toFixed(0)} kbps, ${out.filename}`);
        } catch (error) {
            record(name, false, String(error.message).split('\n')[0]);
        }
    }
    {
        await gotoTool(page, 'audio-format-converter', '?format=mp3');
        await page.setInputFiles('#tool-form [name="audio"]', f('notes.txt'));
        const out = await submitAndRead(page, 30000);
        record('audio: a text file is refused', out.error, `${out.value} ${out.label}`);
    }

    // ------------------------------------------------ 5. video
    const videoCases = [['clip.mov', 'mp4'], ['clip.mkv', 'mp4'], ['clip.avi', 'mp4'], ['clip.webm', 'mp4'], ['clip.mp4', 'webm'], ['clip.mp4', 'mov']];
    for (const [file, format] of videoCases) {
        const name = `video ${file} -> ${format}`;
        try {
            await gotoTool(page, 'video-format-converter', `?format=${format}`);
            await page.setInputFiles('#tool-form [name="video"]', f(file));
            const out = await submitAndRead(page);
            if (out.error) { record(name, false, `${out.value} ${out.label}`); continue; }
            const info = probe(save(out, `video-${file}.${format}`));
            const video = info.streams.find((stream) => stream.codec_type === 'video');
            const audio = info.streams.find((stream) => stream.codec_type === 'audio');
            const problems = [];
            if (video?.codec_name !== (format === 'webm' ? 'vp8' : 'h264')) problems.push(`video ${video?.codec_name}`);
            if (format !== 'webm' && video?.pix_fmt !== 'yuv420p') problems.push(`pix_fmt ${video?.pix_fmt}`);
            if (!audio) problems.push('no audio stream');
            if (`${video?.width}x${video?.height}` !== '160x120') problems.push(`size ${video?.width}x${video?.height}`);
            if (!out.filename.endsWith(`.${format}`)) problems.push(`name ${out.filename}`);
            record(name, problems.length === 0, problems.join('; ') || `${video?.codec_name}/${audio?.codec_name}, ${out.filename}`);
        } catch (error) {
            record(name, false, String(error.message).split('\n')[0]);
        }
    }

    // ------------------------------------------------ 6. unit converter
    const ONE_UNIT = {
        'length-converter': 0.6213711922373339, 'weight-converter': 2.2046226218487757, 'temperature-converter': 33.8,
        'area-converter': 10.763910416709722, 'volume-converter': 0.26417205235814845, 'speed-converter': 0.6213711922373339,
        'data-storage-converter': 1024, 'time-unit-converter': 60, 'angle-converter': Math.PI / 180,
        'pressure-converter': 14.503773773022, 'energy-converter': 3600, 'acceleration-converter': 1 / 9.80665,
        'force-unit-converter': 1 / 4.4482216153, 'power-unit-converter': 1000 / 745.699872, 'torque-converter': 1 / 1.3558179483,
        'frequency-converter': 1000, 'density-unit-converter': 0.001, 'flow-rate-converter': 1 / 60 / 0.0630901964,
        'cooking-volume-converter': 236.5882365, 'data-transfer-rate-converter': 0.125, 'illuminance-converter': 1 / 10.7639104,
    };
    for (const [oldId, expected] of Object.entries(ONE_UNIT)) {
        const name = `unit-converter ${oldId} pair: 1 ${REDIRECT_PRESETS[oldId].from} = ${REDIRECT_PRESETS[oldId].to}`;
        try {
            const query = `?from=${encodeURIComponent(REDIRECT_PRESETS[oldId].from)}&to=${encodeURIComponent(REDIRECT_PRESETS[oldId].to)}`;
            await gotoTool(page, 'unit-converter', query);
            await page.fill('#tool-form [name="value"]', '1');
            const out = await submitAndRead(page, 15000);
            const shown = Number(out.value.replaceAll(',', ''));
            const ok = !out.error && Math.abs(shown - expected) <= Math.max(Math.abs(expected) * 1e-8, 1e-9);
            record(name, ok, `${out.value} (${out.details})`);
        } catch (error) {
            record(name, false, String(error.message).split('\n')[0]);
        }
    }
    {
        await gotoTool(page, 'unit-converter', '', 'ar');
        const startValues = await formValues(page);
        record('unit-converter opens at km -> mile with the value 1', startValues.from === 'length:kilometre' && startValues.to === 'length:mile' && startValues.value === '1', JSON.stringify(startValues));
        await page.selectOption('#tool-form [name="from"]', 'temperature:celsius');
        const toTemperature = await page.$$eval('#tool-form [name="to"] option', (options) => options.map((option) => option.value));
        record('choosing a temperature unit limits "To" to temperature units', toTemperature.length === 3 && toTemperature.every((value) => value.startsWith('temperature:')), toTemperature.join(','));
        const afterChange = await formValues(page);
        record('"To" never equals "From" after the category changes', afterChange.to !== afterChange.from && afterChange.to.startsWith('temperature:'), `${afterChange.from} -> ${afterChange.to}`);
        await page.fill('#tool-form [name="value"]', '100');
        await page.selectOption('#tool-form [name="to"]', 'temperature:fahrenheit');
        let out = await submitAndRead(page, 15000);
        record('100 °C = 212 °F', out.value === '212' && out.details.includes('100 °C = 212 °F'), out.details);
        await page.click('.unit-swap');
        const swapped = await formValues(page);
        record('swap exchanges the two units', swapped.from === 'temperature:fahrenheit' && swapped.to === 'temperature:celsius', `${swapped.from} -> ${swapped.to}`);
        out = await submitAndRead(page, 15000);
        record('100 °F = 37.7777777778 °C', out.value === '37.7777777778', out.value);
        // The page accepts a mismatched pair typed in through the DOM and refuses it.
        await page.evaluate(() => {
            const to = document.querySelector('#tool-form [name="to"]');
            const option = document.createElement('option');
            option.value = 'mass:kilogram';
            option.textContent = 'kg';
            to.append(option);
            to.value = 'mass:kilogram';
        });
        out = await submitAndRead(page, 15000);
        record('a pair from different categories is refused', out.error && /الفئة/.test(`${out.value}${out.label}${out.details}`), `${out.value} ${out.label} ${out.details}`);
    }

    // ------------------------------------------------ 7. word counter
    {
        await gotoTool(page, 'word-counter');
        await page.fill('#tool-form [name="text"]', 'First line. Second line!\n\nNew paragraph?');
        let out = await submitAndRead(page, 15000);
        record('word-counter: words, characters, lines, sentences, paragraphs', out.value === '6' && out.details === '40 characters (34 without spaces) — 3 lines (2 non-empty) — 3 sentences — 2 paragraphs', `${out.value} | ${out.details}`);
        await gotoTool(page, 'word-counter', '', 'ar');
        await page.fill('#tool-form [name="text"]', 'مرحبا بالعالم. كيف حالك؟');
        out = await submitAndRead(page, 15000);
        record('word-counter (Arabic text and page)', out.value === '4' && /2 جملة/.test(out.details) && /1 فقرة/.test(out.details), `${out.value} | ${out.details}`);
    }

    record('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} finally {
    await browser.close();
    local?.server.close();
}

console.log(`\n${results.length - failures}/${results.length} checks passed.`);
process.exit(failures ? 1 : 0);

// END OF FILE

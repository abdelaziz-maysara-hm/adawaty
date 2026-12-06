/**
 * Real-browser check of the statements the hand-written copy of 0.5.166 makes about
 * media, PDF and image tools. Every number in those pages (output sizes, durations,
 * file names, refusals) is measured here on generated fixtures, and the outputs are read
 * back with ffprobe, ffmpeg and Pillow:
 *
 *   - video-format-converter: MKV, AVI and animated GIF outputs
 *   - audio-format-converter: a video without sound is refused
 *   - pdf-to-images-converter: a password-protected PDF is refused
 *   - audio-speed-changer: 2x and 0.5x change the length, output is WAV
 *   - bass-booster: the output is MP3 at 192 kbps and the 110 Hz level rises
 *   - gif-reverser / gif-speed-changer: frame order, frame count, loop, duration
 *   - video-contact-sheet-generator, grid-maker, image-blur-tool, image-batch-processor
 *
 *   npm run test:smoke:claims
 *   npm run test:smoke:claims -- --base=https://adawaty.tools
 *
 * Needs Playwright's Chromium, ffmpeg/ffprobe and Python with Pillow on the PATH; nothing
 * binary is committed. Audio/video tools load the media engine from jsDelivr (network).
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const fixtures = path.join(root, '.tool-smoke', 'claims-fixtures');
const outDir = path.join(root, '.tool-smoke', 'claims-output');
const existing = path.join(root, '.tool-smoke', 'fixtures');
const args = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
mkdirSync(fixtures, { recursive: true });
mkdirSync(outDir, { recursive: true });
const f = (name) => path.join(fixtures, name);
const python = (code, ...rest) => execFileSync(process.env.PYTHON ?? 'python3', ['-c', code, ...rest]).toString();
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a]);
const probe = (file) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file]).toString());

// ---------------------------------------------------------------- fixtures
ff('-f', 'lavfi', '-i', 'testsrc=size=160x120:rate=25:duration=1', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', f('clip.mp4'));
ff('-f', 'lavfi', '-i', 'testsrc=size=160x120:rate=25:duration=12', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=12', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', f('long.mp4'));
ff('-f', 'lavfi', '-i', 'testsrc=size=160x120:rate=25:duration=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-an', f('silent.mp4'));
ff('-f', 'lavfi', '-i', 'sine=frequency=440:duration=2', '-c:a', 'pcm_s16le', f('tone.wav'));
ff('-f', 'lavfi', '-i', 'sine=frequency=50:duration=2', '-c:a', 'libmp3lame', '-b:a', '192k', f('low.mp3'));
ff('-f', 'lavfi', '-i', 'sine=frequency=110:duration=2', '-c:a', 'libmp3lame', '-b:a', '192k', f('shelf.mp3'));
ff('-f', 'lavfi', '-i', 'sine=frequency=1000:duration=2', '-c:a', 'libmp3lame', '-b:a', '192k', f('high.mp3'));
python(`
import sys
from PIL import Image
out = sys.argv[1]
colours = [(255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0), (255, 0, 255)]
frames = [Image.new('RGB', (80, 60), c).convert('P', palette=Image.ADAPTIVE) for c in colours]
frames[0].save(out + '/colours.gif', save_all=True, append_images=frames[1:], duration=200, loop=0)
base = Image.new('RGB', (320, 240))
px = base.load()
for y in range(240):
    for x in range(320):
        px[x, y] = ((x * 7) % 256, (y * 11) % 256, ((x + y) * 5) % 256) if (x // 8 + y // 8) % 2 else (255, 255, 255)
long_frames = [Image.new('RGB', (80, 60), (i * 12, 255 - i * 12, 128)).convert('P', palette=Image.ADAPTIVE) for i in range(20)]
long_frames[0].save(out + '/long.gif', save_all=True, append_images=long_frames[1:], duration=100, loop=0)
base.save(out + '/a.jpg', quality=92)
for i, name in enumerate(['g1.jpg', 'g2.jpg', 'g3.jpg', 'g4.jpg', 'g5.jpg', 'g6.jpg']):
    base.rotate(i * 15).save(out + '/' + name, quality=90)
base.save(out + '/b.png')
base.resize((640, 480)).save(out + '/c.webp')
big = base.resize((1600, 1200)); big.save(out + '/big.jpg', quality=92)
for i in range(31):
    base.resize((60, 45)).save(out + f'/tiny{i:02d}.png')
`, fixtures);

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

async function run(name, body) {
    try {
        await body();
    } catch (error) {
        record(name, false, String(error.message).split('\n')[0]);
    }
}

const gifFrames = (file) => JSON.parse(python(`
import json, sys
from PIL import Image
im = Image.open(sys.argv[1])
frames = []
for i in range(im.n_frames):
    im.seek(i)
    frames.append({'colour': list(im.convert('RGB').getpixel((5, 5))), 'duration': im.info.get('duration')})
print(json.dumps({'loop': im.info.get('loop'), 'frames': frames, 'size': list(im.size)}))
`, file));
const near = (a, b, tolerance = 60) => a.every((value, index) => Math.abs(value - b[index]) <= tolerance);

try {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    await page.route(/googlesyndication|googletagmanager/, (route) => route.abort());

    // ------------------------------------------------ video outputs the copy mentions
    for (const format of ['mkv', 'avi', 'gif']) {
        const name = `video-format-converter mp4 -> ${format}`;
        await run(name, async () => {
            await gotoTool(page, 'video-format-converter', `?format=${format}`);
            await page.setInputFiles('#tool-form [name="video"]', f('clip.mp4'));
            const out = await submitAndRead(page);
            if (out.error) return record(name, false, `${out.value} ${out.label}`);
            const info = probe(save(out, `clip.${format}`));
            const video = info.streams.find((stream) => stream.codec_type === 'video');
            const audio = info.streams.find((stream) => stream.codec_type === 'audio');
            const problems = [];
            if (format === 'gif') {
                if (video?.codec_name !== 'gif') problems.push(`codec ${video?.codec_name}`);
                if (audio) problems.push('gif has an audio stream');
                if (video?.width !== 480) problems.push(`width ${video?.width}`);
            } else {
                if (video?.codec_name !== 'h264') problems.push(`codec ${video?.codec_name}`);
                if (!audio) problems.push('no audio');
            }
            if (!out.filename.endsWith(`.${format}`)) problems.push(`name ${out.filename}`);
            record(name, problems.length === 0, problems.join('; ') || `${video?.codec_name}${audio ? `/${audio.codec_name}` : ''} ${video?.width}x${video?.height} ${out.filename}`);
        });
    }

    // ------------------------------------------------ refusals the copy mentions
    await run('audio-format-converter: a video with no audio track is refused', async () => {
        await gotoTool(page, 'audio-format-converter', '?format=mp3');
        await page.setInputFiles('#tool-form [name="audio"]', f('silent.mp4'));
        const out = await submitAndRead(page, 90000);
        record('audio-format-converter: a video with no audio track is refused', out.error, `${out.value} | ${out.label} | ${out.details}`);
    });
    await run('pdf-to-images-converter: a password-protected PDF is refused', async () => {
        await gotoTool(page, 'pdf-to-images-converter');
        await page.setInputFiles('#tool-form [name="pdf"]', path.join(existing, 'locked.pdf'));
        const out = await submitAndRead(page, 60000);
        record('pdf-to-images-converter: a password-protected PDF is refused', out.error, `${out.value} | ${out.label} | ${out.details}`);
    });

    // ------------------------------------------------ audio
    for (const [rate, seconds, shown] of [['2', 1, '0:01'], ['0.5', 4, '0:04']]) {
        const name = `audio-speed-changer ${rate}x on a 2 s tone`;
        await run(name, async () => {
            await gotoTool(page, 'audio-speed-changer');
            await page.setInputFiles('#tool-form [name="audio"]', f('tone.wav'));
            await page.fill('#tool-form [name="rate"]', rate);
            const out = await submitAndRead(page, 60000);
            if (out.error) return record(name, false, `${out.value} ${out.label}`);
            const info = probe(save(out, `speed-${rate}.wav`));
            const problems = [];
            if (Math.abs(Number(info.format.duration) - seconds) > 0.1) problems.push(`duration ${info.format.duration}`);
            if (info.streams[0].codec_name !== 'pcm_s16le') problems.push(`codec ${info.streams[0].codec_name}`);
            if (out.filename !== 'adawaty-speed-changed-audio.wav') problems.push(`name ${out.filename}`);
            if (out.value !== shown) problems.push(`value ${out.value}`);
            record(name, problems.length === 0, problems.join('; ') || `${out.value}, ${out.details}, ${out.filename}`);
        });
    }
    const meanOf = (input) => {
        const text = execFileSync('sh', ['-c', `ffmpeg -v info -i '${input}' -af volumedetect -f null - 2>&1 | grep mean_volume`]).toString();
        return Number(/mean_volume: (-?[\d.]+) dB/.exec(text)[1]);
    };
    for (const [file, low, high] of [['low.mp3', 4.5, 7.5], ['shelf.mp3', 2, 4.5], ['high.mp3', -1, 1]]) {
        const name = `bass-booster +6 dB on ${file}`;
        await run(name, async () => {
            await gotoTool(page, 'bass-booster');
            await page.setInputFiles('#tool-form [name="audio"]', f(file));
            await page.selectOption('#tool-form [name="gain"]', '6');
            const out = await submitAndRead(page);
            if (out.error) return record(name, false, `${out.value} ${out.label}`);
            const output = save(out, `boosted-${file}`);
            const info = probe(output);
            const gain = meanOf(output) - meanOf(f(file));
            const problems = [];
            if (info.streams[0].codec_name !== 'mp3') problems.push(`codec ${info.streams[0].codec_name}`);
            if (Math.abs(Number(info.format.bit_rate) / 1000 - 192) > 25) problems.push(`bitrate ${Number(info.format.bit_rate) / 1000}`);
            if (out.filename !== `adawaty-${file.replace('.mp3', '')}-bass-boosted.mp3`) problems.push(`name ${out.filename}`);
            if (gain < low || gain > high) problems.push(`level changed by ${gain.toFixed(1)} dB, expected ${low} to ${high}`);
            record(`bass-booster: MP3 192 kbps; +6 dB gives ${low > 4 ? 'about +6 dB at 50 Hz' : low > 1 ? 'about +3 dB at the 110 Hz corner' : 'no change at 1 kHz'}`, problems.length === 0, problems.join('; ') || `${gain.toFixed(1)} dB, ${out.filename}`);
        });
    }

    // ------------------------------------------------ gif
    await run('gif-reverser', async () => {
        await gotoTool(page, 'gif-reverser');
        await page.setInputFiles('#tool-form [name="gif"]', f('colours.gif'));
        const out = await submitAndRead(page);
        if (out.error) return record('gif-reverser', false, `${out.value} ${out.label}`);
        const result = gifFrames(save(out, 'colours-reversed.gif'));
        const wanted = [[255, 0, 255], [255, 255, 0], [0, 0, 255], [0, 255, 0], [255, 0, 0]];
        const problems = [];
        if (result.frames.length !== 5) problems.push(`${result.frames.length} frames`);
        result.frames.forEach((frame, index) => { if (!near(frame.colour, wanted[index] ?? [0, 0, 0])) problems.push(`frame ${index} ${frame.colour}`); });
        if (result.loop !== 0) problems.push(`loop ${result.loop}`);
        if (out.filename !== 'colours-reversed.gif') problems.push(`name ${out.filename}`);
        record('gif-reverser: same frames in reverse order, loops forever', problems.length === 0, problems.join('; ') || out.filename);
    });
    // Playing 2x faster halves the running time; the encoder may skip frames to keep a steady
    // frame rate, so the frame count is only checked to be no larger than the original.
    for (const [speed, seconds] of [['2', 1], ['0.5', 4]]) {
        const name = `gif-speed-changer ${speed}x on a 2 s, 20-frame GIF`;
        await run(name, async () => {
            await gotoTool(page, 'gif-speed-changer');
            await page.setInputFiles('#tool-form [name="gif"]', f('long.gif'));
            await page.fill('#tool-form [name="speed"]', speed);
            const out = await submitAndRead(page);
            if (out.error) return record(name, false, `${out.value} ${out.label}`);
            const result = gifFrames(save(out, `long-speed-${speed}.gif`));
            const total = result.frames.reduce((sum, frame) => sum + (frame.duration ?? 0), 0) / 1000;
            const problems = [];
            if (Math.abs(total - seconds) > seconds * 0.25) problems.push(`duration ${total}s, wanted about ${seconds}s`);
            if (result.frames.length > 20) problems.push(`${result.frames.length} frames`);
            if (result.loop !== 0) problems.push(`loop ${result.loop}`);
            if (out.filename !== 'long-speed.gif') problems.push(`name ${out.filename}`);
            record(name, problems.length === 0, problems.join('; ') || `${total.toFixed(2)} s, ${result.frames.length} frames, ${out.filename}`);
        });
    }

    // ------------------------------------------------ image layout tools
    await run('video-contact-sheet-generator', async () => {
        await gotoTool(page, 'video-contact-sheet-generator');
        await page.setInputFiles('#tool-form [name="video"]', f('long.mp4'));
        const out = await submitAndRead(page, 120000);
        if (out.error) return record('video-contact-sheet-generator', false, `${out.value} ${out.label}`);
        const info = probe(save(out, 'sheet.jpg'));
        const stream = info.streams[0];
        const problems = [];
        if (`${stream.width}x${stream.height}` !== '1480x1120') problems.push(`size ${stream.width}x${stream.height}`);
        if (stream.codec_name !== 'mjpeg') problems.push(`codec ${stream.codec_name}`);
        if (out.filename !== 'adawaty-video-contact-sheet.jpg') problems.push(`name ${out.filename}`);
        record('video-contact-sheet-generator: 9 frames, 3 columns, 480 px of a 4:3 video = 1480 x 1120', problems.length === 0, problems.join('; ') || `${out.value} | ${out.details} | ${out.filename}`);
    });
    await run('grid-maker', async () => {
        await gotoTool(page, 'grid-maker');
        await page.setInputFiles('#tool-form [name="images"]', ['g1.jpg', 'g2.jpg', 'g3.jpg', 'g4.jpg', 'g5.jpg', 'g6.jpg'].map(f));
        const out = await submitAndRead(page, 60000);
        if (out.error) return record('grid-maker', false, `${out.value} ${out.label}`);
        const stream = probe(save(out, 'grid.png')).streams[0];
        const problems = [];
        if (`${stream.width}x${stream.height}` !== '916x608') problems.push(`size ${stream.width}x${stream.height}`);
        if (out.filename !== 'adawaty-image-grid.png') problems.push(`name ${out.filename}`);
        record('grid-maker: 6 images, 3 columns, 300 px cells, 8 px gap = 916 x 608', problems.length === 0, problems.join('; ') || `${out.value} | ${out.details} | ${out.filename}`);
        await gotoTool(page, 'grid-maker');
        await page.setInputFiles('#tool-form [name="images"]', [f('a.jpg')]);
        const one = await submitAndRead(page, 30000);
        record('grid-maker: one image is refused', one.error, `${one.value} | ${one.label}`);
    });
    await run('image-blur-tool', async () => {
        await gotoTool(page, 'image-blur-tool');
        await page.setInputFiles('#tool-form [name="image"]', f('a.jpg'));
        const out = await submitAndRead(page, 60000);
        if (out.error) return record('image-blur-tool', false, `${out.value} ${out.label}`);
        const file = save(out, 'a-blurred.jpg');
        const edges = (input) => Number(python(`
import sys
from PIL import Image, ImageFilter, ImageStat
im = Image.open(sys.argv[1]).convert('L')
print(ImageStat.Stat(im.filter(ImageFilter.FIND_EDGES)).mean[0])
`, input));
        const stream = probe(file).streams[0];
        const problems = [];
        if (`${stream.width}x${stream.height}` !== '320x240') problems.push(`size ${stream.width}x${stream.height}`);
        if (out.filename !== 'a-blurred.jpg') problems.push(`name ${out.filename}`);
        if (!(edges(file) < edges(f('a.jpg')) * 0.5)) problems.push(`edges ${edges(file).toFixed(1)} vs ${edges(f('a.jpg')).toFixed(1)}`);
        record('image-blur-tool: same size, name <base>-blurred.jpg, much softer edges', problems.length === 0, problems.join('; ') || `${out.value} | ${out.details} | ${out.filename}`);
    });
    await run('image-batch-processor', async () => {
        await gotoTool(page, 'image-batch-processor');
        await page.setInputFiles('#tool-form [name="images"]', [f('big.jpg'), f('a.jpg'), f('b.png')]);
        await page.fill('#tool-form [name="maxWidth"]', '100');
        await page.selectOption('#tool-form [name="format"]', 'webp');
        await page.selectOption('#tool-form [name="grayscale"]', 'yes');
        await page.selectOption('#tool-form [name="rotation"]', '90');
        const out = await submitAndRead(page, 90000);
        if (out.error) return record('image-batch-processor', false, `${out.value} ${out.label}`);
        const zip = save(out, 'batch.zip');
        const entries = JSON.parse(python(`
import json, sys, zipfile, io
from PIL import Image
z = zipfile.ZipFile(sys.argv[1])
rows = []
for name in z.namelist():
    im = Image.open(io.BytesIO(z.read(name))).convert('RGB')
    r, g, b = im.getpixel((im.width // 2, im.height // 2))
    rows.append({'name': name, 'size': list(im.size), 'grey': max(abs(r - g), abs(g - b)) < 6})
print(json.dumps(rows))
`, zip));
        const names = entries.map((entry) => entry.name).sort().join(',');
        const problems = [];
        if (names !== 'a-processed.webp,b-processed.webp,big-processed.webp') problems.push(`entries ${names}`);
        for (const entry of entries) {
            if (entry.size.join('x') !== '75x100') problems.push(`${entry.name} ${entry.size.join('x')}`);
            if (!entry.grey) problems.push(`${entry.name} not grey`);
        }
        if (out.filename !== 'adawaty-processed-images.zip') problems.push(`zip ${out.filename}`);
        record('image-batch-processor: max width 100, WebP, grey, 90 deg => 75 x 100 in <base>-processed.webp', problems.length === 0, problems.join('; ') || `${out.value} | ${out.details}`);
        await gotoTool(page, 'image-batch-processor');
        const many = Array.from({ length: 31 }, (_, index) => f(`tiny${String(index).padStart(2, '0')}.png`));
        await page.setInputFiles('#tool-form [name="images"]', many);
        const refused = await submitAndRead(page, 60000);
        record('image-batch-processor: 31 images are refused (limit 30)', refused.error, `${refused.value} | ${refused.label}`);
    });

    record('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} finally {
    await browser.close();
    local?.server.close();
}

console.log(`\n${results.length - failures}/${results.length} checks passed.`);
process.exit(failures ? 1 : 0);

// END OF FILE

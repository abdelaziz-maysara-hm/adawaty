// PDF translation in the browser with Marian (OPUS-MT) models run by
// Transformers.js on the CPU (WebAssembly). Each page is rendered to an image,
// every paragraph of the original text is covered with its own background
// colour and the translation is written in the same place, so the layout,
// pictures and colours stay. An invisible text layer with the translated
// words keeps the result searchable and copyable.
import { loadPdfJs, loadPdfLib } from '../pdf-processing.js';
import { buildLines, toViewportItems } from './text-geometry.js';
import { linesToBlocks, scriptCounts, splitSentences, wrapWords } from './translate-layout.js';
import { drawHiddenWords, loadHiddenTextFonts } from './hidden-text.js';

const TRANSFORMERS_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
export const MODELS = Object.freeze({
    'en-ar': 'Xenova/opus-mt-en-ar',
    'ar-en': 'Xenova/opus-mt-ar-en',
});
const RENDER_SCALE = 2;
export const MAX_PAGES = 30;
// The optional cloud engine (Workers AI) covers the first pages; the rest use the browser model.
export const CLOUD_PAGE_LIMIT = 10;
const CLOUD_BATCH_CHARS = 6000;
const CLOUD_BATCH_ITEMS = 60;

let transformersPromise;
const translators = new Map();

async function loadTranslator(direction, onStatus) {
    if (translators.has(direction)) return translators.get(direction);
    transformersPromise ??= import(TRANSFORMERS_URL).catch((error) => {
        transformersPromise = undefined;
        throw new Error(`Unable to load the translation engine: ${error.message}`);
    });
    const { pipeline, env } = await transformersPromise;
    env.allowLocalModels = false;
    const files = new Map();
    const promise = pipeline('translation', MODELS[direction], {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: (event) => {
            if (event.status === 'progress' && event.total) {
                files.set(event.file, { loaded: event.loaded, total: event.total });
                const loaded = [...files.values()].reduce((sum, f) => sum + f.loaded, 0);
                const total = [...files.values()].reduce((sum, f) => sum + f.total, 0);
                onStatus?.({ stage: 'download', loaded, total });
            }
        },
    }).catch((error) => {
        translators.delete(direction);
        throw error;
    });
    translators.set(direction, promise);
    return promise;
}

const TERMINAL = /[.!?؟:;…]["'”’)]*$/;

/** Marian models drop or garble short fragments such as headings; these
 *  rewrites make them read like a sentence, and the added punctuation is
 *  removed again afterwards. */
export function prepareSegment(text, direction) {
    const words = text.trim().split(/\s+/);
    if (words.length > 4 || TERMINAL.test(text.trim())) return { input: text, strip: false };
    if (direction === 'en-ar' && !/\d/.test(text) && /^[A-Za-z][A-Za-z' -]*$/.test(text.trim())) {
        return { input: `The ${text.trim().toLowerCase()}.`, strip: true };
    }
    return { input: `${text.trim()}.`, strip: true };
}

/** Output that is empty or loops on one word is treated as a failed translation. */
export function cleanTranslation(output, source, strip) {
    let text = String(output ?? '').trim();
    if (!/^\([a-zA-Z\u0621-\u064A]\)/.test(source.trim())) text = text.replace(/^\((?:[a-zA-Z]|[\u0621-\u064A])\)\s*/, '');
    if (strip) text = text.replace(/[.\u06D4]+$/, '').trim();
    if (!text) return '';
    const words = text.split(/\s+/);
    const counts = new Map();
    for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
    if (words.length >= 4 && Math.max(...counts.values()) >= Math.max(3, words.length / 2)) return '';
    return text;
}

async function translateSegment(translator, text, direction) {
    const { input, strip } = prepareSegment(text, direction);
    const [result] = await translator(input, { max_new_tokens: 512 });
    return cleanTranslation(result?.translation_text, text, strip);
}

export function detectDirection(text) {
    const { arabic, latin } = scriptCounts(text);
    if (!arabic && !latin) return null;
    return arabic > latin ? 'ar-en' : 'en-ar';
}

async function extractPages(document, maxPages) {
    const pages = [];
    for (let index = 0; index < Math.min(document.numPages, maxPages); index += 1) {
        const page = await document.getPage(index + 1);
        const viewport = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        const blocks = linesToBlocks(buildLines(toViewportItems(content.items, viewport.transform)));
        pages.push({ index, width: viewport.width, height: viewport.height, blocks });
        page.cleanup();
    }
    return pages;
}

/** Median colour of the pixels just outside a rectangle (the paragraph's background). */
function sampleBackground(data, width, height, box) {
    const values = [];
    const push = (x, y) => {
        if (x < 0 || y < 0 || x >= width || y >= height) return;
        const i = (y * width + x) * 4;
        values.push([data[i], data[i + 1], data[i + 2]]);
    };
    for (let x = box.x0; x <= box.x1; x += 2) { push(x, box.y0 - 2); push(x, box.y1 + 2); }
    for (let y = box.y0; y <= box.y1; y += 2) { push(box.x0 - 2, y); push(box.x1 + 2, y); }
    if (!values.length) return [255, 255, 255];
    const median = (channel) => values.map((v) => v[channel]).sort((a, b) => a - b)[Math.floor(values.length / 2)];
    return [median(0), median(1), median(2)];
}

/** Average colour of the pixels inside the box that differ clearly from the background (the ink). */
function sampleInk(data, width, box, background) {
    let r = 0; let g = 0; let b = 0; let n = 0;
    for (let y = box.y0; y < box.y1; y += 1) {
        for (let x = box.x0; x < box.x1; x += 1) {
            const i = (y * width + x) * 4;
            const distance = Math.abs(data[i] - background[0]) + Math.abs(data[i + 1] - background[1]) + Math.abs(data[i + 2] - background[2]);
            if (distance > 200) { r += data[i]; g += data[i + 1]; b += data[i + 2]; n += 1; }
        }
    }
    if (!n) {
        const light = background[0] + background[1] + background[2] > 382;
        return light ? [0, 0, 0] : [255, 255, 255];
    }
    return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}

/**
 * Space a translation may use (viewport points): the paragraph's own box,
 * widened to the page's text margins on the side the new language grows
 * towards and lengthened down to the next paragraph, as long as no other
 * paragraph is in the way. Translations are often longer than the original.
 */
function writingArea(block, page, targetRtl) {
    const others = page.blocks.filter((other) => other !== block);
    const left = Math.min(...page.blocks.map((b) => b.x0));
    const right = Math.max(...page.blocks.map((b) => b.x1));
    const hits = (x0, x1, y0, y1) => others.some((o) => o.x0 < x1 && o.x1 > x0 && o.y0 < y1 && o.y1 > y0);
    let x0 = block.x0;
    let x1 = block.x1;
    if (!targetRtl && !hits(left, block.x0, block.y0, block.y1)) x0 = left;
    if (targetRtl && !hits(block.x1, right, block.y0, block.y1)) x1 = right;
    if (block.rtl && !targetRtl && !hits(left, block.x1, block.y0, block.y1)) x0 = left;
    if (!block.rtl && targetRtl && !hits(block.x0, right, block.y0, block.y1)) x1 = right;
    const below = others.filter((o) => o.y0 >= block.y1 - 0.5 && o.x0 < x1 && o.x1 > x0).map((o) => o.y0);
    const limit = Math.min(page.height - 18, block.y1 + block.lineSize * 3, ...below.map((y) => y - 2));
    return { x0, x1, y1: Math.max(block.y1, limit) };
}

function fitText(context, text, box, startSize, rtl, family) {
    const words = text.split(/\s+/).filter(Boolean);
    let size = startSize;
    for (; size >= 4; size -= 0.5) {
        context.font = `${size}px ${family}`;
        const lines = wrapWords(words, box.w, (word) => context.measureText(word).width);
        if (lines.length * size * 1.25 <= box.h) return { size, lines };
    }
    context.font = `4px ${family}`;
    return { size: 4, lines: wrapWords(words, box.w, (word) => context.measureText(word).width) };
}

/**
 * @param {Uint8Array} bytes
 * @param {{direction: 'auto'|'en-ar'|'ar-en', output: 'pdf'|'txt', onStatus?: Function}} options
 */
/**
 * Translate blocks with the opt-in cloud engine (/api/ai/translate), one request
 * per page (or smaller batches). Stops at the first error that allows a fallback
 * and returns it, so the browser model can finish the remaining blocks.
 */
async function translateWithCloud(work, sourceArabic, onStatus) {
    const { callCloudAi } = await import('../cloud-ai.js?v=ai1');
    const batches = [];
    let current = [];
    let size = 0;
    let pageIndex = -1;
    for (const item of work) {
        if (item.page.index >= CLOUD_PAGE_LIMIT || item.block.text.length > CLOUD_BATCH_CHARS) continue;
        const length = item.block.text.length;
        if (current.length && (item.page.index !== pageIndex || size + length > CLOUD_BATCH_CHARS || current.length >= CLOUD_BATCH_ITEMS)) {
            batches.push(current);
            current = [];
            size = 0;
        }
        current.push(item);
        size += length;
        pageIndex = item.page.index;
    }
    if (current.length) batches.push(current);
    let translatedBlocks = 0;
    let done = 0;
    for (const batch of batches) {
        try {
            // eslint-disable-next-line no-await-in-loop -- one request at a time keeps within the rate limit
            const { translations } = await callCloudAi('translate', { segments: batch.map((item) => item.block.text), from: sourceArabic ? 'ar' : 'en' });
            batch.forEach((item, index) => {
                if (translations[index]) {
                    item.block.translation = translations[index];
                    translatedBlocks += 1;
                }
            });
        } catch (error) {
            if (!error?.fallback) throw error;
            return { translatedBlocks, fallback: error };
        }
        done += batch.length;
        onStatus?.({ stage: 'translate', done, total: work.length, engine: 'cloud' });
    }
    return { translatedBlocks, fallback: null };
}

export async function translatePdf(bytes, { direction = 'auto', output = 'pdf', engine = 'browser', onStatus } = {}) {
    const pdfjs = await loadPdfJs();
    const task = pdfjs.getDocument({ data: bytes.slice(0), isEvalSupported: false });
    const document = await task.promise;
    try {
        const pages = await extractPages(document, MAX_PAGES);
        const allText = pages.flatMap((page) => page.blocks.map((block) => block.text)).join(' ');
        if (!allText.trim()) return { error: 'no-text' };
        const chosen = direction === 'auto' ? detectDirection(allText) : direction;
        if (!chosen) return { error: 'no-text' };
        const sourceArabic = chosen === 'ar-en';

        // Translate every block that is in the source language; leave the rest as it is.
        const blocks = pages.flatMap((page) => page.blocks.map((block) => ({ page, block })));
        const work = blocks.filter(({ block }) => {
            const { arabic, latin } = scriptCounts(block.text);
            return sourceArabic ? arabic > 0 : latin > 0 && latin >= arabic;
        });
        let cloud = { translatedBlocks: 0, fallback: null };
        if (engine === 'cloud') cloud = await translateWithCloud(work, sourceArabic, onStatus);
        const remaining = work.filter(({ block }) => !block.translation);
        const translator = remaining.length ? await loadTranslator(chosen, onStatus) : null;
        let done = work.length - remaining.length;
        for (const { block } of remaining) {
            const sentences = splitSentences(block.text);
            const translated = [];
            for (const sentence of sentences) {
                // eslint-disable-next-line no-await-in-loop -- one model, one sentence at a time
                translated.push(await translateSegment(translator, sentence, chosen));
            }
            // When the model gives nothing usable, the original text is left in place.
            if (translated.every(Boolean)) block.translation = translated.join(' ');
            done += 1;
            onStatus?.({ stage: 'translate', done, total: work.length });
        }

        if (output === 'txt') {
            const text = pages.map((page) => [
                `— ${page.index + 1} —`,
                ...page.blocks.map((block) => block.translation ?? block.text),
            ].join('\n\n')).join('\n\n');
            return { text, direction: chosen, pages: pages.length, totalPages: document.numPages, blocks: work.length, cloudBlocks: cloud.translatedBlocks, fallback: cloud.fallback };
        }

        const { PDFDocument } = await loadPdfLib();
        const pdf = await PDFDocument.create();
        const fonts = await loadHiddenTextFonts(pdf);
        const targetRtl = !sourceArabic;
        const family = targetRtl ? '"Noto Sans Arabic", "Noto Naskh Arabic", Tahoma, "Segoe UI", Arial, sans-serif' : '"Noto Sans", Arial, "Segoe UI", sans-serif';
        for (const page of pages) {
            const pdfPage = await document.getPage(page.index + 1);
            const viewport = pdfPage.getViewport({ scale: RENDER_SCALE });
            const canvas = window.document.createElement('canvas');
            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            const context = canvas.getContext('2d', { willReadFrequently: true });
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, canvas.width, canvas.height);
            await pdfPage.render({ canvasContext: context, viewport }).promise;
            const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
            const hidden = [];
            const targets = page.blocks.filter((block) => block.translation);
            // Erase all translated paragraphs first, then write, so a block never covers its neighbour's new text.
            const prepared = targets.map((block) => {
                const box = {
                    x0: Math.max(0, Math.floor(block.x0 * RENDER_SCALE) - 2),
                    y0: Math.max(0, Math.floor(block.y0 * RENDER_SCALE) - 2),
                    x1: Math.min(canvas.width, Math.ceil(block.x1 * RENDER_SCALE) + 2),
                    y1: Math.min(canvas.height, Math.ceil(block.y1 * RENDER_SCALE) + 2),
                };
                const background = sampleBackground(pixels, canvas.width, canvas.height, box);
                const ink = sampleInk(pixels, canvas.width, box, background);
                return { block, box, background, ink };
            });
            for (const { box, background } of prepared) {
                context.fillStyle = `rgb(${background.join(',')})`;
                context.fillRect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
            }
            for (const { block, box, ink } of prepared) {
                const room = writingArea(block, page, targetRtl);
                const area = {
                    x0: Math.max(box.x0, Math.floor(room.x0 * RENDER_SCALE)),
                    x1: Math.min(canvas.width, Math.ceil(room.x1 * RENDER_SCALE)),
                    y0: box.y0,
                    y1: Math.min(canvas.height, Math.ceil(room.y1 * RENDER_SCALE)),
                };
                if (room.x0 < block.x0) area.x0 = Math.floor(room.x0 * RENDER_SCALE);
                const fit = { w: area.x1 - area.x0 - 4, h: area.y1 - area.y0 - 2 };
                const startSize = (block.lineSize / 1.2) * RENDER_SCALE;
                const { size, lines } = fitText(context, block.translation, fit, startSize, targetRtl, family);
                context.font = `${size}px ${family}`;
                context.fillStyle = `rgb(${ink.join(',')})`;
                context.textBaseline = 'alphabetic';
                const space = context.measureText(' ').width;
                lines.forEach((words, lineIndex) => {
                    const baseline = area.y0 + 1 + size * (lineIndex + 1) * 1.25 - size * 0.25;
                    let x = targetRtl ? area.x1 - 2 : area.x0 + 2;
                    for (const word of words) {
                        const w = context.measureText(word).width;
                        const left = targetRtl ? x - w : x;
                        context.direction = targetRtl ? 'rtl' : 'ltr';
                        context.textAlign = 'left';
                        context.fillText(word, left, baseline);
                        hidden.push({ text: word, x0: left / RENDER_SCALE, x1: (left + w) / RENDER_SCALE, y0: (baseline - size * 0.8) / RENDER_SCALE, y1: (baseline + size * 0.2) / RENDER_SCALE });
                        x = targetRtl ? x - w - space : x + w + space;
                    }
                });
            }
            context.direction = 'ltr';
            const jpgBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
            const image = await pdf.embedJpg(new Uint8Array(await jpgBlob.arrayBuffer()));
            const outPage = pdf.addPage([page.width, page.height]);
            outPage.drawImage(image, { x: 0, y: 0, width: page.width, height: page.height });
            drawHiddenWords(outPage, fonts, hidden, page.height);
            canvas.width = 0;
            canvas.height = 0;
            pdfPage.cleanup();
        }
        pdf.setCreator('adawaty.tools');
        return { bytes: await pdf.save(), direction: chosen, pages: pages.length, totalPages: document.numPages, blocks: work.length, textLayer: Boolean(fonts), cloudBlocks: cloud.translatedBlocks, fallback: cloud.fallback };
    } finally {
        await task.destroy();
    }
}

// END OF FILE

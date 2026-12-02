// Compares two PDFs in the browser: a word-level text diff over the whole
// document (so text that moved to another page is not reported as changed)
// and a pixel diff of each page pair rendered at the same size. The result is
// a report PDF: a summary with every text change, then each page pair side by
// side with the areas that look different outlined in red.
import { loadPdfJs, loadPdfLib } from '../pdf-processing.js';
import { buildLines, toViewportItems } from './text-geometry.js';
import { lineText } from './translate-layout.js';
import { diffTokens, groupChanges } from './text-diff.js';

const RENDER_WIDTH = 760; // px per page in the report
const CELL = 8; // px, size of the cells used to group changed pixels
const PIXEL_THRESHOLD = 90; // sum of |ΔR|+|ΔG|+|ΔB| above which a pixel counts as changed

async function openPdf(bytes) {
    const pdfjs = await loadPdfJs();
    const task = pdfjs.getDocument({ data: bytes.slice(0), isEvalSupported: false });
    try {
        return { task, document: await task.promise };
    } catch (error) {
        await task.destroy();
        throw error;
    }
}

async function documentWords(document) {
    const words = [];
    for (let index = 0; index < document.numPages; index += 1) {
        const page = await document.getPage(index + 1);
        const viewport = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        for (const line of buildLines(toViewportItems(content.items, viewport.transform))) {
            // Words in reading order (right-to-left lines are reversed back).
            const { words: visual, rtl } = lineText(line);
            for (const word of rtl ? [...visual].reverse() : visual) words.push({ text: word.text, page: index + 1 });
        }
        page.cleanup();
    }
    return words;
}

async function renderPage(document, pageNumber) {
    if (pageNumber > document.numPages) return null;
    const page = await document.getPage(pageNumber);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: RENDER_WIDTH / base.width });
    const canvas = window.document.createElement('canvas');
    canvas.width = RENDER_WIDTH;
    canvas.height = Math.ceil(viewport.height);
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: context, viewport }).promise;
    page.cleanup();
    return canvas;
}

/** Changed-cell rectangles (in px) between two canvases of the same width. */
export function pixelDiffBoxes(a, b) {
    const width = RENDER_WIDTH;
    const height = Math.max(a.height, b.height);
    const da = a.getContext('2d').getImageData(0, 0, width, a.height).data;
    const db = b.getContext('2d').getImageData(0, 0, width, b.height).data;
    const cols = Math.ceil(width / CELL);
    const rows = Math.ceil(height / CELL);
    const changed = new Uint8Array(cols * rows);
    let changedPixels = 0;
    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            const inA = y < a.height;
            const inB = y < b.height;
            let delta;
            if (inA && inB) {
                const i = (y * width + x) * 4;
                delta = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
            } else {
                delta = 765;
            }
            if (delta > PIXEL_THRESHOLD) {
                changed[Math.floor(y / CELL) * cols + Math.floor(x / CELL)] = 1;
                changedPixels += 1;
            }
        }
    }
    // Connected groups of changed cells (8-neighbourhood, with a 1-cell gap allowed).
    const seen = new Uint8Array(cols * rows);
    const boxes = [];
    for (let start = 0; start < changed.length; start += 1) {
        if (!changed[start] || seen[start]) continue;
        const stack = [start];
        seen[start] = 1;
        let minX = Infinity; let minY = Infinity; let maxX = -1; let maxY = -1;
        while (stack.length) {
            const cell = stack.pop();
            const cx = cell % cols;
            const cy = Math.floor(cell / cols);
            minX = Math.min(minX, cx); maxX = Math.max(maxX, cx);
            minY = Math.min(minY, cy); maxY = Math.max(maxY, cy);
            for (let dy = -2; dy <= 2; dy += 1) {
                for (let dx = -2; dx <= 2; dx += 1) {
                    const nx = cx + dx;
                    const ny = cy + dy;
                    if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
                    const next = ny * cols + nx;
                    if (changed[next] && !seen[next]) {
                        seen[next] = 1;
                        stack.push(next);
                    }
                }
            }
        }
        boxes.push({ x: minX * CELL, y: minY * CELL, w: (maxX - minX + 1) * CELL, h: (maxY - minY + 1) * CELL });
    }
    return { boxes, changedPixels, totalPixels: width * height };
}

function wrapText(context, text, maxWidth) {
    const lines = [];
    for (const paragraph of String(text).split('\n')) {
        let line = '';
        for (const word of paragraph.split(/\s+/)) {
            const candidate = line ? `${line} ${word}` : word;
            if (context.measureText(candidate).width > maxWidth && line) {
                lines.push(line);
                line = word;
            } else {
                line = candidate;
            }
        }
        lines.push(line);
    }
    return lines;
}

const A4 = { w: 842, h: 595 }; // landscape, points
const SCALE = 2;

function newReportCanvas() {
    const canvas = window.document.createElement('canvas');
    canvas.width = A4.w * SCALE;
    canvas.height = A4.h * SCALE;
    const context = canvas.getContext('2d');
    context.scale(SCALE, SCALE);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, A4.w, A4.h);
    return { canvas, context };
}

async function canvasToJpg(canvas) {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
    return new Uint8Array(await blob.arrayBuffer());
}

/**
 * Text pages of the report: a heading and one entry per change. Each entry is
 * written in the direction of its own text (Arabic right-to-left).
 */
async function textReportPages(heading, summaryLines, entries) {
    const pages = [];
    let current = null;
    let y = 0;
    const margin = 40;
    const start = () => {
        current = newReportCanvas();
        pages.push(current);
        y = margin;
    };
    start();
    const ctx = () => current.context;
    ctx().fillStyle = '#0f172a';
    ctx().font = 'bold 20px "Noto Sans", "Noto Sans Arabic", Arial, sans-serif';
    ctx().fillText(heading, margin, y + 18);
    y += 34;
    ctx().font = '12px "Noto Sans", "Noto Sans Arabic", Arial, sans-serif';
    for (const line of summaryLines) {
        ctx().fillStyle = '#334155';
        ctx().fillText(line, margin, y + 12);
        y += 18;
    }
    y += 8;
    for (const entry of entries) {
        ctx().font = '11px "Noto Sans", "Noto Sans Arabic", Arial, sans-serif';
        const blocks = [
            { color: '#64748b', text: entry.where },
            ...(entry.removed ? [{ color: '#b91c1c', text: `− ${entry.removed}` }] : []),
            ...(entry.added ? [{ color: '#15803d', text: `+ ${entry.added}` }] : []),
        ];
        const wrapped = blocks.map((block) => ({ ...block, lines: wrapText(ctx(), block.text, A4.w - margin * 2) }));
        const needed = wrapped.reduce((sum, block) => sum + block.lines.length * 15, 0) + 8;
        if (y + needed > A4.h - margin) {
            start();
            ctx().font = '11px "Noto Sans", "Noto Sans Arabic", Arial, sans-serif';
        }
        for (const block of wrapped) {
            ctx().fillStyle = block.color;
            for (const line of block.lines) {
                const rtl = /[\u0590-\u08FF]/.test(line);
                ctx().direction = rtl ? 'rtl' : 'ltr';
                ctx().textAlign = rtl ? 'right' : 'left';
                ctx().fillText(line, rtl ? A4.w - margin : margin, y + 11);
                y += 15;
            }
        }
        ctx().direction = 'ltr';
        ctx().textAlign = 'left';
        y += 8;
    }
    return pages;
}

function drawPagePair(title, left, right, boxes, labels) {
    const report = newReportCanvas();
    const { context } = report;
    const margin = 24;
    const gap = 16;
    const top = 44;
    context.fillStyle = '#0f172a';
    context.font = 'bold 14px "Noto Sans", "Noto Sans Arabic", Arial, sans-serif';
    context.fillText(title, margin, 26);
    const slotW = (A4.w - margin * 2 - gap) / 2;
    const slotH = A4.h - top - margin;
    const tallest = Math.max(left?.height ?? 0, right?.height ?? 0, 1);
    const scale = Math.min(slotW / RENDER_WIDTH, slotH / tallest);
    [[left, margin, labels[0]], [right, margin + slotW + gap, labels[1]]].forEach(([canvas, x, label]) => {
        context.fillStyle = '#475569';
        context.font = '11px "Noto Sans", "Noto Sans Arabic", Arial, sans-serif';
        context.fillText(label, x, top - 4);
        if (!canvas) {
            context.strokeStyle = '#cbd5e1';
            context.strokeRect(x, top, RENDER_WIDTH * scale, tallest * scale);
            return;
        }
        context.drawImage(canvas, x, top, canvas.width * scale, canvas.height * scale);
        context.strokeStyle = '#94a3b8';
        context.lineWidth = 0.5;
        context.strokeRect(x, top, canvas.width * scale, canvas.height * scale);
        context.strokeStyle = '#dc2626';
        context.fillStyle = 'rgba(220,38,38,0.12)';
        context.lineWidth = 1.2;
        for (const box of boxes) {
            context.fillRect(x + box.x * scale, top + box.y * scale, box.w * scale, box.h * scale);
            context.strokeRect(x + box.x * scale, top + box.y * scale, box.w * scale, box.h * scale);
        }
    });
    return report;
}

const SNIPPET = 30;
function snippet(words, [from, to]) {
    if (to <= from) return '';
    const list = words.slice(from, Math.min(to, from + SNIPPET)).map((w) => w.text).join(' ');
    return to - from > SNIPPET ? `${list} …` : list;
}

/**
 * @param {Uint8Array} bytesA original
 * @param {Uint8Array} bytesB changed
 * @param {{language: 'ar'|'en', nameA: string, nameB: string, onProgress?: Function}} options
 */
export async function comparePdfs(bytesA, bytesB, { language, nameA, nameB, onProgress } = {}) {
    const t = (ar, en) => (language === 'ar' ? ar : en);
    const a = await openPdf(bytesA);
    const b = await openPdf(bytesB);
    try {
        const wordsA = await documentWords(a.document);
        const wordsB = await documentWords(b.document);
        const changes = groupChanges(diffTokens(wordsA.map((w) => w.text), wordsB.map((w) => w.text)));
        const entries = changes.map((change) => {
            const pageA = wordsA[change.removed[0]]?.page ?? wordsA[change.removed[0] - 1]?.page ?? 1;
            const pageB = wordsB[change.added[0]]?.page ?? wordsB[change.added[0] - 1]?.page ?? 1;
            return {
                where: t(`صفحة ${pageA} في الملف الأول ← صفحة ${pageB} في الملف الثاني`, `Page ${pageA} of the first file → page ${pageB} of the second file`),
                removed: snippet(wordsA, change.removed),
                added: snippet(wordsB, change.added),
                pageA,
                pageB,
            };
        });

        const pairCount = Math.max(a.document.numPages, b.document.numPages);
        const pairs = [];
        for (let page = 1; page <= pairCount; page += 1) {
            const left = await renderPage(a.document, page);
            const right = await renderPage(b.document, page);
            let boxes = [];
            let ratio = 1;
            if (left && right) {
                const diff = pixelDiffBoxes(left, right);
                boxes = diff.boxes;
                ratio = diff.changedPixels / diff.totalPixels;
            }
            pairs.push({ page, left, right, boxes, ratio, onlyIn: left && right ? null : (left ? 'A' : 'B') });
            onProgress?.(page, pairCount);
        }

        const changedPages = pairs.filter((pair) => pair.boxes.length || pair.onlyIn);
        const summary = [
            `${t('الملف الأول', 'First file')}: ${nameA} — ${a.document.numPages} ${t('صفحة', 'pages')}, ${wordsA.length} ${t('كلمة', 'words')}`,
            `${t('الملف الثاني', 'Second file')}: ${nameB} — ${b.document.numPages} ${t('صفحة', 'pages')}, ${wordsB.length} ${t('كلمة', 'words')}`,
            t(`اختلافات النص: ${changes.length}. الصفحات المختلفة بصريًا: ${changedPages.length ? changedPages.map((p) => p.page).join(', ') : 'لا يوجد'}.`,
                `Text changes: ${changes.length}. Pages that look different: ${changedPages.length ? changedPages.map((p) => p.page).join(', ') : 'none'}.`),
        ];
        if (!wordsA.length && !wordsB.length) {
            summary.push(t('لا يحتوي الملفان على طبقة نص (قد يكونان ممسوحين ضوئيًا)، لذا المقارنة بصرية فقط.', 'Neither file has a text layer (they may be scanned), so the comparison is visual only.'));
        }

        const { PDFDocument } = await loadPdfLib();
        const report = await PDFDocument.create();
        const addCanvas = async (canvas) => {
            const image = await report.embedJpg(await canvasToJpg(canvas));
            const page = report.addPage([A4.w, A4.h]);
            page.drawImage(image, { x: 0, y: 0, width: A4.w, height: A4.h });
            canvas.width = 0;
            canvas.height = 0;
        };
        const textEntries = entries.length ? entries : [{ where: t('لا توجد اختلافات في النص.', 'No differences in the text.'), removed: '', added: '' }];
        for (const page of await textReportPages(t('تقرير مقارنة ملفي PDF', 'PDF comparison report'), summary, textEntries)) await addCanvas(page.canvas);
        for (const pair of pairs) {
            const title = pair.onlyIn
                ? t(`الصفحة ${pair.page}: موجودة في ${pair.onlyIn === 'A' ? 'الملف الأول' : 'الملف الثاني'} فقط`, `Page ${pair.page}: only in the ${pair.onlyIn === 'A' ? 'first' : 'second'} file`)
                : (pair.boxes.length
                    ? t(`الصفحة ${pair.page}: ${pair.boxes.length} منطقة مختلفة`, `Page ${pair.page}: ${pair.boxes.length} area(s) differ`)
                    : t(`الصفحة ${pair.page}: لا يوجد اختلاف ظاهر`, `Page ${pair.page}: no visible difference`));
            const drawn = drawPagePair(title, pair.left, pair.right, pair.boxes, [t('الملف الأول', 'First file'), t('الملف الثاني', 'Second file')]);
            await addCanvas(drawn.canvas);
            for (const canvas of [pair.left, pair.right]) if (canvas) { canvas.width = 0; canvas.height = 0; }
        }
        report.setTitle(t('تقرير مقارنة PDF', 'PDF comparison report'));
        report.setCreator('adawaty.tools');
        return {
            bytes: await report.save(),
            textChanges: changes.length,
            entries,
            changedPages: changedPages.map((pair) => pair.page),
            pagesA: a.document.numPages,
            pagesB: b.document.numPages,
            hasText: wordsA.length + wordsB.length > 0,
        };
    } finally {
        await a.task.destroy();
        await b.task.destroy();
    }
}

// END OF FILE

// True redaction in the browser. Every page that has something to remove is
// re-drawn from scratch: it is rendered to an image, the areas are painted
// solid black on that image, and the image replaces the original page. The
// original text, fonts, images, annotations and form fields of that page are
// not copied into the new file, so nothing under the black boxes survives.
// Pages without redactions are copied unchanged (their text stays real text).
// Document-level extras (metadata, bookmarks, attachments, scripts) are not
// copied either, because they can repeat redacted text.
import { loadPdfJs, loadPdfLib } from '../pdf-processing.js';
import { boxesOverlap, buildLines, findTextBoxes, lineWords, padBox, toViewportItems } from './text-geometry.js';
import { drawHiddenWords, loadHiddenTextFonts } from './hidden-text.js';

const RENDER_SCALE = 2; // 144 dpi
const MAX_SIDE = 3400;

/** A number can match both a typed term and the phone pattern: keep one box. */
function dedupeBoxes(boxes) {
    const inside = (a, b) => a.x0 >= b.x0 - 0.5 && a.x1 <= b.x1 + 0.5 && a.y0 >= b.y0 - 0.5 && a.y1 <= b.y1 + 0.5;
    return boxes.filter((box, index) => !boxes.some((other, j) => j !== index && inside(box, other) && (!inside(other, box) || j < index)));
}

function annotationText(annotation) {
    return [annotation.contentsObj?.str, annotation.contents, annotation.fieldValue, annotation.titleObj?.str,
        annotation.alternativeText, annotation.textContent?.join?.(' ')]
        .filter((value) => typeof value === 'string' || Array.isArray(value)).flat().join(' ');
}

function textMatches(text, terms, patterns) {
    const normalized = String(text).normalize('NFKC').toLowerCase();
    if (!normalized.trim()) return false;
    if (terms.some((term) => normalized.includes(term.normalize('NFKC').toLowerCase()))) return true;
    return patterns.some((entry) => [...normalized.matchAll(new RegExp(entry.pattern.source, 'g'))].some((m) => entry.accept(m[0])));
}

/**
 * Plans the redaction without changing anything: returns, per page, the boxes
 * (viewport points, origin top-left) that will be blacked out.
 */
export async function planRedaction(bytes, { terms = [], patterns = [], areas = [] } = {}) {
    const pdfjs = await loadPdfJs();
    const task = pdfjs.getDocument({ data: bytes.slice(0), isEvalSupported: false });
    const document = await task.promise;
    const pages = [];
    try {
        for (let index = 0; index < document.numPages; index += 1) {
            const page = await document.getPage(index + 1);
            const viewport = page.getViewport({ scale: 1 });
            const content = await page.getTextContent();
            const items = toViewportItems(content.items, viewport.transform);
            const lines = buildLines(items);
            const textBoxes = dedupeBoxes(findTextBoxes(lines, terms, patterns).map((box) => padBox(box)));
            const areaBoxes = areas.filter((area) => area.page === index).map((area) => ({
                x0: area.x * viewport.width,
                y0: area.y * viewport.height,
                x1: (area.x + area.w) * viewport.width,
                y1: (area.y + area.h) * viewport.height,
                label: 'area',
            }));
            const annotations = await page.getAnnotations();
            const annotationHit = (terms.length || patterns.length)
                && annotations.some((annotation) => textMatches(annotationText(annotation), terms, patterns));
            pages.push({
                index,
                width: viewport.width,
                height: viewport.height,
                boxes: [...textBoxes, ...areaBoxes],
                textMatches: textBoxes.length,
                annotationHit: Boolean(annotationHit),
                hasAnnotations: annotations.length > 0,
                lines,
            });
            page.cleanup();
        }
    } finally {
        await task.destroy();
    }
    return pages;
}

async function renderRedactedPage(document, plan) {
    const page = await document.getPage(plan.index + 1);
    const scale = Math.min(RENDER_SCALE, MAX_SIDE / Math.max(plan.width, plan.height));
    const viewport = page.getViewport({ scale });
    const canvas = window.document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const context = canvas.getContext('2d', { alpha: false });
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    const pdfjs = await loadPdfJs();
    // Annotations (comments, form fields, stamps) are left out of the image:
    // they are separate objects that the text search cannot position reliably.
    await page.render({ canvasContext: context, viewport, annotationMode: pdfjs.AnnotationMode.DISABLE }).promise;
    context.fillStyle = '#000000';
    for (const box of plan.boxes) {
        const x = Math.floor(box.x0 * scale) - 1;
        const y = Math.floor(box.y0 * scale) - 1;
        context.fillRect(x, y, Math.ceil((box.x1 - box.x0) * scale) + 2, Math.ceil((box.y1 - box.y0) * scale) + 2);
    }
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    canvas.width = 0;
    canvas.height = 0;
    page.cleanup();
    return new Uint8Array(await blob.arrayBuffer());
}

/**
 * @returns {Promise<{bytes: Uint8Array, redactedPages: number[], boxes: number, textMatches: number, pageCount: number, textLayer: boolean}>}
 */
export async function redactPdf(bytes, { terms = [], patterns = [], areas = [], keepSearchable = true, onProgress } = {}) {
    const plans = await planRedaction(bytes, { terms, patterns, areas });
    const affected = plans.filter((plan) => plan.boxes.length || plan.annotationHit);
    if (!affected.length) return { bytes: null, redactedPages: [], boxes: 0, textMatches: 0, pageCount: plans.length, textLayer: false };

    const { PDFDocument } = await loadPdfLib();
    const source = await PDFDocument.load(bytes, { updateMetadata: false });
    const output = await PDFDocument.create();
    const fonts = keepSearchable ? await loadHiddenTextFonts(output) : null;
    const pdfjs = await loadPdfJs();
    const task = pdfjs.getDocument({ data: bytes.slice(0), isEvalSupported: false });
    const rendered = await task.promise;
    try {
        let done = 0;
        for (const plan of plans) {
            if (!plan.boxes.length && !plan.annotationHit) {
                const [copy] = await output.copyPages(source, [plan.index]);
                output.addPage(copy);
                continue;
            }
            const jpg = await output.embedJpg(await renderRedactedPage(rendered, plan));
            const page = output.addPage([plan.width, plan.height]);
            page.drawImage(jpg, { x: 0, y: 0, width: plan.width, height: plan.height });
            if (fonts) {
                const words = plan.lines.flatMap((line) => lineWords(line))
                    .filter((word) => !plan.boxes.some((box) => boxesOverlap(word, box, 0.5)));
                drawHiddenWords(page, fonts, words, plan.height);
            }
            done += 1;
            onProgress?.(done, affected.length);
        }
    } finally {
        await task.destroy();
    }
    output.setProducer('Adawaty PDF redaction');
    output.setCreator('adawaty.tools');
    const out = await output.save();
    return {
        bytes: out,
        redactedPages: affected.map((plan) => plan.index + 1),
        boxes: affected.reduce((sum, plan) => sum + plan.boxes.length, 0),
        textMatches: plans.reduce((sum, plan) => sum + plan.textMatches, 0),
        pageCount: plans.length,
        textLayer: Boolean(fonts),
    };
}

// END OF FILE

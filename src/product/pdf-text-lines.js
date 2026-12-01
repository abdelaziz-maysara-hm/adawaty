// Turns pdf.js text items into readable lines of text.
//
// Some PDFs (for example ones printed from Chrome or Word) store Arabic text one
// glyph at a time, in visual (left-to-right) order and as "presentation form"
// letters (U+FE70–U+FEFF). Joining pdf.js items with spaces then gives reversed,
// spaced-out letters such as ". ﺔ ﺑ ﺮ ﺠ ﺘ ﻠ ﻟ" instead of "للتجربة.". This module
// groups items into lines by position, joins them by their real gaps, puts
// right-to-left lines back into reading order and maps presentation forms to
// normal Arabic letters so the text can be searched, copied and edited.

const RTL_CHARS = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/g;
const LTR_CHARS = /[A-Za-z\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF]/g;
const PRESENTATION_FORMS = /[\uFB50-\uFDFF\uFE70-\uFEFF]+/g;
const LTR_RUN = /[A-Za-z0-9\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u0660-\u0669\u06F0-\u06F9](?:[A-Za-z0-9\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u0660-\u0669\u06F0-\u06F9 .,:;%/\\@#&+_'-]*[A-Za-z0-9\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF\u0660-\u0669\u06F0-\u06F9%])?/g;
const MIRROR = { '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '«': '»', '»': '«' };

function reverse(text) {
    return Array.from(text).reverse().join('');
}

export function normalizeArabicForms(text) {
    return String(text).replace(PRESENTATION_FORMS, (run) => run.normalize('NFKC'));
}

function isRtlLine(text) {
    const rtl = (text.match(RTL_CHARS) || []).length;
    const ltr = (text.match(LTR_CHARS) || []).length;
    return rtl > 0 && rtl >= ltr;
}

/** Visual (left-to-right on the page) string → logical reading order for an RTL line. */
export function visualToLogicalRtl(visual) {
    const flipped = Array.from(reverse(visual), (ch) => MIRROR[ch] ?? ch).join('');
    // Latin words and numbers inside Arabic text keep their own left-to-right order.
    return flipped.replace(LTR_RUN, (run) => Array.from(reverse(run), (ch) => MIRROR[ch] ?? ch).join(''));
}

/**
 * @param {Array<{str?: string, dir?: string, transform: number[], width?: number, hasEOL?: boolean}>} items
 * @returns {Array<{y: number, x: number, fontSize: number, text: string}>} lines, top to bottom
 */
export function pdfItemsToLines(items) {
    const lines = [];
    let current = null;
    for (const item of items) {
        if (!item || typeof item.str !== 'string') continue;
        if (item.str === '') {
            if (item.hasEOL) current = null;
            continue;
        }
        const fontSize = Math.hypot(item.transform[2], item.transform[3]) || 1;
        const y = item.transform[5];
        const x = item.transform[4];
        if (!current || Math.abs(current.y - y) >= Math.max(current.fontSize, fontSize) * 0.4) {
            current = lines.find((line) => Math.abs(line.y - y) < Math.max(line.fontSize, fontSize) * 0.4 && !line.closed) || null;
            if (!current) {
                current = { y, fontSize, items: [] };
                lines.push(current);
            }
        }
        current.items.push({ x, width: Number(item.width) || 0, fontSize, str: item.str, rtl: item.dir === 'rtl' });
        current.fontSize = Math.max(current.fontSize, fontSize);
        if (item.hasEOL) {
            current.closed = true;
            current = null;
        }
    }

    return lines.map((line) => {
        const sorted = [...line.items].sort((a, b) => a.x - b.x);
        let visual = '';
        let end = null;
        for (const part of sorted) {
            // pdf.js gives right-to-left items in reading order; flip them to page order.
            const piece = part.rtl ? reverse(part.str) : part.str;
            if (end !== null && part.x - end > part.fontSize * 0.15 && !/\s$/.test(visual) && !/^\s/.test(piece)) {
                visual += ' ';
            }
            visual += piece;
            end = Math.max(end ?? -Infinity, part.x + part.width);
        }
        const tidy = visual.replace(/\s+/g, ' ').trim();
        const text = normalizeArabicForms(isRtlLine(tidy) ? visualToLogicalRtl(tidy) : tidy);
        return { y: line.y, x: sorted[0]?.x ?? 0, fontSize: line.fontSize, text };
    }).filter((line) => line.text);
}

const HAS_RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const NEUTRAL_ONLY = /^[\s.,:;!?،؛؟()[\]{}«»"'\-–—]*$/;

/**
 * Keeps pdf.js items as items (for table tools that need positions) but joins
 * Arabic glyph-per-item runs on one line into single items with readable text.
 * @param {Array} items pdf.js text items
 * @returns {Array} items
 */
export function mergeRtlGlyphItems(items) {
    const textItems = items.filter((item) => item && typeof item.str === 'string' && item.str !== '');
    if (!textItems.some((item) => HAS_RTL.test(item.str))) return items;
    const lines = [];
    for (const item of textItems) {
        const fontSize = Math.hypot(item.transform[2], item.transform[3]) || 1;
        const y = item.transform[5];
        let line = lines.find((candidate) => Math.abs(candidate.y - y) < Math.max(candidate.fontSize, fontSize) * 0.4);
        if (!line) {
            line = { y, fontSize, items: [] };
            lines.push(line);
        }
        line.items.push(item);
    }
    const out = [];
    for (const line of lines) {
        const sorted = [...line.items].sort((a, b) => a.transform[4] - b.transform[4]);
        let run = [];
        const flush = () => {
            const core = run.filter((item) => HAS_RTL.test(item.str));
            if (core.length < 2) {
                out.push(...run);
            } else {
                const [merged] = pdfItemsToLines(run.map((item) => ({ ...item, hasEOL: false })));
                const first = run[0];
                const last = run[run.length - 1];
                const width = last.transform[4] + (Number(last.width) || 0) - first.transform[4];
                out.push({ ...first, str: merged ? merged.text : run.map((item) => item.str).join(''), dir: 'rtl', width, hasEOL: run.some((item) => item.hasEOL) });
            }
            run = [];
        };
        for (const item of sorted) {
            const fontSize = Math.hypot(item.transform[2], item.transform[3]) || 1;
            const previous = run[run.length - 1];
            const gap = previous ? item.transform[4] - (previous.transform[4] + (Number(previous.width) || 0)) : 0;
            const joinable = HAS_RTL.test(item.str) || NEUTRAL_ONLY.test(item.str);
            const runHasRtl = run.some((entry) => HAS_RTL.test(entry.str));
            if (previous && joinable && gap <= fontSize * 0.6 && (runHasRtl || HAS_RTL.test(item.str) || NEUTRAL_ONLY.test(previous.str))) {
                run.push(item);
            } else {
                flush();
                if (joinable) run.push(item);
                else out.push(item);
            }
        }
        flush();
    }
    return out;
}

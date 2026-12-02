// Pure helpers that turn pdf.js text items into per-character boxes on the
// page, so text can be found by position (redaction) or laid out again
// (translation, comparison). No DOM or pdf.js dependency: items are the
// objects returned by page.getTextContent(), already converted by the caller
// to viewport coordinates with toViewportItems().

const RTL_CHAR = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;

/**
 * Converts pdf.js text items (PDF user space) into axis-aligned boxes in
 * viewport space (origin top-left, y down) using the viewport's own matrix,
 * which already includes page rotation, crop box offset and scale.
 * @param {Array} items textContent.items
 * @param {number[]} m viewport.transform [a, b, c, d, e, f]
 */
export function toViewportItems(items, m) {
    const apply = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
    const out = [];
    for (const item of items) {
        if (!item || typeof item.str !== 'string' || item.str === '') continue;
        const [a, b, c, d, e, f] = item.transform;
        const fontSize = Math.hypot(c, d) || Math.hypot(a, b) || 1;
        const advance = Math.hypot(a, b) || 1;
        // Unit direction of the text run and the "up" direction.
        const ux = a / advance;
        const uy = b / advance;
        const vx = c / (Math.hypot(c, d) || 1);
        const vy = d / (Math.hypot(c, d) || 1);
        const width = Number(item.width) || 0;
        const descent = fontSize * 0.25;
        const ascent = fontSize * 0.95;
        const corner = (along, up) => apply(e + ux * along + vx * up, f + uy * along + vy * up);
        const points = [corner(0, -descent), corner(width, -descent), corner(width, ascent), corner(0, ascent)];
        const xs = points.map((p) => p[0]);
        const ys = points.map((p) => p[1]);
        // Horizontal text keeps its reading axis; anything else is treated as one block.
        const start = points[0];
        const end = points[1];
        out.push({
            str: item.str,
            rtl: item.dir === 'rtl',
            horizontal: Math.abs(end[1] - start[1]) < 0.5 && end[0] >= start[0],
            x0: Math.min(...xs),
            x1: Math.max(...xs),
            y0: Math.min(...ys),
            y1: Math.max(...ys),
            size: Math.max(1, Math.max(...ys) - Math.min(...ys)),
            hasEOL: Boolean(item.hasEOL),
        });
    }
    return out;
}

/**
 * Groups viewport items into visual lines and splits them into characters
 * with their own boxes, in left-to-right page order. Characters of one item
 * share its width in proportion to their count.
 * @returns {Array<{y0:number, y1:number, chars:Array<{ch:string,x0:number,x1:number,y0:number,y1:number}>}>}
 */
export function buildLines(items) {
    const lines = [];
    for (const item of items) {
        const mid = (item.y0 + item.y1) / 2;
        let line = lines.find((l) => item.horizontal && l.horizontal && Math.abs((l.y0 + l.y1) / 2 - mid) < Math.max(l.size, item.size) * 0.35);
        if (!line) {
            line = { y0: item.y0, y1: item.y1, size: item.size, horizontal: item.horizontal, items: [] };
            lines.push(line);
        }
        line.items.push(item);
        line.y0 = Math.min(line.y0, item.y0);
        line.y1 = Math.max(line.y1, item.y1);
        line.size = Math.max(line.size, item.size);
    }
    lines.sort((a, b) => a.y0 - b.y0);
    return lines.map((line) => {
        const chars = [];
        const sorted = [...line.items].sort((a, b) => a.x0 - b.x0);
        let previousEnd = null;
        for (const item of sorted) {
            const glyphs = Array.from(item.str);
            const step = (item.x1 - item.x0) / Math.max(1, glyphs.length);
            if (previousEnd !== null && item.x0 - previousEnd > item.size * 0.12
                && chars.length && chars[chars.length - 1].ch !== ' ' && glyphs[0] !== ' ') {
                chars.push({ ch: ' ', x0: previousEnd, x1: item.x0, y0: item.y0, y1: item.y1, space: true });
            }
            // pdf.js gives right-to-left runs in reading order: place them right to left.
            const ordered = item.rtl ? [...glyphs].reverse() : glyphs;
            ordered.forEach((ch, index) => {
                chars.push({ ch, x0: item.x0 + step * index, x1: item.x0 + step * (index + 1), y0: item.y0, y1: item.y1 });
            });
            previousEnd = Math.max(previousEnd ?? -Infinity, item.x1);
        }
        return { y0: line.y0, y1: line.y1, size: line.size, chars };
    });
}

/** Lower-cased NFKC form used for matching, with a map back to character indexes. */
function searchable(chars) {
    let text = '';
    const owner = [];
    chars.forEach((c, index) => {
        const normalized = c.ch.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
        for (const ch of normalized) {
            text += ch;
            owner.push(index);
        }
    });
    return { text, owner };
}

function normalizeQuery(query) {
    return String(query).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
}

function unionBox(chars, from, to) {
    const slice = chars.slice(from, to + 1).filter((c) => !c.space || (from === to));
    const list = slice.length ? slice : chars.slice(from, to + 1);
    return {
        x0: Math.min(...list.map((c) => c.x0)),
        x1: Math.max(...list.map((c) => c.x1)),
        y0: Math.min(...list.map((c) => c.y0)),
        y1: Math.max(...list.map((c) => c.y1)),
    };
}

/**
 * Finds every occurrence of the given terms (case-insensitive) and regular
 * expressions in the lines and returns one box per occurrence. Arabic text
 * stored in visual order is matched by also searching for the reversed term.
 * @param {ReturnType<typeof buildLines>} lines
 * @param {string[]} terms
 * @param {RegExp[]} patterns global regular expressions
 */
export function findTextBoxes(lines, terms, patterns = []) {
    const boxes = [];
    const queries = [];
    for (const term of terms) {
        const q = normalizeQuery(term);
        if (!q) continue;
        queries.push(q);
        if (RTL_CHAR.test(q)) queries.push(Array.from(q).reverse().join(''));
    }
    for (const line of lines) {
        const { text, owner } = searchable(line.chars);
        const add = (start, length, label) => {
            if (length <= 0) return;
            const from = owner[start];
            const to = owner[start + length - 1];
            boxes.push({ ...unionBox(line.chars, from, to), label });
        };
        for (const q of queries) {
            let index = text.indexOf(q);
            while (index !== -1) {
                add(index, q.length, q);
                index = text.indexOf(q, index + Math.max(1, q.length));
            }
        }
        for (const entry of patterns) {
            const pattern = entry instanceof RegExp ? entry : entry.pattern;
            const accept = entry instanceof RegExp ? () => true : entry.accept;
            const re = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`);
            for (const match of text.matchAll(re)) {
                if (accept(match[0])) add(match.index, match[0].length, match[0]);
            }
        }
    }
    return boxes;
}

/** Words (split on spaces) with their boxes and their text in reading order. */
export function lineWords(line) {
    const words = [];
    let current = [];
    const flush = () => {
        if (!current.length) return;
        const visual = current.map((c) => c.ch).join('');
        const rtl = RTL_CHAR.test(visual);
        const text = (rtl ? Array.from(visual).reverse().join('') : visual).normalize('NFKC');
        words.push({
            text,
            rtl,
            x0: Math.min(...current.map((c) => c.x0)),
            x1: Math.max(...current.map((c) => c.x1)),
            y0: Math.min(...current.map((c) => c.y0)),
            y1: Math.max(...current.map((c) => c.y1)),
        });
        current = [];
    };
    for (const c of line.chars) {
        if (/\s/.test(c.ch)) flush();
        else current.push(c);
    }
    flush();
    return words;
}

export function boxesOverlap(a, b, pad = 0) {
    return a.x0 < b.x1 + pad && a.x1 > b.x0 - pad && a.y0 < b.y1 + pad && a.y1 > b.y0 - pad;
}

/** Expands a box by a fraction of its height (text boxes are estimates). */
export function padBox(box, fraction = 0.15) {
    const pad = (box.y1 - box.y0) * fraction;
    return { ...box, x0: box.x0 - pad, x1: box.x1 + pad, y0: box.y0 - pad * 0.5, y1: box.y1 + pad * 0.5 };
}

export const SENSITIVE_PATTERNS = Object.freeze({
    email: Object.freeze({ pattern: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g, accept: () => true }),
    // Phone numbers: 8 to 15 digits, optionally with + ( ) - . and spaces; ISO dates are skipped.
    phone: Object.freeze({
        pattern: /(?<![\w])\+?\(?\d[\d ().-]{6,}\d(?![\w])/g,
        accept: (text) => {
            const digits = text.replace(/\D/g, '').length;
            return digits >= 8 && digits <= 15 && !/^\d{4}[-./]\d{1,2}[-./]\d{1,2}$/.test(text.trim());
        },
    }),
});

// END OF FILE

// Pure layout helpers for the PDF translator: lines → text blocks, sentence
// splitting and greedy word wrapping. No DOM; measure() is passed in.
import { lineWords } from './text-geometry.js';

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
const LATIN = /[A-Za-z\u00C0-\u024F]/g;

export function scriptCounts(text) {
    return { arabic: (String(text).match(ARABIC) || []).length, latin: (String(text).match(LATIN) || []).length };
}

/** Reading-order text of a line built by buildLines(). */
export function lineText(line) {
    const words = lineWords(line);
    const { arabic, latin } = scriptCounts(words.map((w) => w.text).join(' '));
    const ordered = arabic > latin ? [...words].reverse() : words;
    return { text: ordered.map((w) => w.text).join(' '), words, rtl: arabic > latin };
}

/**
 * Merges consecutive lines into paragraphs/blocks: similar size, small vertical
 * gap and overlapping horizontal extent.
 */
export function linesToBlocks(lines) {
    const blocks = [];
    for (const line of lines) {
        const info = lineText(line);
        if (!info.text.trim()) continue;
        const x0 = Math.min(...info.words.map((w) => w.x0));
        const x1 = Math.max(...info.words.map((w) => w.x1));
        const size = line.y1 - line.y0;
        const last = blocks[blocks.length - 1];
        const gap = last ? line.y0 - last.y1 : Infinity;
        const overlap = last ? Math.min(last.x1, x1) - Math.max(last.x0, x0) : 0;
        const similar = last && Math.abs(last.lineSize - size) <= Math.max(last.lineSize, size) * 0.25;
        if (last && similar && gap >= -size * 0.3 && gap < size * 0.5 && overlap > 0) {
            last.lines.push(info);
            last.x0 = Math.min(last.x0, x0);
            last.x1 = Math.max(last.x1, x1);
            last.y1 = Math.max(last.y1, line.y1);
        } else {
            blocks.push({ x0, x1, y0: line.y0, y1: line.y1, lineSize: size, lines: [info] });
        }
    }
    return blocks.map((block) => {
        let text = '';
        for (const line of block.lines) {
            if (!text) text = line.text;
            else if (/[A-Za-z]-$/.test(text)) text = text.slice(0, -1) + line.text; // re-join hyphenated words
            else text = `${text} ${line.text}`;
        }
        const { arabic, latin } = scriptCounts(text);
        return { ...block, text: text.replace(/\s+/g, ' ').trim(), rtl: arabic > latin };
    });
}

/** Splits text into sentences of at most maxLength characters. */
export function splitSentences(text, maxLength = 400) {
    const parts = String(text).match(/[^.!?؟。]+[.!?؟。]+["'”’)]*\s*|[^.!?؟。]+$/g) ?? [String(text)];
    const out = [];
    for (const part of parts.map((p) => p.trim()).filter(Boolean)) {
        if (part.length <= maxLength) {
            out.push(part);
            continue;
        }
        let rest = part;
        while (rest.length > maxLength) {
            let cut = rest.lastIndexOf(' ', maxLength);
            if (cut < maxLength * 0.5) cut = maxLength;
            out.push(rest.slice(0, cut).trim());
            rest = rest.slice(cut).trim();
        }
        if (rest) out.push(rest);
    }
    return out;
}

/** Greedy word wrap. Returns lines as arrays of words, or null if a single word is wider than the box. */
export function wrapWords(words, maxWidth, measure) {
    const lines = [];
    let current = [];
    let width = 0;
    const space = measure(' ');
    for (const word of words) {
        const w = measure(word);
        const next = current.length ? width + space + w : w;
        if (next > maxWidth && current.length) {
            lines.push(current);
            current = [word];
            width = w;
        } else {
            current.push(word);
            width = next;
        }
    }
    if (current.length) lines.push(current);
    return lines;
}

// END OF FILE

// Parses manual redaction areas typed (or drawn) by the user.
// One area per line:  <pages>: <x> <y> <width> <height>
// pages: a number, a range (2-4), a list (1,3) or "all"; x/y/width/height are
// percentages of the page as it is displayed (0-100, from the top-left corner).
// Example: "all: 0 0 100 8" covers the top 8% of every page.

const DIGITS = (value) => String(value)
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[\u060C\uFF0C]/g, ',')
    .replace(/[\u066B]/g, '.');

function pagesFrom(spec, pageCount) {
    const value = spec.trim().toLowerCase();
    if (value === 'all' || value === 'الكل' || value === '*') return Array.from({ length: pageCount }, (_, i) => i);
    const pages = new Set();
    for (const token of value.split(',')) {
        const match = token.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
        if (!match) return null;
        const start = Number(match[1]);
        const end = Number(match[2] ?? match[1]);
        if (start < 1 || end < start || end > pageCount) return null;
        for (let page = start; page <= end; page += 1) pages.add(page - 1);
    }
    return [...pages];
}

/**
 * @returns {{areas: Array<{page:number,x:number,y:number,w:number,h:number}>, errors: number[]}}
 *          areas in fractions (0-1); errors = 1-based line numbers that could not be read.
 */
export function parseAreas(text, pageCount) {
    const areas = [];
    const errors = [];
    DIGITS(text ?? '').split(/\r?\n/).forEach((raw, index) => {
        const line = raw.replace(/#.*/, '').trim();
        if (!line) return;
        const match = line.match(/^([^:]+):\s*([\d.]+)[\s,;]+([\d.]+)[\s,;]+([\d.]+)[\s,;]+([\d.]+)\s*%?$/);
        const pages = match ? pagesFrom(match[1], pageCount) : null;
        const numbers = match ? match.slice(2).map(Number) : [];
        if (!pages || numbers.some((n) => !Number.isFinite(n))) {
            errors.push(index + 1);
            return;
        }
        let [x, y, w, h] = numbers;
        x = Math.max(0, Math.min(100, x));
        y = Math.max(0, Math.min(100, y));
        w = Math.max(0, Math.min(100 - x, w));
        h = Math.max(0, Math.min(100 - y, h));
        if (w <= 0 || h <= 0) {
            errors.push(index + 1);
            return;
        }
        for (const page of pages) areas.push({ page, x: x / 100, y: y / 100, w: w / 100, h: h / 100 });
    });
    return { areas, errors };
}

export function formatArea(page, x, y, w, h) {
    const r = (n) => Math.round(n * 10) / 10;
    return `${page}: ${r(x)} ${r(y)} ${r(w)} ${r(h)}`;
}

/** Splits the search box into terms: one per line, or separated by commas. */
export function parseTerms(text) {
    return [...new Set(String(text ?? '')
        .split(/\r?\n|[,\u060C]/)
        .map((term) => term.trim())
        .filter((term) => term.length > 0))];
}

// END OF FILE

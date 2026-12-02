// Invisible text layer for pages that are saved as images, so the words on
// them can still be searched and copied. Same approach as the Word to PDF
// engine: Noto Sans / Noto Sans Arabic embedded as subsets, one glyph per
// character (no shaping, the layer is never seen), right-to-left words drawn
// in visual order because PDF readers rebuild reading order from positions.
const FONTKIT_URL = 'https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/+esm';
const FONT_LATIN_URL = 'https://cdn.jsdelivr.net/fontsource/fonts/noto-sans@5.1.1/latin-400-normal.ttf';
const FONT_ARABIC_URL = 'https://cdn.jsdelivr.net/fontsource/fonts/noto-sans-arabic@5.1.1/arabic-400-normal.ttf';

export const ARABIC_RE = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;

export function visualOrder(word) {
    const graphemes = typeof Intl !== 'undefined' && Intl.Segmenter
        ? [...new Intl.Segmenter('ar', { granularity: 'grapheme' }).segment(word)].map((x) => x.segment)
        : Array.from(word);
    const parts = [];
    for (const g of graphemes) {
        const ltr = /[0-9A-Za-z]/.test(g);
        const last = parts[parts.length - 1];
        if (last && last.ltr === ltr && ltr) last.s += g; else parts.push({ s: g, ltr });
    }
    return parts.reverse().map((p) => p.s).join('');
}

/** Embeds the two fonts into a pdf-lib document; returns null when they cannot be loaded. */
export async function loadHiddenTextFonts(pdf) {
    try {
        const fontkit = (await import(FONTKIT_URL)).default;
        pdf.registerFontkit(fontkit);
        const [latin, arabic] = await Promise.all([FONT_LATIN_URL, FONT_ARABIC_URL].map(async (url) => {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`font HTTP ${response.status}`);
            const font = await pdf.embedFont(await response.arrayBuffer(), { subset: true });
            const fk = font.embedder?.font;
            if (fk && typeof fk.glyphForCodePoint === 'function') {
                fk.layout = (text) => {
                    const glyphs = Array.from(text, (ch) => fk.glyphForCodePoint(ch.codePointAt(0)));
                    return { glyphs, positions: glyphs.map((g) => ({ xAdvance: g.advanceWidth, yAdvance: 0, xOffset: 0, yOffset: 0 })) };
                };
            }
            return font;
        }));
        return { latin, arabic };
    } catch {
        return null;
    }
}

/**
 * Draws words invisibly. Word boxes are in points with origin top-left
 * (the same space as the page image); pageHeight converts to PDF space.
 */
export function drawHiddenWords(page, fonts, words, pageHeight) {
    if (!fonts) return 0;
    let drawn = 0;
    for (const word of words) {
        const rtl = ARABIC_RE.test(word.text);
        const font = rtl ? fonts.arabic : fonts.latin;
        const text = rtl ? visualOrder(word.text) : word.text;
        try {
            const unit = font.widthOfTextAtSize(text, 1);
            if (!unit) continue;
            const height = word.y1 - word.y0;
            const size = Math.max(1, Math.min((word.x1 - word.x0) / unit, height * 1.2));
            page.drawText(text, { x: word.x0, y: pageHeight - (word.y0 + height * 0.8), size, font, opacity: 0 });
            drawn += 1;
        } catch {
            // A character missing from both fonts: leave this word out of the layer.
        }
    }
    return drawn;
}

// END OF FILE

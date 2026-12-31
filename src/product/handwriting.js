// Load the bundled OFL font only when generating a handwriting image.
let fontReady;
export async function handwritingFont() {
    if (typeof FontFace !== 'undefined' && document.fonts) {
        fontReady ??= new FontFace('AdawatyRuqaa',
            'url("' + new URL('../fonts/aref-ruqaa/ArefRuqaa-Regular.ttf', import.meta.url).href + '")'
        ).load().then(face => document.fonts.add(face)).catch(() => { fontReady = null; });
        await fontReady;
    }
    return '32px "AdawatyRuqaa", "Segoe Print", "Comic Sans MS", cursive';
}

const MAX_ROWS = 140;
export function wrapHandwriting(text, measure, width, language) {
    const tooLong = () => new Error(language === 'ar'
        ? 'النص طويل جدًا لصورة واحدة. قسّمه إلى أجزاء أقصر.'
        : 'This text is too long for one image. Split it into shorter parts.');
    if (!text.trim()) throw new Error(language === 'ar' ? 'اكتب نصًا أولًا.' : 'Enter some text first.');
    if (text.length > 16000) throw tooLong();
    const rows = [];
    const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
    for (const paragraph of text.split(/\r\n?|\n/u)) {
        // Numbers and punctuation should not force the direction of a paragraph.
        const firstLetter = paragraph.match(/\p{Letter}/u)?.[0];
        const rtl = firstLetter ? /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(firstLetter) : language === 'ar';
        const push = line => {
            if (rows.length >= MAX_ROWS) throw tooLong();
            rows.push({ line, rtl });
        };
        let line = '';
        for (const word of paragraph.trim().split(/\s+/u)) {
            const candidate = line ? line + ' ' + word : word;
            if (measure(candidate) <= width) {
                line = candidate;
                continue;
            }
            if (line) push(line);
            line = '';
            if (measure(word) <= width) {
                line = word;
                continue;
            }
            // Split unbroken strings without separating marks from a base letter.
            const units = segmenter ? segmenter.segment(word) : word;
            for (const item of units) {
                const unit = segmenter ? item.segment : item;
                if (line && measure(line + unit) > width) {
                    push(line);
                    line = '';
                }
                line += unit;
            }
        }
        push(line);
    }
    return rows;
}

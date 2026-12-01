/**
 * Quick grammar and spelling check for English with Harper
 * (https://writewithharper.com, Apache-2.0): a rule-based checker compiled
 * to WebAssembly. It needs no GPU and no AI model; the one-time download is
 * about 7.5 MB (compressed) from jsDelivr, then it runs entirely in the
 * browser. Harper supports English only.
 */

const HARPER_BASE = 'https://cdn.jsdelivr.net/npm/harper.js@3.2.0/dist/';

let linterPromise;

async function getLinter() {
    linterPromise ??= (async () => {
        const [{ LocalLinter, Dialect }, { binary }] = await Promise.all([
            import(`${HARPER_BASE}index.js`),
            import(`${HARPER_BASE}binary.js`),
        ]);
        const linter = new LocalLinter({ binary, dialect: Dialect.American });
        await linter.setup();
        return linter;
    })().catch((error) => {
        linterPromise = undefined;
        throw error;
    });
    return linterPromise;
}

/** True when the text has (almost) no Latin letters, so an English checker cannot help. */
function isMostlyNonLatin(text) {
    const latin = (text.match(/[A-Za-z]/g) ?? []).length;
    const letters = (text.match(/\p{L}/gu) ?? []).length;
    return letters > 0 && latin / letters < 0.5;
}

/**
 * Finds problems and applies the first suggestion of each one.
 * @param {string} text
 * @returns {Promise<{ corrected: string, issues: Array<{ message: string, original: string, replacement: string }>, notEnglish: boolean }>}
 */
async function quickCorrect(text) {
    if (isMostlyNonLatin(text)) return { corrected: text, issues: [], notEnglish: true };
    const linter = await getLinter();
    const lints = await linter.lint(text, { language: 'plaintext' });
    const chars = Array.from(text);
    const fixable = lints
        .filter((lint) => lint.suggestion_count() > 0)
        .map((lint) => ({ lint, start: lint.span().start, end: lint.span().end }))
        .sort((a, b) => b.start - a.start);

    // Apply from the end of the text backwards so earlier positions stay valid;
    // skip a fix that overlaps one already applied.
    let corrected = text;
    let boundary = Infinity;
    const issues = [];
    for (const { lint, start, end } of fixable) {
        if (end > boundary) continue;
        const [suggestion] = lint.suggestions();
        corrected = await linter.applySuggestion(corrected, lint, suggestion);
        boundary = start;
        issues.unshift({
            message: lint.message(),
            original: chars.slice(start, end).join(''),
            replacement: suggestion.get_replacement_text(),
        });
    }
    return { corrected, issues, notEnglish: false };
}

export { quickCorrect, isMostlyNonLatin };

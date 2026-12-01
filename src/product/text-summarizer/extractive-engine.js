/**
 * Quick summary without any AI model: picks the most central sentences of
 * the text (TextRank over word-overlap similarity) and returns them in their
 * original order. Runs instantly in any browser, needs no WebGPU, downloads
 * nothing and sends nothing anywhere. Works for Arabic and English.
 *
 * It does not rewrite or paraphrase; every sentence in the summary is copied
 * from the input text.
 */

const STOPWORDS = new Set([
    // English
    'a', 'an', 'the', 'and', 'or', 'but', 'if', 'of', 'to', 'in', 'on', 'at', 'by', 'for', 'with', 'from', 'as', 'is', 'are',
    'was', 'were', 'be', 'been', 'being', 'it', 'its', 'this', 'that', 'these', 'those', 'he', 'she', 'they', 'we', 'you', 'i',
    'his', 'her', 'their', 'our', 'your', 'my', 'not', 'no', 'so', 'than', 'then', 'there', 'here', 'have', 'has', 'had', 'do',
    'does', 'did', 'can', 'could', 'will', 'would', 'should', 'may', 'might', 'more', 'most', 'also', 'into', 'about', 'which',
    'who', 'what', 'when', 'where', 'how', 'all', 'some', 'any', 'such', 'very', 'just', 'over', 'out', 'up', 'them', 'him',
    // Arabic
    'في', 'من', 'على', 'إلى', 'الى', 'عن', 'مع', 'أن', 'ان', 'إن', 'هذا', 'هذه', 'ذلك', 'تلك', 'التي', 'الذي', 'الذين', 'هو',
    'هي', 'هم', 'كان', 'كانت', 'يكون', 'تكون', 'ما', 'لا', 'لم', 'لن', 'قد', 'ثم', 'أو', 'او', 'كل', 'بعض', 'بين', 'عند', 'كما',
    'أي', 'اي', 'حتى', 'إذا', 'اذا', 'لكن', 'وقد', 'ولا', 'وهو', 'وهي', 'فيه', 'فيها', 'منه', 'منها', 'عليه', 'عليها', 'به',
    'بها', 'له', 'لها', 'هناك', 'هنا', 'أكثر', 'اكثر', 'جدا', 'جدًا', 'أيضا', 'أيضًا', 'ايضا', 'غير', 'بعد', 'قبل', 'كذلك',
]);

/** Split into sentences, keeping the original text of each. */
export function splitSentences(text) {
    const normalized = String(text ?? '').replace(/\r\n?/g, '\n');
    const parts = normalized.match(/[^.!?؟。\n]+(?:[.!?؟。]+["'»”)]*|\n+|$)/g) ?? [];
    return parts.map((part) => part.replace(/\s+/g, ' ').trim()).filter((part) => /[\p{L}\p{N}]/u.test(part));
}

function stem(word) {
    // Very light normalization so "summary/summaries" or "الكتاب/كتاب" can match.
    let w = word.toLowerCase()
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[إأآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه');
    if (/^[\u0600-\u06FF]+$/.test(w)) {
        w = w.replace(/^(وال|بال|كال|فال|لل|ال)/, '');
        if (w.length > 4) w = w.replace(/(ات|ون|ين|ها|هم|ه)$/, '');
    } else if (w.length > 4) {
        w = w.replace(/(ies)$/, 'y').replace(/(es|s)$/, '').replace(/(ing|ed)$/, '');
    }
    return w;
}

function tokens(sentence) {
    return (sentence.match(/[\p{L}\p{N}]+/gu) ?? [])
        .filter((word) => !STOPWORDS.has(word.toLowerCase()) && word.length > 1)
        .map(stem)
        .filter(Boolean);
}

function similarity(a, b) {
    if (!a.size || !b.size) return 0;
    let shared = 0;
    for (const word of a) if (b.has(word)) shared += 1;
    if (!shared) return 0;
    return shared / (Math.log(a.size + 1) + Math.log(b.size + 1));
}

/**
 * @param {string} text
 * @param {{ ratio?: number, maxSentences?: number }} [options]
 * @returns {{ summary: string, sentences: string[], picked: number, total: number }}
 */
export function summarizeExtractive(text, { ratio = 0.3, maxSentences = 7 } = {}) {
    // Repeated sentences (copy-paste duplicates) count once.
    const seen = new Set();
    const sentences = splitSentences(text).filter((sentence) => {
        const key = sentence.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
    const total = sentences.length;
    if (total <= 2) {
        return { summary: sentences.join(' '), sentences, picked: total, total };
    }
    const sets = sentences.map((sentence) => new Set(tokens(sentence)));
    const weights = sets.map((a, i) => sets.map((b, j) => (i === j ? 0 : similarity(a, b))));
    const outSums = weights.map((row) => row.reduce((sum, value) => sum + value, 0));

    let scores = new Array(total).fill(1);
    const damping = 0.85;
    for (let iteration = 0; iteration < 50; iteration += 1) {
        const next = scores.map((_, i) => {
            let rank = 0;
            for (let j = 0; j < total; j += 1) {
                if (weights[j][i] && outSums[j]) rank += (weights[j][i] / outSums[j]) * scores[j];
            }
            return (1 - damping) + damping * rank;
        });
        const delta = next.reduce((sum, value, i) => sum + Math.abs(value - scores[i]), 0);
        scores = next;
        if (delta < 1e-6) break;
    }
    // A small boost for the opening sentence, which usually states the topic.
    scores[0] *= 1.1;

    const count = Math.max(1, Math.min(maxSentences, Math.round(total * ratio)));
    const chosen = scores
        .map((score, index) => ({ score, index }))
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .slice(0, count)
        .map((entry) => entry.index)
        .sort((a, b) => a - b);
    const picked = chosen.map((index) => sentences[index]);
    return { summary: picked.join(' '), sentences: picked, picked: picked.length, total };
}

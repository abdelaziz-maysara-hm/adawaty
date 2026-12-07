/**
 * Browser-only bilingual catalogue search. Match the whole task (not merely
 * one word from it) before considering descriptive or category matches.
 */
const equivalentWords = [
    ['convert', 'converter', 'conversion', 'تحويل', 'محول'],
    ['compress', 'compressor', 'compression', 'ضغط'],
    ['merge', 'merger', 'combine', 'join', 'دمج', 'جمع'],
    ['split', 'splitter', 'divide', 'تقسيم', 'فصل'],
    ['edit', 'editor', 'modify', 'تعديل', 'تحرير'],
    ['resize', 'resizer'],
    ['format', 'formatter', 'formatting', 'تنسيق', 'منسق'],
    ['image', 'images', 'photo', 'photos', 'picture', 'pictures', 'صورة', 'صور'],
    ['video', 'videos', 'فيديو', 'فيديوهات'],
    ['audio', 'sound', 'صوت', 'أصوات'],
    ['word', 'docx', 'وورد'],
    ['excel', 'xlsx', 'إكسل'],
    ['file', 'files', 'ملف', 'ملفات'],
];
const stopWords = new Set(['a', 'an', 'the', 'for', 'online', 'free', 'tool', 'tools', 'اداه', 'اونلاين']);

function normalizeText(value) {
    return String(value ?? '').toLowerCase()
        .replace(/[\u0640\u064B-\u065F\u0670]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim()
        .replace(/\b(?:p d f|pdfs)\b|بي\s+دي\s+ا[فڤ]/gu, 'pdf')
        .replace(/\b(?:q r|qrcode)\b|كيو\s+ار/gu, 'qr')
        .replace(/جيسون|جيسن|جي\s+سون/gu, 'json');
}

function withoutArticle(word) {
    return /^ال[\u0621-\u064A]{3,}$/u.test(word) ? word.slice(2) : word;
}

function tokenize(text) {
    return text.split(/\s+/).filter(Boolean).map((word) => word === 'الي' ? 'to' : withoutArticle(word));
}

const wordGroup = new Map(
    equivalentWords.flatMap((group, index) =>
        group.map((word) => [normalizeText(word), index]),
    ),
);
const taskAliases = {
    'pdf-merge': ['Merge PDF', 'Combine PDFs', 'Join PDF', 'دمج PDF'],
    'pdf-splitter': ['Split PDF', 'تقسيم PDF'],
    'pdf-compressor': ['Compress PDF', 'ضغط PDF'],
    'image-compressor': ['Compress Image', 'ضغط الصورة', 'ضغط الصور'],
    'image-resizer': ['Resize Image', 'Resize Photo', 'تغيير حجم الصورة'],
    'qr-code-generator': ['QR Code', 'Generate QR Code', 'توليد QR', 'عمل QR'],
};

function makeQuery(raw) {
    const phrase = normalizeText(raw);
    const tokens = tokenize(phrase);
    const direction = tokens.indexOf('to');
    const words = [...new Set(tokens)];
    const keywords = words.filter((word) => !stopWords.has(word));
    return {
        phrase,
        words: keywords.length ? keywords : words,
        // Require the two adjacent formats in that order for converter queries.
        formats: direction > 0 && direction < tokens.length - 1
            && /^[a-z0-9]+$/.test(tokens[direction - 1]) && /^[a-z0-9]+$/.test(tokens[direction + 1])
            ? [tokens[direction - 1], tokens[direction + 1]] : null,
    };
}

function wordScore(queryWord, fieldWord, prefix) {
    if (!fieldWord) return 0;
    if (queryWord === fieldWord) return 6;
    if (wordGroup.has(queryWord) && wordGroup.get(queryWord) === wordGroup.get(fieldWord)) return 4;
    // Let visitors find a tool before they finish typing its last word.
    if (prefix && queryWord.length >= 3 && fieldWord.startsWith(queryWord)) return 2;
    return 0;
}

function fieldScore(query, field, { prefix = false, exact = false } = {}) {
    const phrase = normalizeText(field);
    if (!phrase) return 0;
    if (exact && phrase === query.phrase) return 200;
    const words = tokenize(phrase);
    if (query.formats && !words.some((word, i) => word === 'to'
        && wordScore(query.formats[0], words[i - 1], false)
        && wordScore(query.formats[1], words[i + 1], prefix))) return 0;
    let score = 0;
    for (const [i, queryWord] of query.words.entries()) {
        let best = 0;
        for (const word of words) {
            best = Math.max(best, wordScore(queryWord, word, prefix && i === query.words.length - 1));
            if (best === 6) break;
        }
        if (!best) return 0;
        score += best;
    }
    // Preserve direction for searches like "pdf to word" versus "word to pdf".
    const contiguous = ` ${phrase} `.includes(` ${query.phrase} `);
    return Math.min(score, 80) + (contiguous ? 100 : 0);
}

function toList(value) {
    return Array.isArray(value) ? value : [];
}

function directScore(tool, query) {
    const names = [
        tool.title?.ar, tool.title?.en, tool.id,
        ...toList(taskAliases[tool.id]), ...toList(tool.aliases),
        ...toList(tool.commonSearches),
    ];
    const best = Math.max(...names.map((name) => fieldScore(query, name, { prefix: true, exact: true })));
    return best || Math.max(0, ...toList(tool.keywords).map((keyword) => fieldScore(query, keyword)));
}

function relatedScore(tool, query, categories) {
    const labels = categories?.[tool.category];
    const fields = [tool.description?.ar, tool.description?.en, ...toList(tool.recommendedFor)];
    if (query.words.length === 1) {
        fields.push(tool.category, labels?.ar, labels?.en, ...toList(tool.fileTypes));
    }
    return Math.max(0, ...fields.map((field) => fieldScore(query, field)));
}

function rankTools(tools, raw, { categories, tieBreaker } = {}) {
    if (!String(raw ?? '').trim()) return tools.slice();
    const query = makeQuery(raw);
    if (!query.words.length) return [];

    const scored = tools.map((tool) => ({ tool, score: directScore(tool, query) }));
    const hasDirectMatches = scored.some(({ score }) => score > 0);
    // Related hits are a fallback only. A tool that mentions PDF and JSON in
    // its description shouldn't crowd out someone looking for a PDF merger.
    if (!hasDirectMatches || query.words.length === 1) {
        for (const entry of scored) {
            if (entry.score) continue;
            const score = relatedScore(entry.tool, query, categories);
            if (score) entry.score = hasDirectMatches ? -1 : score;
        }
    }
    return scored
        .filter(({ score }) => score !== 0)
        .sort((a, b) => b.score - a.score || tieBreaker?.(a.tool, b.tool) || 0)
        .map(({ tool }) => tool);
}

export { rankTools };

// END OF FILE

// Intentional next steps can cross categories. The remaining slots favor
// nearby tasks in the same topic, instead of the same six links on every page.
const nextSteps = {
    'excel-to-csv-converter': ['csv-to-excel-converter', 'csv-deduplicator', 'excel-to-json-converter', 'excel-to-html-table'],
    'csv-to-excel-converter': ['excel-to-csv-converter', 'csv-deduplicator', 'csv-to-json-lines'],
    'excel-to-json-converter': ['json-to-excel-converter', 'excel-to-csv-converter', 'json-to-csv-converter'],
    'json-to-excel-converter': ['excel-to-json-converter', 'json-to-csv-converter', 'excel-compressor'],
    'excel-to-html-table': ['csv-to-html-table', 'excel-to-csv-converter', 'excel-to-json-converter'],
    'csv-to-html-table': ['excel-to-html-table', 'csv-deduplicator', 'csv-to-json-lines'],
    'csv-to-json-lines': ['csv-to-json-converter', 'csv-deduplicator', 'excel-to-json-converter'],
    'csv-deduplicator': ['csv-column-extractor', 'csv-to-excel-converter', 'csv-to-html-table', 'csv-to-json-lines'],
    'duplicate-line-remover': ['line-sorter', 'csv-deduplicator', 'word-counter'],
    'line-sorter': ['duplicate-line-remover', 'email-address-extractor', 'url-extractor'],
    'email-address-extractor': ['url-extractor', 'duplicate-line-remover', 'line-sorter'],
    'url-extractor': ['email-address-extractor', 'line-sorter', 'duplicate-line-remover'],
    'social-media-image-resizer': ['social-media-image-pack', 'image-cropper', 'image-compressor'],
    'social-media-image-pack': ['social-media-image-resizer', 'video-thumbnail-extractor', 'image-collage-maker'],
    'image-collage-maker': ['photo-strip', 'image-contact-sheet', 'social-media-image-resizer'],
    'photo-strip': ['image-collage-maker', 'image-contact-sheet', 'image-compressor'],
    'image-contact-sheet': ['image-collage-maker', 'photo-strip', 'images-to-pdf-converter'],
    'images-to-pdf-converter': ['image-contact-sheet', 'image-collage-maker', 'pdf-compressor'],
    'video-trimmer': ['video-thumbnail-extractor', 'video-frame-sequence-extractor', 'video-compressor'],
    'video-thumbnail-extractor': ['video-frame-sequence-extractor', 'video-trimmer', 'social-media-image-resizer'],
    'video-frame-sequence-extractor': ['video-thumbnail-extractor', 'video-trimmer', 'image-contact-sheet'],
    'pdf-text-extractor': ['scanned-pdf-ocr', 'pdf-to-word-converter', 'word-counter'],
    'pdf-to-word-converter': ['pdf-text-extractor', 'scanned-pdf-ocr', 'word-to-txt-converter'],
    'word-to-txt-converter': ['word-counter', 'pdf-text-extractor', 'powerpoint-to-txt-converter'],
    'powerpoint-to-txt-converter': ['powerpoint-compressor', 'word-to-txt-converter', 'word-counter'],
    'pdf-page-extractor': ['pdf-page-remover', 'pdf-page-reorderer', 'pdf-splitter', 'pdf-merge'],
    'pdf-page-rotator': ['pdf-page-reverser', 'pdf-page-reorderer', 'pdf-page-remover'],
    'pdf-page-remover': ['pdf-page-extractor', 'pdf-page-reorderer', 'pdf-compressor'],
    'pdf-page-reorderer': ['pdf-page-reverser', 'pdf-page-extractor', 'pdf-page-rotator'],
    'pdf-page-reverser': ['pdf-page-reorderer', 'pdf-page-rotator', 'pdf-merge'],
    'pdf-splitter': ['pdf-page-extractor', 'pdf-page-remover', 'pdf-page-rotator', 'pdf-merge'],
    'word-compressor': ['word-to-pdf-converter', 'word-to-txt-converter', 'powerpoint-compressor', 'excel-compressor'],
    'word-to-pdf-converter': ['word-compressor', 'pdf-compressor', 'pdf-page-extractor'],
    'excel-compressor': ['excel-to-csv-converter', 'excel-to-json-converter', 'excel-to-pdf-converter', 'word-compressor', 'powerpoint-compressor'],
    'powerpoint-compressor': ['powerpoint-to-pdf-converter', 'powerpoint-to-txt-converter', 'word-compressor', 'excel-compressor'],
    'heic-to-jpg-converter': ['heic-to-png-converter', 'image-compressor', 'images-to-pdf-converter'],
    'heic-to-png-converter': ['heic-to-jpg-converter', 'image-resizer', 'image-compressor'],
    'favicon-generator': ['image-cropper', 'image-resizer', 'image-compressor'],
    'pdf-merge': ['pdf-compressor', 'pdf-splitter', 'pdf-page-reorderer'],
    'pdf-compressor': ['pdf-merge', 'pdf-splitter', 'scanned-pdf-ocr'],
    'image-compressor': ['image-size', 'compress-image-to-target-size', 'image-resizer', 'heic-to-jpg-converter'],
    'image-resizer': ['image-size', 'image-compressor', 'image-cropper', 'favicon-generator', 'social-media-image-resizer', 'social-media-image-pack'],
    'video-compressor': ['data-transfer-time-calculator', 'video-trimmer', 'video-format-converter', 'video-thumbnail-extractor', 'video-frame-sequence-extractor'],
    'word-counter': ['text-to-handwriting', 'find-and-replace-tool', 'duplicate-line-remover', 'line-sorter'],
    'image-to-text-ocr': ['text-to-handwriting', 'word-counter'],
    'text-to-handwriting': ['word-counter', 'image-to-text-ocr', 'images-to-pdf-converter'],
    'audio-looper': ['audio-trimmer', 'audio-merger', 'audio-fade-in-out-editor'],
    'audio-merger': ['audio-trimmer', 'audio-splitter', 'audio-looper'],
    'gpa-calculator': ['cumulative-gpa-calculator', 'percentage-to-gpa-calculator', 'weighted-course-grade-calculator'],
    'cumulative-gpa-calculator': ['gpa-calculator', 'percentage-to-gpa-calculator', 'required-final-grade-calculator'],
    'percentage-to-gpa-calculator': ['gpa-calculator', 'cumulative-gpa-calculator', 'grade-calculator'],
    'grade-calculator': ['percentage-to-gpa-calculator', 'gpa-calculator', 'required-final-grade-calculator'],
    'click-through-rate-calculator': ['cost-per-click-calculator', 'cost-per-thousand-impressions-calculator', 'ecommerce-conversion-rate-calculator'],
    'cost-per-click-calculator': ['click-through-rate-calculator', 'cost-per-thousand-impressions-calculator', 'return-on-ad-spend-calculator'],
    'cost-per-thousand-impressions-calculator': ['cost-per-click-calculator', 'click-through-rate-calculator', 'return-on-ad-spend-calculator'],
    'ecommerce-conversion-rate-calculator': ['return-on-ad-spend-calculator', 'click-through-rate-calculator', 'cost-per-click-calculator'],
    'return-on-ad-spend-calculator': ['break-even-roas-calculator', 'ecommerce-conversion-rate-calculator', 'cost-per-click-calculator'],
    'break-even-roas-calculator': ['return-on-ad-spend-calculator', 'ecommerce-conversion-rate-calculator', 'cost-per-thousand-impressions-calculator'],
    'audio-splitter': ['audio-trimmer', 'audio-fade-in-out-editor', 'audio-merger'],
    'audio-trimmer': ['audio-splitter', 'audio-fade-in-out-editor', 'audio-cutter'],
    'audio-fade-in-out-editor': ['audio-trimmer', 'audio-splitter', 'audio-volume-changer'],
    'audio-volume-changer': ['audio-fade-in-out-editor', 'audio-trimmer'],
    'age-calculator': ['age-at-date-calculator', 'date-difference-calculator'],
    'age-at-date-calculator': ['age-calculator', 'date-difference-calculator'],
};

export function buildRelatedTools(tools, isIndexable, subcategory) {
    const byId = new Map(tools.map(tool => [tool.id, tool]));
    const topics = new Map(tools.map(t => [t, subcategory(t.category, t.id)]));
    const eligible = new Set(tools.filter(isIndexable));
    const result = new Map();
    for (const [i, tool] of tools.entries()) {
        const selected = new Set();
        for (const id of nextSteps[tool.id] ?? []) {
            if (!byId.has(id)) throw new Error('Unknown related tool ' + id);
            selected.add(byId.get(id));
        }
        const neighbors = [];
        for (const [j, candidate] of tools.entries()) {
            if (candidate.category !== tool.category || candidate === tool) continue;
            const sameTopic = topics.get(tool) && topics.get(tool) === topics.get(candidate);
            neighbors.push({ candidate, rank: (sameTopic ? 0 : 2) + (eligible.has(candidate) ? 0 : 1), distance: Math.abs(j - i) });
        }
        neighbors.sort((a, b) => a.rank - b.rank || a.distance - b.distance);
        for (const { candidate } of neighbors) {
            if (selected.size === 6) break;
            selected.add(candidate);
        }
        result.set(tool.id, [...selected]);
    }
    return result;
}

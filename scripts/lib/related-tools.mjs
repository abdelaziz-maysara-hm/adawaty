// Intentional next steps can cross categories. The remaining slots favor
// nearby tasks in the same topic, instead of the same six links on every page.
const nextSteps = {
    'pdf-merge': ['pdf-compressor', 'pdf-splitter', 'pdf-page-reorderer'],
    'pdf-compressor': ['pdf-merge', 'pdf-splitter', 'scanned-pdf-ocr'],
    'image-compressor': ['image-size', 'compress-image-to-target-size', 'image-resizer'],
    'image-resizer': ['image-size', 'image-compressor', 'image-cropper'],
    'video-compressor': ['data-transfer-time-calculator', 'video-trimmer', 'video-format-converter'],
    'word-counter': ['text-to-handwriting', 'find-and-replace-tool'],
    'image-to-text-ocr': ['text-to-handwriting', 'word-counter'],
    'text-to-handwriting': ['word-counter', 'image-to-text-ocr', 'images-to-pdf-converter'],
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

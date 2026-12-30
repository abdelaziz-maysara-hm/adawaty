import assert from 'node:assert/strict';
import { categoryLabels as categories } from '../../src/product/category-labels.js';
import { rankTools } from '../../src/product/smart-search.js';
import { listToolDefinitions } from '../../src/product/tool-definitions.js';

const tools = listToolDefinitions();
const ids = (query, scope = tools) => rankTools(scope, query, { categories }).map(({ id }) => id);

for (const [query, expected, excluded] of [
    ['merge pdf', 'pdf-merge', ['json-merge', 'audio-merger', 'video-merge']],
    ['دَمْج مَلَفات بي دي إف', 'pdf-merge', ['audio-merger', 'json-merge', 'text-file-merger']],
    ['JSON formatter', 'json-formatter', ['mac-address-formatter', 'xml-formatter']],
    ['منسّق جيسون', 'json-formatter', ['json-validator']],
    ['pdf mer', 'pdf-merge', ['json-merge']],
    ['تغيير حجم الصورة', 'image-resizer', ['video-compressor']],
    ['كيو آر', 'qr-code-generator', ['javascript-formatter']],
    ['Compress Image', 'image-compressor', ['word-compressor', 'powerpoint-compressor']],
    ['word to pdf', 'word-to-pdf-converter', ['pdf-to-word-converter']],
    ['تحويل PDF إلى Word', 'pdf-to-word-converter', ['word-to-pdf-converter']],
    ['ضغط الصوت', 'audio-format-converter', []],
    ['ضغط ملفات الصوت', 'audio-format-converter', []],
    ['compress audio', 'audio-format-converter', []],
    ['audio compressor', 'audio-format-converter', []],
    ['audio file compressor', 'audio-format-converter', []],
    ['MP3 compressor', 'audio-format-converter', []],
    ['تحويل صيغ الملفات الصوتية', 'audio-format-converter', []],
]) {
    const results = ids(query);
    assert.equal(results[0], expected, query);
    for (const id of excluded) assert.ok(!results.includes(id), `${query} should not match ${id}`);
}

assert.ok(ids('PDF').length >= 20, 'Broad PDF browsing still finds plenty of tools');
assert.equal(ids('merge pdf', tools.filter(({ category }) => category === 'audio')).length, 0);
assert.equal(ids('مافيش أداة زي دي 123').length, 0);
assert.equal(ids('???').length, 0);
assert.deepEqual(ids('  '), tools.map(({ id }) => id));

const fromDescription = {
    id: 'synthetic-tool', title: { ar: '', en: 'Sample helper' },
    description: { ar: '', en: 'Supports batch extraction for large archives.' },
};
assert.equal(ids('batch extraction', [fromDescription])[0], fromDescription.id);
assert.equal(ids('batch extraction pdf', [fromDescription]).length, 0);

console.log('Bilingual catalogue search verified with the published tool definitions.');

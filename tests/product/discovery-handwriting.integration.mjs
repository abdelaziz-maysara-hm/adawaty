import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wrapHandwriting } from '../../src/product/handwriting.js';
import { listToolDefinitions } from '../../src/product/tool-definitions.js';
import { getSubcategoryForTool } from '../../src/product/subcategories.js';
import { buildRelatedTools } from '../../scripts/lib/related-tools.mjs';

const width = str => Array.from(str).length;
const rows = wrapHandwriting('2026 عربي طويل\r\n\nabc def ghi', width, 10, 'en');
assert.deepEqual(rows, [
    { line: '2026 عربي', rtl: true },
    { line: 'طويل', rtl: true },
    { line: '', rtl: false },
    { line: 'abc def', rtl: false },
    { line: 'ghi', rtl: false },
]);
const word = 'مَرْحَبًا'.repeat(40);
const fragments = wrapHandwriting(word, width, 17, 'en');
assert.equal(fragments.map(r => r.line).join(''), word);
assert.ok(fragments.every(r => r.rtl && !/^\p{Mark}/u.test(r.line) && width(r.line) <= 17));
assert.throws(() => wrapHandwriting(' \n', width, 20, 'ar'), /اكتب/);
assert.throws(() => wrapHandwriting('a\n'.repeat(145), width, 20, 'en'), /shorter/);

const html = file => readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
const map = html('sitemap.xml');
const version = html('tools/pdf-merge/index.html').match(/site\.css\?v=[a-f0-9]+/)[0];
for (const lang of ['', 'en/']) {
    assert.ok(html(lang + 'index.html').includes(version));
    const all = html(lang + 'all-tools/index.html');
    assert.match(all, /class="catalogue-filter is-active"/);
    assert.ok(all.includes('primary-nav site-nav-links'));
    for (const id of ['audio-splitter', 'audio-fade-in-out-editor', 'audio-trimmer']) {
        const path = lang + 'tools/' + id + '/';
        assert.ok(map.includes('<loc>https://adawaty.tools/' + path + '</loc>'));
        assert.ok(html(path + 'index.html').includes('product-about'));
    }
}
const related = buildRelatedTools(listToolDefinitions(), t => map.includes('/tools/' + t.id + '/</loc>'), getSubcategoryForTool);
for (const [id, items] of related) {
    const ids = items.map(t => t.id);
    assert.ok(!ids.includes(id));
    assert.ok(ids.length <= 6 && new Set(ids).size === ids.length);
}
assert.equal(related.get('pdf-merge')[0].id, 'pdf-compressor');
assert.equal(related.get('word-counter')[0].id, 'text-to-handwriting');

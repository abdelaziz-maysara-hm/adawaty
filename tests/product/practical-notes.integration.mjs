import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { practicalNotes } from '../../scripts/lib/practical-notes.mjs';
import { PRACTICAL_GUIDES } from '../../scripts/seo-overrides-batch22.mjs';
import { toolDefinitions } from '../../src/product/tool-definitions.js';
import { escapeHtml } from '../../scripts/lib/site-i18n.mjs';

const texts = new Set();
let demos = 0;
for (const [id, note] of Object.entries(practicalNotes)) {
    const tool = toolDefinitions[id];
    if (note.example) {
        demos++;
        assert.equal(typeof tool.calculate, 'function', id);
        assert.deepEqual(Object.keys(note.example).sort(), tool.inputs.map(x => x.id).sort(), id);
        for (const input of tool.inputs) {
            assert.ok(!['file', 'password'].includes(input.type), id);
            const value = note.example[input.id];
            if (input.options) assert.ok(input.options.some(o => o.value === value), id);
            if (input.type === 'number') {
                assert.ok(Number.isFinite(value), id);
                assert.ok(value >= (input.min ?? -Infinity) && value <= (input.max ?? Infinity), id);
            }
        }
    }
    for (const lang of ['ar', 'en']) {
        const guide = PRACTICAL_GUIDES[id][lang];
        assert.ok(!texts.has(note[lang]), id + ' needs its own guidance');
        texts.add(note[lang]);
        const file = new URL('../../' + (lang === 'ar' ? '' : 'en/') + 'tools/' + id + '/index.html', import.meta.url);
        const html = readFileSync(file, 'utf8');
        assert.ok(html.includes(escapeHtml(note[lang])), id);
        assert.equal(html.includes('data-try-example='), Boolean(note.example), id);
        if (note.example) {
            assert.ok(html.includes('data-try-example="' + escapeHtml(JSON.stringify(note.example)) + '"'), id);
            const result = tool.calculate({ ...note.example }, lang);
            assert.ok(!/NaN|Infinity|undefined|Invalid Date/.test(String(result.value)), id);
            assert.ok(guide.sections.at(-1).items[0].includes(String(result.value)), id);
        }
        if (note.exportType) assert.ok(guide.faq.some(q => q.a.includes(note.exportType)), id);
        if (['seo-checker', 'password-breach-checker', 'currency-converter'].includes(id)) {
            assert.doesNotMatch(html, /nothing you enter is sent to any server|لا يُرسل أي شيء مما تدخله/);
        }
    }
}
assert.ok(demos >= 137);
console.log('Verified bilingual practical notes and examples for', Object.keys(practicalNotes).length, 'tools.');

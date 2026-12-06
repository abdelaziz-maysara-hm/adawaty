import assert from 'node:assert/strict';

import { textStatistics } from '../../src/product/definitions/text-developer.js';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

/**
 * word-counter now also gives what the character, line, sentence and
 * paragraph counters gave (0.5.166). The reference functions below are the
 * formulas those four pages used, copied here so the merged page is checked
 * against what it replaced.
 */
const oldCharacters = (text) => [...text].length;
const oldCharactersWithoutSpaces = (text) => [...text.replaceAll(/\s/gu, '')].length;
const oldNonEmptyLines = (text) => String(text).replace(/\r\n?/g, '\n').split('\n').filter((line) => line.trim()).length;
const oldSentences = (text) => {
    const trimmed = text.trim();
    return trimmed ? (trimmed.match(/[.!?؟]+(?:\s|$)/g)?.length ?? 1) : 0;
};
const oldParagraphs = (text) => (text.trim() ? text.trim().split(/\n\s*\n/).filter((item) => item.trim()).length : 0);

const SAMPLES = [
    '',
    '   ',
    'one',
    'Hello world. How are you? I am well!',
    'First line\nSecond line\n\nFourth line',
    'First line\r\nSecond line\r\n\r\nFourth line\r\n',
    'No ending mark here',
    'مرحبا بالعالم. كيف حالك؟ أنا بخير!',
    'Emoji 😀 count',
    'A.\n\n\n\nB?\n  \nC!',
    'Wait... what?! Really.',
];

for (const text of SAMPLES) {
    const stats = textStatistics(text);
    const label = JSON.stringify(text);
    assert.equal(stats.characters, oldCharacters(text), `characters ${label}`);
    assert.equal(stats.charactersWithoutSpaces, oldCharactersWithoutSpaces(text), `characters without spaces ${label}`);
    assert.equal(stats.nonEmptyLines, oldNonEmptyLines(text), `non-empty lines ${label}`);
    assert.equal(stats.sentences, oldSentences(text), `sentences ${label}`);
    assert.equal(stats.paragraphs, oldParagraphs(text), `paragraphs ${label}`);
}

assert.equal(textStatistics('Emoji 😀 count').characters, 13, 'an emoji counts as one character');
assert.equal(textStatistics('').lines, 0);
assert.equal(textStatistics('a\nb\n').lines, 3, 'a trailing break starts a last, empty line');

const tool = getToolDefinition('word-counter');
const en = tool.calculate({ text: 'First line. Second line!\n\nNew paragraph?' }, 'en');
assert.equal(en.value, '6');
assert.equal(en.label, 'words');
assert.equal(en.details, '40 characters (34 without spaces) — 3 lines (2 non-empty) — 3 sentences — 2 paragraphs');
assert.ok(!/[\u0600-\u06FF]/.test(en.details));
const ar = tool.calculate({ text: 'مرحبا بالعالم. كيف حالك؟' }, 'ar');
assert.equal(ar.value, '4');
assert.equal(ar.details, '24 حرف (21 بدون مسافات) — 1 سطر (1 غير فارغ) — 2 جملة — 1 فقرة');
const empty = tool.calculate({ text: '' }, 'en');
assert.equal(empty.value, '0');
assert.equal(empty.details, '0 characters (0 without spaces) — 0 lines (0 non-empty) — 0 sentences — 0 paragraphs');

for (const id of ['character-counter', 'line-counter', 'sentence-counter', 'paragraph-counter']) {
    assert.equal(getToolDefinition(id), null, `${id} is retired`);
}

// find-and-replace-tool: an empty replacement deletes the matches, and "$" in the replacement stays literal.
{
    const replace = getToolDefinition('find-and-replace-tool');
    assert.equal(replace.inputs.find((input) => input.id === 'replacement').required, false);
    assert.equal(replace.calculate({ text: 'a.b.c', find: '.', replacement: '' }, 'en').value, 'abc');
    assert.equal(replace.calculate({ text: 'price: X', find: 'X', replacement: '$&$$5' }, 'en').value, 'price: $&$$5');
    assert.equal(replace.calculate({ text: 'a+b', find: '+', replacement: ' plus ' }, 'en').details, '1 replacement');
    assert.equal(getToolDefinition('utm-link-builder').inputs.find((input) => input.id === 'content').required, false);
}

console.log('word-counter: characters, lines, sentences and paragraphs match the four counters it replaced.');

// END OF FILE

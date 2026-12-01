import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { splitSentences, summarizeExtractive } from '../../src/product/text-summarizer/extractive-engine.js';

const english = 'Remote work has changed how companies hire. Many firms now recruit across borders. '
    + 'This widens the talent pool but complicates payroll and taxes. Managers say clear writing matters more than ever. '
    + 'Teams that document decisions move faster. Some employees feel isolated. Productivity data is mixed. '
    + 'Remote hiring across borders is now common for companies.';
const result = summarizeExtractive(english);
assert.equal(result.total, 8);
assert.ok(result.picked >= 1 && result.picked < result.total, 'the summary is shorter than the text');
for (const sentence of result.sentences) assert.ok(english.includes(sentence), 'every summary sentence is copied from the input');
assert.match(result.summary, /Remote/);

// Arabic sentences split on Arabic punctuation too.
assert.equal(splitSentences('مرحبا بكم. كيف الحال؟ هذا نص تجريبي!').length, 3);
const arabic = summarizeExtractive('العمل عن بعد غيّر طريقة التوظيف في الشركات. كثير من الشركات توظف الآن من دول مختلفة. هذا يوسّع فرص التوظيف لكنه يعقّد الرواتب والضرائب. يقول المديرون إن التواصل الكتابي الواضح أصبح مهمًا. الفرق التي توثق قراراتها تتحرك أسرع.');
assert.ok(arabic.picked >= 1 && arabic.summary.length > 10);

// Duplicates are counted once; very short text is returned as-is.
assert.equal(summarizeExtractive(`${english} ${english}`).total, 8);
assert.equal(summarizeExtractive('One sentence only.').summary, 'One sentence only.');

// The page offers the quick mode, and Local stays the default when WebGPU exists.
const html = await readFile(new URL('../../tools/text-summarizer/index.html', import.meta.url), 'utf8');
assert.ok(html.includes('id="ts-mode-extractive"'));
assert.match(html, /value="local"[^>]*checked/);

console.log('text-summarizer quick mode: key sentences picked in the browser, no model download.');

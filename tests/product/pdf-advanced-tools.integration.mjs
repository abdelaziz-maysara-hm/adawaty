// Pure-logic tests for the PDF unlock/redact/compare/forms/translate tools.
// The browser parts (pdf.js rendering, qpdf, the translation model) are covered
// by the real-browser smoke test in scripts/tool-smoke (overrides.json).
import assert from 'node:assert/strict';
import { buildLines, findTextBoxes, lineWords, SENSITIVE_PATTERNS, toViewportItems } from '../../src/product/pdf-advanced/text-geometry.js';
import { parseAreas, parseTerms } from '../../src/product/pdf-advanced/redact-areas.js';
import { diffTokens, groupChanges } from '../../src/product/pdf-advanced/text-diff.js';
import { formatFormSpec, parseCheckValue, parseFormSpec } from '../../src/product/pdf-advanced/forms-spec.js';
import { linesToBlocks, splitSentences, wrapWords } from '../../src/product/pdf-advanced/translate-layout.js';
import { cleanTranslation, detectDirection, prepareSegment } from '../../src/product/pdf-advanced/translate-engine.js';
import { listToolDefinitions } from '../../src/product/tool-definitions.js';

// Identity-ish viewport: PDF y up → viewport y down on an 842pt page.
const VIEWPORT = [1, 0, 0, -1, 0, 842];
const item = (str, x, y, width, size = 12, dir = 'ltr') => ({ str, dir, transform: [size, 0, 0, size, x, y], width, hasEOL: false });

// --- text geometry and search -------------------------------------------
{
    const items = toViewportItems([
        item('Customer: ', 50, 700, 60),
        item('Mona Ali', 110, 700, 50),
        item('Card 4111-2222-3333', 50, 680, 120),
        item('mail mona@example.com', 50, 660, 130),
    ], VIEWPORT);
    const lines = buildLines(items);
    assert.equal(lines.length, 3, 'three visual lines');
    const [box] = findTextBoxes(lines, ['mona ali']);
    assert.ok(box, 'case-insensitive phrase found across items');
    assert.ok(box.x0 >= 109 && box.x1 <= 161, `phrase box stays on its words (${box.x0}-${box.x1})`);
    assert.ok(box.y0 < 842 - 700 && box.y1 > 842 - 700 - 12, 'box covers the text height');
    const emails = findTextBoxes(lines, [], [SENSITIVE_PATTERNS.email]);
    assert.equal(emails.length, 1, 'email pattern');
    const phones = findTextBoxes(lines, [], [SENSITIVE_PATTERNS.phone]);
    assert.equal(phones.length, 1, 'card-like long number matches the phone pattern');
    assert.equal(SENSITIVE_PATTERNS.phone.accept('2026-11-30'), false, 'ISO dates are not phone numbers');
    assert.equal(SENSITIVE_PATTERNS.phone.accept('+20 100 123 4567'), true);
    assert.equal(findTextBoxes(lines, ['not there']).length, 0);
    const words = lineWords(lines[0]);
    assert.deepEqual(words.map((w) => w.text), ['Customer:', 'Mona', 'Ali']);
}
{
    // Arabic stored one glyph per item in visual order (as Chrome prints it), presentation forms.
    const glyphs = Array.from('ﺔﺑﺮﺠﺘﻟﺍ'); // visual order of "التجربة"
    const items = toViewportItems(glyphs.map((g, i) => item(g, 100 + i * 8, 500, 8)), VIEWPORT);
    const lines = buildLines(items);
    assert.equal(findTextBoxes(lines, ['التجربة']).length, 1, 'Arabic in visual order is found');
    assert.equal(lineWords(lines[0])[0].text, 'التجربة', 'Arabic word read back in logical order');
}

// --- manual areas and terms ---------------------------------------------
{
    const { areas, errors } = parseAreas('1: 10 20 30 5\nall: 0 0 100 8\n# note\n٢: ١٠ ١٠ ٥ ٥\n4: 1 1 1 1\nbad line', 3);
    assert.deepEqual(errors, [5, 6], 'out-of-range page and malformed line reported');
    assert.equal(areas.length, 1 + 3 + 1);
    assert.deepEqual(areas[0], { page: 0, x: 0.1, y: 0.2, w: 0.3, h: 0.05 });
    assert.equal(areas[4].page, 1, 'Arabic-Indic digits accepted');
    assert.equal(parseAreas('1: 90 10 50 5', 1).areas[0].w, 0.1, 'areas are clipped to the page');
    assert.deepEqual(parseTerms('Mona Ali, 4111\n\nسر،  secret '), ['Mona Ali', '4111', 'سر', 'secret']);
}

// --- diff ------------------------------------------------------------------
{
    const a = 'The monthly fee is 500 dollars .'.split(' ');
    const b = 'The monthly fee is 650 dollars . Late payments carry a charge .'.split(' ');
    const changes = groupChanges(diffTokens(a, b));
    assert.equal(changes.length, 2);
    assert.deepEqual(changes[0], { removed: [4, 5], added: [4, 5] });
    assert.equal(changes[1].removed[1] - changes[1].removed[0], 0, 'second change only adds words');
    assert.match(b.slice(...changes[1].added).join(' '), /Late payments carry a charge/);
    assert.equal(groupChanges(diffTokens(a, a)).length, 0, 'identical input has no changes');
    for (let run = 0; run < 500; run += 1) {
        const r = () => Array.from({ length: Math.floor(Math.random() * 10) }, () => 'abc'[Math.floor(Math.random() * 3)]);
        const x = r();
        const y = r();
        const ops = diffTokens(x, y);
        const rebuiltB = ops.filter((o) => o.type !== 'delete').flatMap((o) => y.slice(o.b[0], o.b[1]));
        const rebuiltA = ops.filter((o) => o.type !== 'insert').flatMap((o) => x.slice(o.a[0], o.a[1]));
        assert.deepEqual(rebuiltA, x);
        assert.deepEqual(rebuiltB, y);
    }
}

// --- forms ---------------------------------------------------------------
{
    const spec = parseFormSpec('# note\nFull name = Mona = Ali\nAgree = نعم\n+ text Phone @ 1: 10 20 40 4\n+ checkbox OK @ 2: 1 1 3 3\nno equals sign\n+ text Big @ 1: 90 10 20 5');
    assert.deepEqual(spec.values.map((v) => [v.name, v.value]), [['Full name', 'Mona = Ali'], ['Agree', 'نعم']]);
    assert.equal(spec.adds.length, 2);
    assert.deepEqual({ ...spec.adds[0], line: 0 }, { kind: 'text', name: 'Phone', page: 1, x: 0.1, y: 0.2, w: 0.4, h: 0.04, line: 0 });
    assert.deepEqual(spec.errors, [6, 7], 'missing = and a field wider than the page are reported');
    assert.equal(parseCheckValue('Yes'), true);
    assert.equal(parseCheckValue('لا'), false);
    assert.equal(parseCheckValue('maybe'), null);
    const listed = formatFormSpec([{ name: 'Country', type: 'dropdown', value: 'Egypt', options: ['Egypt', 'UAE'] }], 'en');
    assert.match(listed, /Country: choose from: Egypt \| UAE/);
    assert.deepEqual(parseFormSpec(listed).values, [{ name: 'Country', value: 'Egypt', line: 3 }], 'listed fields parse back');
}

// --- translation helpers --------------------------------------------------
{
    assert.equal(detectDirection('Hello world'), 'en-ar');
    assert.equal(detectDirection('مرحبا بالعالم'), 'ar-en');
    assert.equal(detectDirection('12345'), null);
    assert.deepEqual(prepareSegment('Meeting notice', 'en-ar'), { input: 'The meeting notice.', strip: true });
    assert.deepEqual(prepareSegment('Annual report 2025', 'en-ar'), { input: 'Annual report 2025.', strip: true });
    assert.deepEqual(prepareSegment('A full sentence that ends here.', 'en-ar'), { input: 'A full sentence that ends here.', strip: false });
    assert.equal(cleanTranslation('إشعار الاجتماع.', 'Meeting notice', true), 'إشعار الاجتماع');
    assert.equal(cleanTranslation('(ب) الموجز العلني.', 'Public summary', true), 'الموجز العلني');
    assert.equal(cleanTranslation('فيها فيها فيها فيها تقرير', 'x y z', false), '', 'looping output is rejected');
    assert.equal(cleanTranslation('', 'x', false), '');
    assert.deepEqual(splitSentences('One. Two? Three'), ['One.', 'Two?', 'Three']);
    assert.ok(splitSentences('word '.repeat(200), 100).every((s) => s.length <= 100));
    assert.deepEqual(wrapWords(['aa', 'bb', 'cc'], 5, (w) => w.length), [['aa', 'bb'], ['cc']]);
    const blocks = linesToBlocks(buildLines(toViewportItems([
        item('First line of a para-', 50, 700, 150),
        item('graph continues here.', 50, 686, 150),
        item('A separate paragraph.', 50, 640, 150),
    ], VIEWPORT)));
    assert.equal(blocks.length, 2, 'lines merged into paragraphs, gap splits them');
    assert.equal(blocks[0].text, 'First line of a paragraph continues here.', 'hyphenation re-joined');
}

// --- registration --------------------------------------------------------
{
    const ids = new Set(listToolDefinitions().map((tool) => tool.id));
    for (const id of ['pdf-unlock', 'pdf-repair', 'pdf-redact', 'pdf-compare', 'pdf-forms', 'pdf-translate']) {
        assert.ok(ids.has(id), `${id} is registered`);
    }
}

console.log('PDF unlock/redact/compare/forms/translate logic verified.');

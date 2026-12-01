import assert from 'node:assert/strict';
import { mergeRtlGlyphItems, pdfItemsToLines, normalizeArabicForms, visualToLogicalRtl } from '../../src/product/pdf-text-lines.js';

const item = (str, x, y, width, dir = 'ltr', hasEOL = false) => ({ str, dir, transform: [15, 0, 0, 15, x, y], width, hasEOL });

// Arabic stored one glyph per item, in page (visual) order, as presentation forms.
const arabic = [
    item('.', 425.8, 586, 4.2), item('ﺔ', 430, 586, 8, 'rtl'), item('ﺑ', 438.2, 586, 4.2, 'rtl'),
    item('ﺮ', 442.7, 586, 8.3, 'rtl'), item('ﺠ', 451, 586, 9.7, 'rtl'), item('ﺘ', 460.7, 586, 4.5, 'rtl'),
    item('ﻠ', 465.2, 586, 5, 'rtl'), item('ﻟ', 470.5, 586, 4.6, 'rtl'), item(' ', 475.1, 586, 5.5),
    item('ﻲ', 479.2, 586, 12.5, 'rtl'), item('ﺑ', 491.9, 586, 4.2, 'rtl'), item('ﺮ', 496.4, 586, 8.3, 'rtl'),
    item('ﻋ', 504.7, 586, 9, 'rtl'), item(' ', 513.6, 586, 5.6), item('ﺺ', 517.8, 586, 18.4, 'rtl'),
    item('ﻧ', 536.6, 586, 4.2, 'rtl'), item(' ', 540.8, 586, 6), item('ا', 545.2, 586, 4.2, 'rtl'),
    item('ﺬ', 549.7, 586, 7.9, 'rtl'), item('ﻫ', 558, 586, 7.9, 'rtl'),
];
const english = [item('Hello world.', 30, 700, 80, 'ltr', true), item('name', 37, 650, 39), item(' ', 76, 650, 16), item('score', 88, 650, 40, 'ltr', true)];
const lines = pdfItemsToLines([...english, ...arabic]);
assert.deepEqual(lines.map((line) => line.text), ['Hello world.', 'name score', 'هذا نص عربي للتجربة.']);

// Multi-glyph RTL items that pdf.js already returns in reading order stay correct.
assert.equal(pdfItemsToLines([item('مرحبا', 100, 500, 40, 'rtl')])[0].text, 'مرحبا');
// Latin words and numbers inside Arabic keep their order; the lam-alef ligature becomes two letters.
assert.equal(normalizeArabicForms(visualToLogicalRtl('PDF 2024 ﻒﻠﻣ')), 'ملف PDF 2024');
assert.equal(normalizeArabicForms('ﻻ'), 'لا');

// Table tools keep positioned items: Arabic glyph runs join, Latin cells stay separate.
const table = [item('Ali', 37, 656, 16.7), item(' ', 54, 656, 46), item('90', 88.7, 656, 16.7)];
const merged = mergeRtlGlyphItems([...table, ...arabic]);
assert.deepEqual(merged.filter((entry) => entry.str.trim()).map((entry) => entry.str), ['Ali', '90', 'هذا نص عربي للتجربة.']);

console.log('pdf-text-lines: Arabic glyph-per-item PDFs read as normal, ordered Arabic text.');

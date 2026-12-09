import assert from 'node:assert/strict';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

export const cases = {
    'html-to-text-converter': [
        [{ html: '<h1>Hi</h1><p>A &amp; B<br>Next</p>' }, 'Hi\nA & B\nNext'],
        [{ html: '<ul><li>One</li><li>Two</li></ul><style>unused</style>' }, '• One\n• Two'],
    ],
    'text-case-converter': [
        [{ text: 'fREE tOOLS', mode: 'title' }, 'Free Tools'],
        [{ text: 'hELLO. nEXT!', mode: 'sentence' }, 'Hello. Next!'],
    ],
    'base64-encoder-decoder': [
        [{ text: 'Hi', operation: 'encode' }, 'SGk='],
        [{ text: '2YXYsdit2KjYpw==', operation: 'decode' }, 'مرحبا'],
        [{ text: '?', operation: 'decode' }, null],
    ],
    'hex-to-rgb-converter': [
        [{ hex: '#4080FF' }, 'rgb(64, 128, 255)'],
        [{ hex: '#abc' }, 'rgb(170, 187, 204)'],
        [{ hex: '#abcd' }, null],
    ],
    'css-box-shadow-generator': [
        [{ x: 0, y: 12, blur: 30, spread: -8, color: '#0F172A' }, 'box-shadow: 0px 12px 30px -8px #0F172A;'],
        [{ x: -4, y: 2, blur: 0, spread: 0, color: '#abc' }, 'box-shadow: -4px 2px 0px 0px #AABBCC;'],
    ],
    'css-border-radius-generator': [
        [{ topLeft: 24, topRight: 8, bottomRight: 0, bottomLeft: 16 }, 'border-radius: 24px 8px 0px 16px;'],
        [{ topLeft: 0, topRight: 0, bottomRight: 12, bottomLeft: 12 }, 'border-radius: 0px 0px 12px 12px;'],
    ],
    'css-px-rem-converter': [
        [{ value: 24, rootSize: 16, direction: 'px-to-rem' }, '1.5rem'],
        [{ value: 1.5, rootSize: 20, direction: 'rem-to-px' }, '30px'],
    ],
    'line-number-adder': [
        [{ text: 'First\n\nThird', startAt: 3, separator: '. ' }, '3. First\n4. \n5. Third'],
        [{ text: 'Hi\r\nBye', startAt: 0, separator: ': ' }, '0: Hi\r\n1: Bye'],
    ],
    'whitespace-cleaner': [
        [{ text: '  A   B\n\n\n C  ' }, 'A B\n\nC'],
        [{ text: ' A\tB \n C\t ' }, 'A B\nC'],
    ],
    'color-blender': [
        [{ first: '#000000', second: '#ffffff', amount: 50 }, '#808080'],
        [{ first: '#ff0000', second: '#0000ff', amount: 25 }, '#BF0040'],
    ],
};

for (const [id, examples] of Object.entries(cases)) {
    const { calculate } = getToolDefinition(id);
    for (const locale of ['ar', 'en']) {
        for (const [input, expected] of examples) {
            if (expected === null) assert.throws(() => calculate(input, locale), id);
            else assert.equal(calculate(input, locale).value, expected, `${id}/${locale}`);
        }
    }
}
console.log('text and CSS guide examples verified in Arabic and English');

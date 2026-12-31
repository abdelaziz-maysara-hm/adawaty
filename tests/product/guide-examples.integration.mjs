import assert from 'node:assert/strict';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

const examples = {
    'gpa-calculator': [
        [{ count: 2, scale: 4, grade1: 4, credits1: 3, grade2: 3, credits2: 1 }, '3.75', '15'],
        [{ count: 2, scale: 5, grade1: 5, credits1: 3, grade2: 4, credits2: 2 }, '4.60', '23'],
        [{ count: 1, scale: 4, grade1: 0, credits1: 0.5, grade2: 4, credits2: 3 }, '0.00', '0.5'],
    ],
    'cumulative-gpa-calculator': [
        [{ count: 2, gpa1: 3, credits1: 60, gpa2: 4, credits2: 15 }, '3.20', '240'],
        [{ count: 2, scale: 5, gpa1: 4, credits1: 15, gpa2: 4.5, credits2: 15 }, '4.25', '127.5'],
        [{ count: 2, gpa1: 3.10, credits1: 3, gpa2: 3.11, credits2: 3 }, '3.11', '6'],
    ],
    'percentage-to-gpa-calculator': [
        [{ percentage: 87 }, '3.3', '90%'], [{ percentage: 86.99 }, '3.0', '0.01'],
        [{ percentage: 93 }, '4.0', '93%'], [{ percentage: 59 }, '0.0', '60%'],
    ],
    'cost-per-click-calculator': [[{ cost: 500, clicks: 1000 }, '0.5', '50'], [{ cost: 90, clicks: 60 }, '1.5', '150']],
    'cost-per-thousand-impressions-calculator': [[{ cost: 1000, impressions: 250000 }, '4', '40'], [{ cost: 12, impressions: 600 }, '20', '200']],
    'click-through-rate-calculator': [[{ clicks: 3, impressions: 47 }, '6.383%', '63.8298'], [{ clicks: 25, impressions: 1000 }, '2.5%', '25'], [{ clicks: 0, impressions: 50 }, '0%', '0']],
    'ecommerce-conversion-rate-calculator': [[{ conversions: 250, visitors: 10000 }, '2.5%', '25'], [{ conversions: 1, visitors: 50000 }, '0.002%', '0.02']],
    'return-on-ad-spend-calculator': [[{ revenue: 20000, spend: 5000 }, '4x', '15,000'], [{ revenue: 800, spend: 1000 }, '0.8x', '-200']],
    'break-even-roas-calculator': [[{ margin: 40 }, '2.5x', '250'], [{ margin: 25 }, '4x', '400']],
};
for (const language of ['ar', 'en']) {
    for (const [id, cases] of Object.entries(examples)) {
        for (const [values, expected, detail] of cases) {
            const output = getToolDefinition(id).calculate(values, language);
            assert.equal(output.value, expected, id);
            assert.ok(output.details.includes(detail), id + ' ' + output.details);
        }
    }
    for (const [id, invalid] of [
        ['gpa-calculator', { count: 1, grade1: 5, credits1: 1, scale: 4 }],
        ['cumulative-gpa-calculator', { count: 1, gpa1: 4, credits1: 0 }],
        ['click-through-rate-calculator', { clicks: 2, impressions: 1 }],
        ['ecommerce-conversion-rate-calculator', { visitors: 5, conversions: 6 }],
    ]) assert.throws(() => getToolDefinition(id).calculate(invalid, language));
    await assert.rejects(getToolDefinition('audio-looper').process({ times: 2.5 }, language), /2.*50/);
    await assert.rejects(getToolDefinition('audio-merger').process({ audioFiles: [] }, language), /ملفين|two/);
}

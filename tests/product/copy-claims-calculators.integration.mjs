import assert from 'node:assert/strict';

import { getToolDefinition } from '../../src/product/tool-definitions.js';

// The worked examples on the shipping, electricity and business-days pages (0.5.166 copy).
const shipping = getToolDefinition('shipping-dimensional-weight-calculator');
assert.equal(shipping.calculate({ length: 40, width: 30, height: 20, divisor: 5000 }, 'en').value, '4.8 kg');
assert.equal(shipping.calculate({ length: 50, width: 40, height: 30, divisor: 6000 }, 'en').value, '10 kg');
assert.equal(shipping.calculate({ length: 35, width: 25, height: 15, divisor: 5000 }, 'en').value, '2.63 kg');

const electricity = getToolDefinition('electricity-cost-calculator');
const bill = electricity.calculate({ watts: 1500, hours: 4, days: 30, rate: 1.5 }, 'en');
assert.equal(bill.value, '270');
assert.equal(bill.details, '180 kWh consumed');
assert.equal(electricity.calculate({ watts: 100, hours: 24, days: 366, rate: 1 }, 'en').details, '878.4 kWh consumed');
assert.match(electricity.calculate({ watts: 1500, hours: 4, days: 30, rate: 1.5 }, 'ar').details, /^الاستهلاك 180 kWh$/, 'the Arabic page does not show an English sentence');

const business = getToolDefinition('business-days-calculator');
assert.equal(business.calculate({ startDate: '2026-12-01', endDate: '2026-12-31' }, 'en').value, '23 business days');
assert.equal(business.calculate({ startDate: '2026-12-31', endDate: '2026-12-01' }, 'en').value, '23 business days', 'reversed dates are swapped');
assert.equal(business.calculate({ startDate: '2026-12-04', endDate: '2026-12-05' }, 'en').value, '1 business day');
assert.equal(business.calculate({ startDate: '2026-12-05', endDate: '2026-12-06' }, 'en').value, '0 business days', 'a Saturday and a Sunday');
assert.equal(business.calculate({ startDate: '2026-12-04', endDate: '2026-12-05' }, 'ar').value, '1 يوم عمل');

console.log('calculator copy examples: shipping, electricity and business days match their pages.');


const practical = {
    'inverse-trigonometric-calculator': [
        [{ value: 0.5, function: 'asin' }, '30°'],
        [{ value: 0.5, function: 'acos' }, '60°'],
        [{ value: 2, function: 'atan' }, '63.434949°'],
        [{ value: 2, function: 'asin' }, null],
    ],
    'lead-conversion-rate-calculator': [
        [{ customers: 80, leads: 1000 }, '8%'],
        [{ customers: 3, leads: 12 }, '25%'],
        [{ customers: 13, leads: 12 }, null],
    ],
    'triangle-inradius-calculator': [
        [{ a: 3, b: 4, c: 5 }, '1'],
        [{ a: 6, b: 8, c: 10 }, '2'],
        [{ a: 1, b: 2, c: 3 }, null],
    ],
    'url-normalizer': [
        [{ url: ' HTTPS://Example.COM:443/path?z=2&a=1#top ' }, 'https://example.com/path?a=1&z=2'],
        [{ url: 'https://example.com/?tag=z&b=2&tag=a' }, 'https://example.com/?b=2&tag=z&tag=a'],
        [{ url: '/path?x=1' }, null],
    ],
    'email-click-rate-calculator': [
        [{ clicks: 350, delivered: 10000 }, '3.5%'],
        [{ clicks: 8, delivered: 200 }, '4%'],
        [{ clicks: 11, delivered: 10 }, null],
    ],
};
for (const [id, examples] of Object.entries(practical)) {
    const { calculate } = getToolDefinition(id);
    for (const language of ['ar', 'en']) {
        for (const [input, expected] of examples) {
            if (expected === null) assert.throws(() => calculate(input, language), id);
            else assert.equal(calculate(input, language).value, expected, `${id}/${language}`);
        }
    }
}

console.log("practical guide examples agree in both languages");

// END OF FILE

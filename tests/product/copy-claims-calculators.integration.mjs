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

// END OF FILE

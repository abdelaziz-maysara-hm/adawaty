import assert from 'node:assert/strict';
import { isWeakPin, securityEncodingToolDefinitions } from '../../src/product/definitions/security-encoding-extra-tools.js';

for (const weak of ['111', '1111', '000000', '1212', '123123', '1234', '4321', '0123', '7890', '0987', '123456', '9876543210']) {
    assert.equal(isWeakPin(weak), true, `${weak} should be weak`);
}
for (const fine of ['121', '1357', '1122', '2580', '8372', '123124', '135790']) {
    assert.equal(isWeakPin(fine), false, `${fine} should be allowed`);
}

const tool = securityEncodingToolDefinitions['pin-generator'];
assert.deepEqual(tool.inputs.map((input) => input.id), ['length', 'weak']);
assert.equal(tool.inputs[1].options[0].value, 'allow', 'the default stays purely random');

// Filter on: no weak PIN for any length, and digits stay evenly spread.
const counts = Array(10).fill(0);
for (const length of [3, 4, 6, 12]) {
    for (let index = 0; index < 1500; index += 1) {
        const { value } = tool.calculate({ length, weak: 'avoid' }, 'en');
        assert.match(value, new RegExp(`^\\d{${length}}$`));
        assert.equal(isWeakPin(value), false, `filtered PIN ${value} is weak`);
        if (length === 12) for (const digit of value) counts[digit] += 1;
    }
}
const mean = counts.reduce((a, b) => a + b, 0) / 10;
assert.ok(counts.every((count) => Math.abs(count - mean) < mean * 0.08), `digits uneven: ${counts}`);

// Filter off: plain PINs of the right length, no details text.
const plain = tool.calculate({ length: 5, weak: 'allow' }, 'en');
assert.match(plain.value, /^\d{5}$/);
assert.equal(plain.details, '');
console.log('PIN generator: weak-pattern filter and even digit spread verified.');

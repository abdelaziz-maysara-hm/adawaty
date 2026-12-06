import assert from 'node:assert/strict';

import { parseDelimited } from '../../src/product/definitions/list-data-tools.js';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

// A text that ends with a line break has no extra empty row after its last row.
assert.deepEqual(parseDelimited('a,b\n1,2\n', ','), [['a', 'b'], ['1', '2']]);
assert.deepEqual(parseDelimited('a,b\r\n1,2\r\n', ','), [['a', 'b'], ['1', '2']]);
assert.deepEqual(parseDelimited('a,b\n1,2', ','), [['a', 'b'], ['1', '2']]);
assert.deepEqual(parseDelimited('', ','), []);
// A blank line in the middle is still a row (one empty field); a quoted empty last field is kept.
assert.deepEqual(parseDelimited('a\n\nb\n', ','), [['a'], [''], ['b']]);
assert.deepEqual(parseDelimited('a,""', ','), [['a', '']]);
assert.deepEqual(parseDelimited('""', ','), [['']]);
assert.deepEqual(parseDelimited('"x\ny",z\n', ','), [['x\ny', 'z']]);
assert.deepEqual(parseDelimited('a,b,\n', ','), [['a', 'b', '']]);
assert.throws(() => parseDelimited('a,"b', ','), /unclosed/);

// csv-file-to-json-converter: no empty object for the final line break or for blank lines.
const tool = getToolDefinition('csv-file-to-json-converter');
const result = await tool.process({
    file: new File(['name,age\nAda,36\n\nBob,41\n'], 'people.csv'),
    delimiter: ',',
}, 'en');
assert.deepEqual(JSON.parse(await result.download.blob.text()), [
    { name: 'Ada', age: '36' },
    { name: 'Bob', age: '41' },
]);
assert.equal(result.download.filename, 'people.csv.json');

console.log('csv parsing: no phantom row after a final line break; csv-file-to-json-converter skips blank lines.');

// END OF FILE

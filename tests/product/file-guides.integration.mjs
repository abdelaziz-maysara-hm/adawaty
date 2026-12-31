import assert from 'node:assert/strict';
import { pageIndices, normalizePageText } from '../../src/product/definitions/pdf-page-choices.js';
import { officeSizeResult } from '../../src/product/definitions/office-size-result.js';
import { iconBox, iconFile } from '../../src/product/definitions/icon-pack.js';

assert.equal(normalizePageText('۵،٤–٢'), '5,4-2');
assert.deepEqual(pageIndices('٥،٢-٣،٢', 5, 'ar'), [4, 1, 2]);
assert.deepEqual(pageIndices('٣–١،٥،٣', 5, 'ar', true), [2, 1, 0, 4, 2]);
assert.deepEqual(pageIndices('الكل', 3, 'ar'), [0, 1, 2]);
for (const value of ['0', '3-1', '1,,3', '6', '']) assert.throws(() => pageIndices(value, 5, 'ar'), /[ا-ي]/);
assert.throws(() => pageIndices('1-9999,1-9999', 9999, 'en', true), /repeated/);

for (const lang of ['ar', 'en']) {
    for (const extension of ['pptx', 'xlsx', 'docx']) {
        const file = new File(['original'], 'sample.' + extension);
        for (const contents of ['original', 'even bigger']) {
            const unchanged = officeSizeResult(file, new Blob([contents]), 1, lang);
            assert.equal(unchanged.download.blob, file);
            assert.equal(unchanged.download.filename, file.name);
        }
        const smaller = officeSizeResult(file, new Blob(['tiny']), 1, lang);
        assert.equal(smaller.download.filename, 'sample-compressed.' + extension);
        assert.match(smaller.value, /50\.0%/);
    }
}
assert.deepEqual(iconBox(640, 320, 32, false), [0, 8, 32, 16]);
assert.deepEqual(iconBox(640, 320, 32, true), [-16, 0, 64, 32]);
const bytes = new DataView(await iconFile([16, 32, 48].map(size => ({ size, blob: new Blob(['abc']) }))).arrayBuffer());
assert.equal(bytes.getUint16(4, true), 3);
for (const i of [0, 1, 2]) assert.equal(bytes.getUint32(6 + 16 * i + 12, true), 54 + 3 * i);

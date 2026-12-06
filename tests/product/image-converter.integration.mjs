import assert from 'node:assert/strict';

import { ACCEPT, SOURCE_FORMATS, TARGET_FORMATS, detectSourceFormat } from '../../src/product/image-conversion.js';
import { encodeBmp } from '../../src/product/image-processing.js';
import { TOOL_REDIRECTS } from '../../worker/tool-redirects.js';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

/**
 * image-format-converter replaced 13 single-pair converters (0.5.165). Every
 * pair that page set offered must still be possible on the merged page: the
 * source format has to be accepted by the file input and recognised, and the
 * target has to be an output choice. The real-browser pass over every pair lives
 * in scripts/tool-smoke/image-converter-matrix.mjs.
 */
const PREVIOUS_PAIRS = Object.freeze({
    'png-to-jpg-converter': ['image.png', 'jpg'],
    'jpg-to-png-converter': ['photo.jpg', 'png'],
    'webp-to-jpg-converter': ['image.webp', 'jpg'],
    'webp-to-png-converter': ['image.webp', 'png'],
    'png-to-webp-converter': ['image.png', 'webp'],
    'jpg-to-webp-converter': ['photo.jpeg', 'webp'],
    'avif-to-jpg-converter': ['photo.avif', 'jpg'],
    'avif-to-png-converter': ['photo.avif', 'png'],
    'jfif-to-jpg-converter': ['photo.jfif', 'jpg'],
    'bmp-to-jpg-converter': ['image.bmp', 'jpg'],
    'bmp-to-png-converter': ['image.bmp', 'png'],
    'tiff-to-jpg-converter': ['scan.tiff', 'jpg'],
    'tiff-to-png-converter': ['scan.tif', 'png'],
});

assert.deepEqual(Object.keys(PREVIOUS_PAIRS).sort(), Object.keys(TOOL_REDIRECTS).filter((id) => TOOL_REDIRECTS[id] === 'image-format-converter').sort(), 'every merged converter has a redirect and a pair check');

const definition = getToolDefinition('image-format-converter');
assert.ok(definition, 'image-format-converter must exist');
const [fileInput, targetInput, qualityInput] = definition.inputs;
assert.equal(fileInput.type, 'file');
assert.equal(fileInput.accept, ACCEPT);
assert.equal(targetInput.id, 'target');
assert.deepEqual(targetInput.options.map((option) => option.value), ['jpg', 'png', 'webp', 'bmp', 'gif']);
assert.equal(qualityInput.id, 'quality');

for (const [oldId, [fileName, target]] of Object.entries(PREVIOUS_PAIRS)) {
    const source = detectSourceFormat({ name: fileName, type: '' });
    assert.ok(source, `${oldId}: ${fileName} must be recognised`);
    const extension = fileName.split('.').pop();
    assert.ok(SOURCE_FORMATS[source].extensions.includes(extension), `${oldId}: .${extension} belongs to ${source}`);
    assert.ok(ACCEPT.split(',').includes(`.${extension}`), `${oldId}: the file input must accept .${extension}`);
    assert.ok(targetInput.options.some((option) => option.value === target), `${oldId}: ${target} must be an output choice`);
    assert.ok(TARGET_FORMATS[target]);
}

// Detection: extension wins, then MIME type, and unknown files are refused.
assert.equal(detectSourceFormat({ name: 'a.JPG', type: 'image/jpeg' }), 'jpg');
assert.equal(detectSourceFormat({ name: 'a.jfif', type: '' }), 'jpg');
assert.equal(detectSourceFormat({ name: 'a.tif', type: 'image/tiff' }), 'tiff');
assert.equal(detectSourceFormat({ name: 'download', type: 'image/webp' }), 'webp');
assert.equal(detectSourceFormat({ name: 'download', type: 'image/x-ms-bmp' }), 'bmp');
assert.equal(detectSourceFormat({ name: 'doc.pdf', type: 'application/pdf' }), null);
assert.equal(detectSourceFormat({ name: 'icon.svg', type: 'image/svg+xml' }), null);

// BMP writer: browsers cannot encode BMP, so the file is written by hand.
{
    // 3 x 2 image: row 0 = red, green, blue; row 1 = white, black, half-transparent red.
    const rgba = new Uint8ClampedArray([
        255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255,
        255, 255, 255, 255, 0, 0, 0, 255, 255, 0, 0, 0,
    ]);
    const bytes = encodeBmp(rgba, 3, 2);
    const view = new DataView(bytes.buffer);
    assert.equal(String.fromCharCode(bytes[0], bytes[1]), 'BM');
    assert.equal(view.getUint32(2, true), bytes.length, 'file size field');
    assert.equal(bytes.length, 54 + 12 * 2, 'a 3 px row is 9 bytes padded to 12');
    assert.equal(view.getUint32(10, true), 54, 'pixel data offset');
    assert.equal(view.getInt32(18, true), 3, 'width');
    assert.equal(view.getInt32(22, true), 2, 'height (bottom-up)');
    assert.equal(view.getUint16(28, true), 24, 'bits per pixel');
    // Bottom row is stored first, as B, G, R.
    assert.deepEqual([...bytes.slice(54, 63)], [255, 255, 255, 0, 0, 0, 255, 255, 255], 'white, black, fully transparent red -> white');
    assert.deepEqual([...bytes.slice(66, 75)], [0, 0, 255, 0, 255, 0, 255, 0, 0], 'red, green, blue');
}

console.log(`Image converter contract verified: ${Object.keys(PREVIOUS_PAIRS).length} previous pairs covered, BMP writer checked.`);

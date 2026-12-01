import assert from 'node:assert/strict';
import { setWebmDuration } from '../../src/product/webm-duration.js';

// Minimal live-recording layout: EBML header, Segment with unknown size,
// Info (TimecodeScale only, no Duration), then a Tracks placeholder.
const ebmlHeader = [0x1a, 0x45, 0xdf, 0xa3, 0x84, 0x42, 0x82, 0x81, 0x77];
const timecodeScale = [0x2a, 0xd7, 0xb1, 0x83, 0x0f, 0x42, 0x40]; // 1,000,000
const infoElement = [0x15, 0x49, 0xa9, 0x66, 0x80 | timecodeScale.length, ...timecodeScale];
const tracks = [0x16, 0x54, 0xae, 0x6b, 0x81, 0x00];
const segment = [0x18, 0x53, 0x80, 0x67, 0x01, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, ...infoElement, ...tracks];
const input = new Uint8Array([...ebmlHeader, ...segment]);

const output = setWebmDuration(input, 4321.5);
assert.notEqual(output, input, 'the file should be patched');
const durationAt = output.findIndex((byte, i) => byte === 0x44 && output[i + 1] === 0x89 && output[i + 2] === 0x88);
assert.ok(durationAt > 0, 'Duration element added');
const duration = new DataView(output.buffer, output.byteOffset + durationAt + 3, 8).getFloat64(0);
assert.equal(duration, 4321.5);
assert.deepEqual([...output.subarray(output.length - tracks.length)], tracks, 'data after Info is untouched');

// Running it again replaces the Duration instead of adding a second one.
const again = setWebmDuration(output, 1000);
const count = again.reduce((n, byte, i) => n + (byte === 0x44 && again[i + 1] === 0x89 && again[i + 2] === 0x88 ? 1 : 0), 0);
assert.equal(count, 1);

// Non-WebM bytes and files with a SeekHead are left alone.
const notWebm = new Uint8Array([1, 2, 3, 4]);
assert.equal(setWebmDuration(notWebm, 1000), notWebm);
const withSeekHead = new Uint8Array([...ebmlHeader, 0x18, 0x53, 0x80, 0x67, 0x01, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0x11, 0x4d, 0x9b, 0x74, 0x80, ...infoElement]);
assert.equal(setWebmDuration(withSeekHead, 1000), withSeekHead);

console.log('webm-duration: Duration added/replaced in recorder WebM output, other files untouched.');

import assert from 'node:assert/strict';
import { frameBox } from '../../src/product/definitions/image-framing.js';
import { cueParts } from '../../src/product/definitions/video-cues.js';
import { documentXmlToText } from '../../src/product/definitions/office-utility-tools.js';
import { slidesToText } from '../../src/product/definitions/data-document-converters.js';
import { getToolDefinition } from '../../src/product/tool-definitions.js';
import { seekVideo } from '../../src/product/video-processing.js';

assert.deepEqual(frameBox(640, 320, 1080, 1920, 'contain'), [0, 690, 1080, 540]);
assert.deepEqual(frameBox(640, 320, 1080, 1920, 'cover'), [-1380, 0, 3840, 1920]);
assert.deepEqual(frameBox(320, 640, 320, 240, 'contain'), [100, 0, 120, 240]);
for (const id of ['photo-strip', 'image-contact-sheet', 'image-collage-maker', 'social-media-image-resizer', 'social-media-image-pack']) {
    const inputs = getToolDefinition(id).inputs;
    assert.deepEqual(inputs.find(field => field.id === 'framing').options.map(o => o.value), ['cover', 'contain']);
    if (inputs[0].multiple) assert.equal(inputs[0].reorderable, true);
}
const xml = '<w:p><w:r><w:t>أدواتي</w:t><w:tab/><w:t>Chapter 1</w:t><w:br/><w:t>First &amp; second</w:t></w:r></w:p><w:p><w:r><w:t>نهاية</w:t></w:r></w:p>';
assert.equal(documentXmlToText(xml), 'أدواتي\tChapter 1\nFirst & second\n\nنهاية');
assert.equal(slidesToText([['عنوان'], ['Text']], 'ar'), '--- شريحة 1 ---\nعنوان\n\n--- شريحة 2 ---\nText');
assert.deepEqual(cueParts(62.37), [1, 2.3]);
assert.deepEqual(cueParts(59.99), [0, 59.9]);
assert.deepEqual(cueParts(60), [1, 0]);
const video = Object.assign(new EventTarget(), { currentTime: 0, duration: 4, readyState: 1, seeking: false });
let ready = false;
const first = seekVideo(video, 0).then(() => { ready = true; });
await Promise.resolve();
assert.equal(ready, false);
video.readyState = 2;
video.dispatchEvent(new Event('loadeddata'));
await first;
assert.ok(ready);
const cold = Object.assign(new EventTarget(), { currentTime: 0, duration: 4, readyState: 1, seeking: false });
let frameCallback;
cold.requestVideoFrameCallback = fn => { frameCallback = fn; return 1; };
let done = false;
const seek = seekVideo(cold, 2.3).then(() => { done = true; });
assert.equal(cold.currentTime, 0);
cold.readyState = 2;
cold.dispatchEvent(new Event('loadeddata'));
await Promise.resolve();
assert.equal(cold.currentTime, 2.3);
cold.dispatchEvent(new Event('seeked'));
await Promise.resolve();
assert.equal(done, false);
frameCallback();
await seek;
assert.ok(done);

// A metadata event at time zero must not bypass the first presentation.
const { loadVideo } = await import('../../src/product/video-processing.js');
let present;
const element = Object.assign(new EventTarget(), {
    currentTime: 0, duration: 4, readyState: 2, videoWidth: 320, videoHeight: 180,
    requestVideoFrameCallback(fn) { present = fn; return 42; },
});
Object.defineProperty(element, 'src', { set() {
    assert.equal(typeof present, 'function');
    this.onloadedmetadata();
} });
const originalDocument = globalThis.document;
globalThis.document = { createElement: () => element };
try {
    const sample = new File(['0000ftypisom0000'], 'sample.mp4', { type: 'video/mp4' });
    const loaded = await loadVideo(sample);
    try {
        let drawn = false;
        const waiting = seekVideo(loaded.video, 0).then(() => { drawn = true; });
        await new Promise(resolve => setImmediate(resolve));
        assert.equal(drawn, false);
        present();
        await waiting;
        assert.equal(drawn, true);
    } finally {
        URL.revokeObjectURL(loaded.url);
    }
} finally {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
}

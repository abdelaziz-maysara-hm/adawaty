import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { isMostlyNonLatin } from '../../src/product/grammar-checker/quick-engine.js';

// The quick mode (Harper, English only, no GPU) must not run on Arabic text,
// where it could only produce nonsense "corrections".
assert.equal(isMostlyNonLatin('هذا نص عربي فيه بعض الأخطاء'), true);
assert.equal(isMostlyNonLatin('This is an English sentence.'), false);
assert.equal(isMostlyNonLatin('This English text mentions القاهرة once.'), false);

const engine = await readFile(new URL('../../src/product/grammar-checker/quick-engine.js', import.meta.url), 'utf8');
assert.match(engine, /harper\.js@\d+\.\d+\.\d+/, 'the Harper version is pinned');

for (const page of ['../../tools/grammar-checker/index.html', '../../en/tools/grammar-checker/index.html']) {
    const html = await readFile(new URL(page, import.meta.url), 'utf8');
    assert.match(html, /id="gc-mode-ai"[^>]*checked/, 'the AI mode stays the default where WebGPU works');
    assert.ok(html.includes('id="gc-mode-quick"'), 'the no-GPU quick mode is offered');
    assert.ok(html.includes('id="gc-issues"'), 'the list of applied fixes is shown');
}

const app = await readFile(new URL('../../src/product/grammar-checker-app.js', import.meta.url), 'utf8');
assert.match(app, /hasWebGPUAdapter\(\)/, 'a real GPU adapter is checked, not just navigator.gpu');

console.log('Grammar checker quick mode: English-only guard, pinned engine, and page wiring verified.');

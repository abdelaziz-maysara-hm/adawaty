import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseJsonc } from 'jsonc-parser';

/**
 * Cloud-mode copy must stay accurate (optional, consent, free daily allowance,
 * fallback, no stored content or IPs), and unknown URLs must have a real 404
 * page configured — not the generic "nothing ever leaves the device" answer
 * that became false once those tools gained an optional cloud engine.
 */

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(currentDir, '../..');
const read = (relative) => readFile(path.join(root, relative), 'utf8');

const CLOUD_TOOLS = Object.freeze([
    'grammar-checker',
    'text-summarizer',
    'image-to-text-ocr',
    'scanned-pdf-ocr',
    'scanned-pdf-to-word-ocr',
    'pdf-translate',
    'speech-to-text',
]);

const FALSE_PRIVACY = /ملف? لا يغادر جهازك أبدًا ولا يُرسل لأي خادم|never leaves your device or gets sent to any server/;

{
    const config = parseJsonc(await read('wrangler.jsonc'), [], { allowTrailingComma: true });
    assert.equal(config.assets?.not_found_handling, '404-page');
    // The Worker runs first for /api/* and for the retired converter paths it redirects (worker/tool-redirects.js).
    assert.equal(config.assets?.run_worker_first?.[0], '/api/*');
    assert.ok(config.assets.run_worker_first.every((pattern) => pattern === '/api/*' || /^\/(?:en\/)?tools\/[a-z0-9*-]+\*$/.test(pattern)));
}

{
    const html = await read('404.html');
    assert.match(html, /name="robots" content="noindex/);
    assert.match(html, /href="\/src\/css\/site\.css/);
    assert.match(html, /href="\/favicon\.svg"/);
    assert.match(html, /id="notfound-search"/);
    assert.match(html, /action="\/all-tools\/"/);
    assert.match(html, /name="q"/);
    assert.match(html, /data-copy="ar">الصفحة غير موجودة</);
    assert.match(html, /data-copy="en">Page not found</);
    assert.match(html, /data-copy="ar">أدوات شائعة</);
    assert.match(html, /data-copy="en">Popular tools</);
    for (const id of ['pdf-to-word-converter', 'image-compressor', 'grammar-checker', 'speech-to-text']) {
        assert.ok(html.includes(`data-tool="${id}"`), `404 page should link to ${id}`);
    }
    assert.doesNotMatch(html, /مش لاقيين/, '404 copy should be formal Arabic');
}

for (const id of CLOUD_TOOLS) {
    for (const relative of [`tools/${id}/index.html`, `en/tools/${id}/index.html`]) {
        const html = await read(relative);
        assert.doesNotMatch(html, FALSE_PRIVACY, `${relative} must not claim that nothing is ever sent to a server`);
        assert.match(html, /Cloudflare Workers AI/, `${relative} should name Cloudflare Workers AI`);
        assert.match(html, /حد مجاني يومي|free daily (allowance|limit)/i, `${relative} should mention the free daily allowance`);
    }
}

{
    const grammarAr = await read('tools/grammar-checker/index.html');
    const grammarEn = await read('en/tools/grammar-checker/index.html');
    assert.match(grammarAr, /بعد أن توافق في نافذة التأكيد/);
    assert.match(grammarAr, /لا نخزّن النص ولا عنوان بروتوكول الإنترنت/);
    assert.match(grammarAr, /من دون الحاجة إلى كارت شاشة|من دون كارت شاشة/);
    assert.match(grammarAr, /الفحص السريع داخل المتصفح للنصوص الإنجليزية/);
    assert.match(grammarEn, /only after you confirm|only after you agree/);
    assert.match(grammarEn, /don't store the text or your IP address/);
    assert.match(grammarEn, /without a GPU/);
    assert.match(grammarEn, /falls back to the quick in-browser check|then uses the quick in-browser check/);
}

{
    const sumAr = await read('tools/text-summarizer/index.html');
    const sumEn = await read('en/tools/text-summarizer/index.html');
    assert.match(sumAr, /بعد أن توافق في نافذة التأكيد/);
    assert.match(sumAr, /لا نخزّن النص ولا عنوان بروتوكول الإنترنت/);
    assert.match(sumAr, /يُنشأ ملخص سريع داخل متصفحك/);
    assert.match(sumEn, /only after you confirm/);
    assert.match(sumEn, /don't store the text or your IP address/);
    assert.match(sumEn, /quick summary is made in your browser instead/);
    assert.doesNotMatch(sumAr, /بيتبع[ت]|بيحمّل|ليه أول/);
}

console.log('Cloud-mode copy and the 404 page configuration checked.');

// END OF FILE

import assert from 'node:assert/strict';
import { gunzipSync, gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

const repeated = new File(['zebra\r\npear\r\nzebra\r\nPear\r\npear'], 'repeated.txt', { type: 'text/plain' });
const note = new File(['Hello, عربى\n'.repeat(32)], 'note.txt', { type: 'text/plain' });
const bytes = Buffer.from(await note.arrayBuffer());
const options = (id) => getToolDefinition(id).process;
for (const lang of ['ar', 'en']) {
    const clean = await options('text-file-duplicate-line-remover')({ file: repeated }, lang);
    assert.equal(clean.download.filename, 'unique-repeated.txt');
    assert.equal(await clean.download.blob.text(), 'zebra\npear\nPear');
    const gzip = await options('gzip-file-compressor')({ file: note }, lang);
    assert.equal(gzip.download.filename, 'note.txt.gz');
    assert.deepEqual(gunzipSync(Buffer.from(await gzip.download.blob.arrayBuffer())), bytes);
    const archive = new File([gzipSync(bytes)], 'note.txt.gz', { type: 'application/gzip' });
    const decompressed = await options('gzip-file-decompressor')({ file: archive, filename: 'restored.txt' }, lang);
    assert.equal(decompressed.download.filename, 'restored.txt');
    assert.deepEqual(Buffer.from(await decompressed.download.blob.arrayBuffer()), bytes);

    const manifest = await options('multi-file-sha256-manifest')({ files: [repeated, note] }, lang);
    assert.equal(manifest.download.filename, 'adawaty-sha256-manifest.json');
    const parsed = JSON.parse(await manifest.download.blob.text());
    assert.equal(parsed.algorithm, 'SHA-256');
    assert.deepEqual(parsed.files.map(entry => entry.name), [repeated.name, note.name]);
    for (const [file, entry] of [[repeated, parsed.files[0]], [note, parsed.files[1]]]) {
        const digest = createHash('sha256').update(Buffer.from(await file.arrayBuffer())).digest('hex');
        assert.equal(entry.sha256, digest);
        assert.equal(entry.size, file.size);
    }
    await assert.rejects(() => options('gzip-file-decompressor')({ file: note, filename: 'bad.txt' }, lang));
}
console.log('file guide claims verified in both languages by comparing downloaded bytes');

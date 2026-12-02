/**
 * Writes the per-tool results table of docs/TOOL-STATUS.md from the last
 * smoke run (.tool-smoke/results.json). Only the part between the
 * <!-- tool-table:start --> and <!-- tool-table:end --> markers is replaced;
 * the rest of the document is written by hand.
 *
 *   npm run test:smoke && node scripts/tool-smoke/write-status.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const results = JSON.parse(readFileSync(path.join(root, '.tool-smoke/results.json'), 'utf8'));
const overrides = JSON.parse(readFileSync(path.join(here, 'overrides.json'), 'utf8'));
const docPath = path.join(root, 'docs/TOOL-STATUS.md');

const AD_HOSTS = /googlesyndication|googletagmanager|google-analytics|doubleclick|adtrafficquality|fundingchoices/;
const CUSTOM = { 'background-remover': 'image', 'replace-background': 'image', 'photo-editor': 'image', 'website-builder': 'developer', 'mic-test': 'audio', 'text-summarizer': 'text', 'grammar-checker': 'text' };

function engine(record) {
    const hosts = (record.hosts ?? []).filter((host) => !AD_HOSTS.test(host));
    const api = record.api ?? [];
    const parts = [];
    // /api/ai/* routes are only called when the visitor picks a cloud mode.
    if (api.length) parts.push(api.map((route) => (route.startsWith('/api/ai/') ? `\`${route}\` (اختياري)` : `\`${route}\``)).join(' '));
    const external = hosts.filter((host) => !/cdn\.jsdelivr\.net|cdn\.sheetjs\.com/.test(host));
    const models = external.filter((host) => /(^|\.)(huggingface\.co|hf\.co)$/.test(host));
    const others = external.filter((host) => !models.includes(host));
    if (others.length) parts.push(others.join(', '));
    if (models.length) parts.push('نموذج من Hugging Face');
    if (hosts.some((host) => /cdn\.jsdelivr\.net|cdn\.sheetjs\.com/.test(host))) parts.push('مكتبة من CDN');
    return parts.length ? parts.join(' + ') : 'المتصفح فقط';
}

function check(id) {
    const { variants = [], ...main } = overrides[id] ?? {};
    const runs = [main, ...variants];
    const o = Object.assign({}, ...runs.map((run) => Object.fromEntries(Object.entries(run).filter(([, value]) => value))));
    const kinds = [];
    if (o.expect || o.expectFile) kinds.push('قيمة متوقعة');
    if (o.expectPages) kinds.push('عدد الصفحات');
    if (o.pdfPassword) kinds.push('كلمة السر');
    if (o.negative) kinds.push('رفض إدخال خاطئ');
    if (o.expectPdfText || o.forbidPdfText || o.forbidRawText) kinds.push('محتوى نص PDF');
    if (o.expectNotEncrypted) kinds.push('بدون تشفير');
    if (o.expectFormValues || o.expectNoFormFields) kinds.push('قيم النموذج');
    if (variants.length) kinds.push(`${runs.length} سيناريوهات`);
    return kinds.join('، ');
}

const label = { PASS: '✅ نجح', PARTIAL: '🟡 جزئي', FAIL: '❌ فشل', UNTESTED: '⚪ لم يُختبر' };
const rows = [];
for (const id of Object.keys(results).sort()) {
    const record = results[id];
    const tool = await getToolDefinition(id);
    const category = tool?.category ?? CUSTOM[id] ?? '';
    const output = record.download ? `${record.download.kind ?? record.download.ext} ${Math.max(1, Math.round((record.download.size ?? 0) / 1024))} KB` : (record.value ? 'نتيجة على الصفحة' : '');
    const note = record.status === 'PASS' ? check(id) : (record.reason ?? '').replace(/\|/g, '/').slice(0, 140);
    rows.push(`| \`${id}\` | ${category} | ${label[record.status] ?? record.status} | ${engine(record)} | ${output} | ${note} |`);
}
const counts = Object.values(results).reduce((acc, record) => ({ ...acc, [record.status]: (acc[record.status] ?? 0) + 1 }), {});
const table = [
    `آخر تشغيل: ${Object.keys(results).length} أداة — ${Object.entries(counts).map(([status, count]) => `${label[status] ?? status}: ${count}`).join('، ')}.`,
    '',
    '| الأداة | الفئة | النتيجة | أين تعمل | المخرج | فحص إضافي / السبب |',
    '|---|---|---|---|---|---|',
    ...rows,
].join('\n');

const doc = readFileSync(docPath, 'utf8');
const start = '<!-- tool-table:start -->';
const end = '<!-- tool-table:end -->';
if (!doc.includes(start) || !doc.includes(end)) throw new Error('docs/TOOL-STATUS.md is missing the table markers');
writeFileSync(docPath, `${doc.slice(0, doc.indexOf(start) + start.length)}\n${table}\n${doc.slice(doc.indexOf(end))}`);
console.log(`docs/TOOL-STATUS.md: ${rows.length} rows written.`);

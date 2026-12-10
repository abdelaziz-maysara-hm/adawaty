import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SEO_OVERRIDES } from '../../scripts/seo-overrides.mjs';

/**
 * SEO / language-URL contract: every page exists in Arabic (original URL) and
 * English (/en/…), each with a self-referencing canonical, reciprocal hreflang,
 * a unique title and description in its own language, valid structured data,
 * working internal links, and a sitemap that lists exactly those pages.
 */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const baseUrl = 'https://adawaty.tools';
const ARABIC = /[\u0600-\u06FF]/;

function collectPages() {
    const pages = [];
    const walk = (directory, prefix) => {
        for (const entry of readdirSync(directory)) {
            const full = path.join(directory, entry);
            if (statSync(full).isDirectory()) walk(full, `${prefix}${entry}/`);
            else if (entry === 'index.html') pages.push(prefix);
        }
    };
    pages.push('');
    for (const section of ['all-tools', 'categories', 'tools', 'best', 'about', 'privacy', 'terms', 'contact']) {
        walk(path.join(root, section), `${section}/`);
    }
    return pages;
}

const pagePaths = collectPages();
assert.ok(pagePaths.length >= 560, `expected at least 560 pages per language, found ${pagePaths.length}`);

function fileFor(pagePath, lang) {
    return path.join(root, lang === 'en' ? 'en' : '', pagePath, 'index.html');
}

// Count the emitted catalogue, not retired IDs or the underlying definitions.
const publishedTools = pagePaths.filter((pagePath) => /^tools\/[^/]+\/$/.test(pagePath)).length;
for (const lang of ['ar', 'en']) {
    const home = readFileSync(fileFor('', lang), 'utf8');
    const counts = [...home.matchAll(/data-catalog-count>(\d+)</g)].map((match) => Number(match[1]));
    assert.equal(counts.length, lang === 'ar' ? 5 : 3, `missing homepage catalogue count in ${lang}`);
    assert.ok(counts.every((count) => count === publishedTools), `stale homepage catalogue count in ${lang}`);
}

// Visitors should reach the relevant existing workflow before JavaScript runs.
for (const lang of ['ar', 'en']) {
    const textExtractor = readFileSync(fileFor('tools/pdf-text-extractor/', lang), 'utf8');
    const scannedOcr = readFileSync(fileFor('tools/scanned-pdf-ocr/', lang), 'utf8');
    assert.match(textExtractor, /href="\.\.\/\.\.\/tools\/scanned-pdf-ocr\/" data-scanned-pdf-alternative/);
    assert.match(scannedOcr, /href="\.\.\/\.\.\/tools\/pdf-text-extractor\/" data-selectable-pdf-alternative/);
}

function urlFor(pagePath, lang) {
    return lang === 'en' ? `${baseUrl}/en/${pagePath}` : `${baseUrl}/${pagePath}`;
}

function decode(value) {
    return value.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&');
}

function readHead(html) {
    const head = html.slice(0, html.indexOf('</head>'));
    const one = (pattern) => head.match(pattern)?.[1];
    return {
        head,
        htmlTag: html.match(/<html [^>]*>/)?.[0] ?? '',
        title: decode(one(/<title>([\s\S]*?)<\/title>/) ?? ''),
        description: decode(one(/<meta name="description" content="([^"]*)"/) ?? ''),
        canonical: head.match(/<link rel="canonical" href="([^"]*)"/g) ?? [],
        hreflang: Object.fromEntries([...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])),
        hreflangCount: [...head.matchAll(/<link rel="alternate" hreflang=/g)].length,
        jsonLd: [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])),
    };
}

const titles = { ar: new Map(), en: new Map() };
const descriptions = { ar: new Map(), en: new Map() };
const problems = [];
const note = (message) => problems.push(message);

for (const pagePath of pagePaths) {
    for (const lang of ['ar', 'en']) {
        const file = fileFor(pagePath, lang);
        const label = `${lang}:/${pagePath}`;
        if (!existsSync(file)) {
            note(`${label} is missing (${path.relative(root, file)})`);
            continue;
        }
        const html = readFileSync(file, 'utf8');
        const info = readHead(html);

        if (!info.htmlTag.includes(`lang="${lang}"`)) note(`${label}: <html> lang is not ${lang}`);
        if (!info.htmlTag.includes(`data-page-language="${lang}"`)) note(`${label}: missing data-page-language="${lang}"`);

        // canonical: exactly one, self-referencing, apex domain
        if (info.canonical.length !== 1) note(`${label}: expected one canonical, found ${info.canonical.length}`);
        const canonical = info.canonical[0]?.match(/href="([^"]*)"/)?.[1];
        if (canonical !== urlFor(pagePath, lang)) note(`${label}: canonical ${canonical} should be ${urlFor(pagePath, lang)}`);

        // hreflang: ar / en / x-default, identical on both language versions
        if (info.hreflangCount !== 3) note(`${label}: expected 3 hreflang links, found ${info.hreflangCount}`);
        if (info.hreflang.ar !== urlFor(pagePath, 'ar')) note(`${label}: hreflang ar is ${info.hreflang.ar}`);
        if (info.hreflang.en !== urlFor(pagePath, 'en')) note(`${label}: hreflang en is ${info.hreflang.en}`);
        if (info.hreflang['x-default'] !== urlFor(pagePath, 'ar')) note(`${label}: hreflang x-default is ${info.hreflang['x-default']}`);

        // no www host anywhere in the head
        if (/https?:\/\/www\.adawaty\.tools/.test(info.head)) note(`${label}: head still references www.adawaty.tools`);

        // title / description present, unique per language, in the page's own language
        if (!info.title) note(`${label}: empty <title>`);
        if (!info.description) note(`${label}: empty meta description`);
        if (info.title.length > 75) note(`${label}: title is ${info.title.length} characters`);
        if (lang === 'en') {
            if (info.description.length > 165) note(`${label}: description is ${info.description.length} characters`);
            if (ARABIC.test(info.title) || ARABIC.test(info.description)) note(`${label}: Arabic text in English title/description`);
        } else if (!ARABIC.test(info.title)) {
            note(`${label}: Arabic page title has no Arabic text`);
        }
        const seenTitle = titles[lang].get(info.title);
        if (seenTitle) note(`${label}: duplicate title with ${seenTitle}: ${info.title}`);
        titles[lang].set(info.title, label);
        const seenDescription = descriptions[lang].get(info.description);
        if (seenDescription) note(`${label}: duplicate description with ${seenDescription}`);
        descriptions[lang].set(info.description, label);

        // exactly one visible H1
        const h1Count = [...html.matchAll(/<h1[\s>]/g)].length;
        if (h1Count !== 1) note(`${label}: expected one <h1>, found ${h1Count}`);

        // English pages carry no Arabic copy blocks
        if (lang === 'en' && /<(?:span|div) data-copy="ar">/.test(html)) note(`${label}: English page still contains data-copy="ar" blocks`);

        // structured data
        if (info.jsonLd.length === 0) note(`${label}: no JSON-LD`);
        for (const block of info.jsonLd) {
            const raw = JSON.stringify(block);
            if (/https?:\/\/www\.adawaty\.tools/.test(raw)) note(`${label}: JSON-LD references www.adawaty.tools`);
            if (block['@type'] === 'BreadcrumbList') {
                if (!block.itemListElement?.length) note(`${label}: empty BreadcrumbList`);
                for (const item of block.itemListElement ?? []) {
                    if (!item.name) note(`${label}: breadcrumb item without name`);
                    if (!item.item?.['@id'] || !item.item?.name) note(`${label}: breadcrumb item without item @id/name`);
                    const target = item.item?.['@id'] ?? '';
                    if (!target.startsWith(lang === 'en' ? `${baseUrl}/en/` : baseUrl)) note(`${label}: breadcrumb target ${target} is in the wrong language tree`);
                    if (lang === 'ar' && target.startsWith(`${baseUrl}/en/`)) note(`${label}: Arabic breadcrumb points at English URL ${target}`);
                }
                if (lang === 'en' && ARABIC.test(raw)) note(`${label}: Arabic text in English breadcrumb`);
            }
            if (block['@type'] === 'FAQPage' && lang === 'en' && ARABIC.test(JSON.stringify(block))) note(`${label}: Arabic text in English FAQPage`);
            if (block['@type'] === 'FAQPage' && lang === 'ar' && !ARABIC.test(JSON.stringify(block))) note(`${label}: Arabic FAQPage has no Arabic text`);
        }

        // internal links and assets resolve to real files
        const pageDirectory = path.dirname(file);
        const body = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
        for (const match of body.matchAll(/(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"/g)) {
            const target = match[1];
            if (/^(?:[a-z]+:|\/\/|data:)/i.test(target)) continue;
            const resolved = path.resolve(pageDirectory, target);
            const found = existsSync(resolved) && (statSync(resolved).isFile() || existsSync(path.join(resolved, 'index.html')));
            if (!found) note(`${label}: broken link/asset ${target}`);
            if (lang === 'en' && /(?:^|\/)(?:tools|categories|best|all-tools)\//.test(target) && !path.relative(root, resolved).startsWith('en')) {
                note(`${label}: English page links to an Arabic-tree URL ${target}`);
            }
        }
    }
}

// English text must not leak Arabic into the visible English H1/description of generated tools.
for (const [id, perLang] of Object.entries(SEO_OVERRIDES)) {
    assert.equal(perLang.ar.faq.length, perLang.en.faq.length, `${id}: FAQ lists must be the same length in both languages`);
    assert.equal(perLang.ar.sections?.length ?? 0, perLang.en.sections?.length ?? 0, `${id}: section lists must be the same length in both languages`);
    for (const lang of ['ar', 'en']) {
        const copy = perLang[lang];
        assert.ok(copy.title.length <= 70, `${id}/${lang}: override title is too long`);
        assert.ok(copy.description.length <= 165, `${id}/${lang}: override description is too long`);
        assert.ok(copy.intro.length >= 1, `${id}/${lang}: missing intro`);
        const html = readFileSync(fileFor(`tools/${id}/`, lang), 'utf8');
        assert.ok(html.includes(`<title>${copy.title.replaceAll('&', '&amp;')}</title>`), `${id}/${lang}: override title not rendered`);
        assert.ok(html.includes('class="product-about"'), `${id}/${lang}: about section missing`);
        const decoded = decode(html);
        for (const item of copy.faq) assert.ok(decoded.includes(item.q) && decoded.includes(item.a), `${id}/${lang}: FAQ "${item.q}" not rendered`);
        assert.ok(decoded.includes(`<meta name="description" content="${copy.description}">`), `${id}/${lang}: override description not rendered`);
        const h1Html = decoded.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
        assert.ok(h1Html.includes(`<span data-copy="${lang}">${copy.h1}</span>`) || h1Html.trim() === copy.h1, `${id}/${lang}: override H1 not rendered`);
        assert.ok(decoded.includes(copy.introHeading), `${id}/${lang}: about heading not rendered`);
        for (const paragraph of copy.intro) assert.ok(decoded.includes(paragraph), `${id}/${lang}: intro paragraph not rendered`);
        // Optional steps / use-case / limits sections (0.5.165) must be rendered in the same language.
        for (const section of copy.sections ?? []) {
            assert.ok(section.heading && section.items?.length, `${id}/${lang}: section needs a heading and items`);
            assert.ok(decoded.includes(section.heading), `${id}/${lang}: section heading "${section.heading}" not rendered`);
            for (const item of section.items) assert.ok(decoded.includes(item), `${id}/${lang}: section item "${item.slice(0, 40)}" not rendered`);
        }
        // The FAQPage JSON-LD must carry the override questions in the page's own language.
        const faqLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map((m) => JSON.parse(m[1])).find((data) => data['@type'] === 'FAQPage');
        assert.ok(faqLd, `${id}/${lang}: FAQPage JSON-LD missing`);
        const ldQuestions = faqLd.mainEntity.map((entry) => entry.name);
        for (const item of copy.faq) assert.ok(ldQuestions.includes(item.q), `${id}/${lang}: FAQ "${item.q}" missing from JSON-LD`);
        if (lang === 'en') {
            const sectionText = (copy.sections ?? []).flatMap((section) => [section.heading, ...section.items, ...(section.paragraphs ?? [])]);
            for (const field of [copy.title, copy.description, copy.h1, copy.introHeading, ...copy.intro, ...sectionText, ...copy.faq.flatMap((item) => [item.q, item.a])]) {
                assert.ok(!ARABIC.test(field), `${id}/en: Arabic text in English override: ${field.slice(0, 40)}`);
            }
        } else {
            assert.ok(ARABIC.test(copy.title) && ARABIC.test(copy.description) && ARABIC.test(copy.h1), `${id}/ar: Arabic override must be written in Arabic`);
        }
    }
}
// Override copy must be unique: no two tools may share a title, description or H1.
for (const lang of ['ar', 'en']) {
    for (const field of ['title', 'description', 'h1']) {
        const seen = new Map();
        for (const [id, perLang] of Object.entries(SEO_OVERRIDES)) {
            const value = perLang[lang][field];
            assert.ok(!seen.has(value), `${id}/${lang}: ${field} duplicates ${seen.get(value)}`);
            seen.set(value, id);
        }
    }
}

// Sitemap: lists exactly these pages, both languages, with reciprocal alternates.
const sitemap = readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
const urlBlocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
// Index policy (docs/SEO-INDEX-POLICY.md): template-only tool pages carry noindex and stay out of
// the sitemap; every other page is listed in both languages, and the two languages agree.
const NOINDEX = /<meta name="robots" content="noindex, follow">/;
const indexablePaths = pagePaths.filter((pagePath) => {
    const ar = NOINDEX.test(readFileSync(fileFor(pagePath, 'ar'), 'utf8'));
    const en = NOINDEX.test(readFileSync(fileFor(pagePath, 'en'), 'utf8'));
    assert.equal(ar, en, `${pagePath}: robots meta differs between Arabic and English`);
    return !ar;
});
for (const id of Object.keys(SEO_OVERRIDES)) {
    assert.ok(indexablePaths.includes(`tools/${id}/`), `tools/${id}/ has hand-written copy and must be indexable`);
}
assert.equal(urlBlocks.length, indexablePaths.length * 2, 'sitemap must list every indexable page in both languages');
const locs = new Set();
for (const block of urlBlocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert.ok(loc, 'sitemap entry without <loc>');
    assert.ok(!locs.has(loc), `duplicate sitemap URL ${loc}`);
    locs.add(loc);
    assert.ok(loc.startsWith(baseUrl), `${loc} is not on the apex domain`);
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (lastmod) {
        assert.match(lastmod, /^\d{4}-\d{2}-\d{2}$/, `${loc}: bad lastmod ${lastmod}`);
        // git dates are in the committer's time zone, so allow one day of slack against UTC.
        assert.ok(lastmod <= new Date(Date.now() + 36 * 3600 * 1000).toISOString().slice(0, 10), `${loc}: lastmod ${lastmod} is in the future`);
    }
    const alternates = Object.fromEntries([...block.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map((m) => [m[1], m[2]]));
    const english = loc.startsWith(`${baseUrl}/en/`);
    const arUrl = english ? loc.replace('/en/', '/') : loc;
    assert.equal(alternates.ar, arUrl, `${loc}: sitemap hreflang ar`);
    assert.equal(alternates.en, english ? loc : loc.replace(`${baseUrl}/`, `${baseUrl}/en/`), `${loc}: sitemap hreflang en`);
    assert.equal(alternates['x-default'], arUrl, `${loc}: sitemap hreflang x-default`);
}
for (const pagePath of pagePaths) {
    const listed = indexablePaths.includes(pagePath);
    for (const lang of ['ar', 'en']) {
        assert.equal(locs.has(urlFor(pagePath, lang)), listed, listed ? `sitemap is missing ${urlFor(pagePath, lang)}` : `sitemap lists the noindex page ${urlFor(pagePath, lang)}`);
    }
}

assert.deepEqual(problems.slice(0, 40), [], `${problems.length} SEO/i18n problem(s) found:\n${problems.slice(0, 40).join('\n')}`);
console.log(`SEO/i18n contract verified: ${pagePaths.length} pages x 2 languages (${indexablePaths.length} indexable) (canonical, reciprocal hreflang, unique titles/descriptions, JSON-LD, internal links) and ${urlBlocks.length} sitemap URLs.`);

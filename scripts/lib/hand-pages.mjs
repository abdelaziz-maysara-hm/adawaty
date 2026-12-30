import {
    alternateRelative,
    bootstrapScript,
    breadcrumbJson,
    decodeEntities,
    escapeHtml,
    faqPairsFromHtml,
    hreflangLinks,
    htmlOpenTag,
    pageUrl,
    safeJson,
    stripLanguageSpans,
} from './site-i18n.mjs';

const SEO_TAG_PATTERNS = [
    /<meta name="description"[^>]*>\s*/g,
    /<title>[\s\S]*?<\/title>\s*/g,
    /<link rel="canonical"[^>]*>\s*/g,
    /<link rel="alternate" hreflang="[^"]*"[^>]*>\s*/g,
    /<meta property="og:(?:title|description|url|locale|locale:alternate)"[^>]*>\s*/g,
    /<meta name="twitter:(?:title|description)"[^>]*>\s*/g,
];

// Arabic accessibility labels on the hand-authored home page, in their English form.
const EN_ATTRIBUTE_TEXT = [
    ['aria-label="التنقل الرئيسي"', 'aria-label="Main navigation"'],
    ['aria-label="أدواتي"', 'aria-label="Adawaty"'],
    ['aria-label="أدوات سريعة"', 'aria-label="Quick tools"'],
    ['aria-label="ابحث عن أداة"', 'aria-label="Search tools"'],
    ['content="أدواتي — Adawaty Free Online Tools"', 'content="Adawaty — free online tools"'],
    ['content="أدواتي — Adawaty"', 'content="Adawaty"'],
];

const BOOTSTRAP_PATTERN = /<script(?: data-adawaty-bootstrap)?>\(function\(\)\{var (?:l=''|P=)[\s\S]*?<\/script>\s*/;

/**
 * Rewrites the <head> of a hand-authored page (home page and the seven
 * interactive tool pages) for one language: language lock, title, description,
 * canonical, hreflang, Open Graph/Twitter text, and structured data.
 * Idempotent: running it on its own output gives the same output.
 */
export function localizeHandPage(sourceHtml, {
    lang,
    pagePath,
    title,
    description,
    ogLocale,
    analytics,
    breadcrumbs = null,
    software = null,
}) {
    let html = sourceHtml.replace(/<html [^>]*>/, htmlOpenTag(lang));
    html = html.replace(BOOTSTRAP_PATTERN, '');
    for (const pattern of SEO_TAG_PATTERNS) html = html.replace(pattern, '');

    // The two homepages must be connected by an ordinary visible link. The
    // existing capture handler keeps the URL/query/hash behaviour for normal
    // clicks, while this href also works before JavaScript and for crawlers.
    if (pagePath === '') {
        const homeToggle = /<(?:button|a) class="button button-quiet" id="language-toggle"[^>]*>([\s\S]*?)<\/(?:button|a)>/;
        if (!homeToggle.test(html)) throw new Error('Missing homepage language switch');
        html = html.replace(homeToggle, (_, label) =>
            `<a class="button button-quiet" id="language-toggle" href="${alternateRelative(pagePath, lang)}" hreflang="${lang === 'ar' ? 'en' : 'ar'}">${label}</a>`);
    }

    const canonical = pageUrl(pagePath, lang);
    const alternateLocale = lang === 'ar' ? 'en_US' : 'ar_AR';
    const seoBlock = [
        bootstrapScript({ lang, pagePath, analytics }),
        `<meta name="description" content="${escapeHtml(description)}">`,
        `<title>${escapeHtml(title)}</title>`,
        `<link rel="canonical" href="${canonical}">`,
        ...hreflangLinks(pagePath),
        `<meta property="og:title" content="${escapeHtml(title)}">`,
        `<meta property="og:description" content="${escapeHtml(description)}">`,
        `<meta property="og:url" content="${canonical}">`,
        `<meta property="og:locale" content="${ogLocale}">`,
        `<meta property="og:locale:alternate" content="${alternateLocale}">`,
        `<meta name="twitter:title" content="${escapeHtml(title)}">`,
        `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    ].join('\n');
    if (!html.includes('<meta charset="UTF-8">')) throw new Error(`No <meta charset> in ${pagePath || 'home'}`);
    html = html.replace('<meta charset="UTF-8">', `<meta charset="UTF-8">\n${seoBlock}`);

    // Structured data: align every block with this page's language and canonical URL.
    const faqPairs = faqPairsFromHtml(sourceHtml, lang);
    html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>\s*/g, (whole, body) => {
        const data = JSON.parse(body.replace(/\\u003c/g, '<'));
        if (data['@type'] === 'BreadcrumbList') return '';
        if (data['@type'] === 'SoftwareApplication' && software) {
            data.name = software.name[lang];
            data.alternateName = software.name[lang === 'ar' ? 'en' : 'ar'];
            data.description = description;
            data.url = canonical;
            data.inLanguage = lang;
            return `<script type="application/ld+json">${safeJson(data)}</script>\n`;
        }
        if (data['@type'] === 'FAQPage' && faqPairs.length > 0) {
            data.mainEntity = faqPairs.map((pair) => ({
                '@type': 'Question',
                name: pair.question,
                acceptedAnswer: { '@type': 'Answer', text: pair.answer },
            }));
            return `<script type="application/ld+json">${safeJson(data)}</script>\n`;
        }
        return whole;
    });
    if (breadcrumbs) {
        const trail = breadcrumbs.map((entry) => ({ name: entry.name[lang], url: pageUrl(entry.pagePath, lang) }));
        html = html.replace('</head>', `<script type="application/ld+json">${safeJson(breadcrumbJson(trail))}</script>\n</head>`);
    }

    if (lang === 'en') {
        // English pages sit one directory deeper: re-point site-root assets.
        html = html.replace(/(["'(])((?:\.\.\/)+|\.\/)(src\/|favicon\.|og-image|models\/)/g, (match, quote, prefix, rest) => (
            `${quote}../${prefix === './' ? '' : prefix}${rest}`
        ));
        html = stripLanguageSpans(html, 'ar');
        for (const [arabic, english] of EN_ATTRIBUTE_TEXT) html = html.replaceAll(arabic, english);
    }
    return html;
}

export { decodeEntities };

/**
 * Shared helpers for the two-language URL structure.
 *
 * Arabic pages live at the original URLs (/, /tools/<id>/, ...). English pages
 * live under /en/ (/en/, /en/tools/<id>/, ...). Every page knows its own
 * language from its URL; the language toggle navigates between the two URLs
 * instead of flipping text in place, so crawlers and visitors always see the
 * same language for the same URL.
 */

export const baseUrl = 'https://adawaty.tools';

const GA_SNIPPET = "(function(){var i='G-N9X0ZTH17N';window.dataLayer=window.dataLayer||[];function g(){dataLayer.push(arguments)}window.gtag=g;g('js',new Date());g('config',i);var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id='+i;document.head.appendChild(t);})();";

export function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

export function safeJson(value) {
    return JSON.stringify(value).replaceAll('<', '\\u003c');
}

/** pagePath is '' for the home page, otherwise 'tools/x/', 'categories/x/', ... */
export function pageUrl(pagePath, lang) {
    return lang === 'en' ? `${baseUrl}/en/${pagePath}` : `${baseUrl}/${pagePath}`;
}

export function pageFile(pagePath, lang) {
    return lang === 'en' ? `en/${pagePath}index.html` : `${pagePath}index.html`;
}

function depthOf(pagePath) {
    return pagePath.split('/').filter(Boolean).length;
}

/** Relative prefix that reaches this language's own root (links to other pages of the same language). */
export function linkPrefix(pagePath) {
    const depth = depthOf(pagePath);
    return depth === 0 ? './' : '../'.repeat(depth);
}

/** Relative prefix that reaches the site root (CSS, JS, favicon). English pages sit one level deeper. */
export function assetPrefix(pagePath, lang) {
    const depth = depthOf(pagePath) + (lang === 'en' ? 1 : 0);
    return depth === 0 ? './' : '../'.repeat(depth);
}

/** Relative URL from this page to the same page in the other language. */
export function alternateRelative(pagePath, lang) {
    return lang === 'ar'
        ? `${linkPrefix(pagePath)}en/${pagePath}`
        : `${assetPrefix(pagePath, 'en')}${pagePath}`;
}

export function hreflangLinks(pagePath) {
    const arUrl = pageUrl(pagePath, 'ar');
    const enUrl = pageUrl(pagePath, 'en');
    return [
        `<link rel="alternate" hreflang="ar" href="${arUrl}">`,
        `<link rel="alternate" hreflang="en" href="${enUrl}">`,
        `<link rel="alternate" hreflang="x-default" href="${arUrl}">`,
    ];
}

/**
 * Head script that pins the page to its own language and turns the language
 * toggle button into a link to the other language's URL.
 */
export function bootstrapScript({ lang, pagePath, analytics = true, catalogue = false }) {
    const other = lang === 'ar' ? 'en' : 'ar';
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const alt = alternateRelative(pagePath, lang);
    // Read the live input on catalogue pages even if replaceState was rate-limited.
    const navigate = catalogue
        ? "var u=new URL(A,location.href);u.search=location.search;u.hash=location.hash;var f=document.getElementById('catalogue-search');if(f&&f.dataset.queryReady){var q=f.value.trim();if(q)u.searchParams.set('q',q);else u.searchParams.delete('q')}location.href=u.href;"
        : "location.href=A+location.search+location.hash;";
    // Only the home switch is an ordinary anchor. Preserve modifier clicks
    // and stop the legacy in-page toggle handler from changing its language.
    const toggleSelector = pagePath === '' ? 'button[id$="language-toggle"],a#language-toggle' : 'button[id$="language-toggle"]';
    const modifiedClick = pagePath === '' ? "if(b.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)){e.stopImmediatePropagation();return;}" : '';
    return `<script data-adawaty-bootstrap>(function(){var P='${lang}',O='${other}',A='${alt}';try{localStorage.setItem('adawaty-language',P);localStorage.removeItem('adawaty-preview-language')}catch(e){}var r=document.documentElement;r.lang=P;r.dir='${dir}';r.dataset.language=P;r.dataset.pageLanguage=P;var s=document.createElement('style');s.textContent='[data-language="en"] [data-copy="ar"],[data-language="ar"] [data-copy="en"]{display:none!important}';r.appendChild(s);document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('${toggleSelector}');if(!b)return;${modifiedClick}e.preventDefault();e.stopImmediatePropagation();try{localStorage.setItem('adawaty-language',O)}catch(x){}${navigate}},true);})();${analytics ? GA_SNIPPET : ''}</script>`;
}

export function htmlOpenTag(lang) {
    return `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}" data-language="${lang}" data-page-language="${lang}">`;
}

/** Shortens a description to a snippet-friendly length without cutting mid-word. */
export function fitDescription(text, max = 160) {
    const clean = String(text).replace(/\s+/g, ' ').trim();
    if (clean.length <= max) return clean;
    const slice = clean.slice(0, max - 1);
    const sentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('؟ '), slice.lastIndexOf('. '));
    if (sentenceEnd > max * 0.55) return slice.slice(0, sentenceEnd + 1);
    const lastSpace = slice.lastIndexOf(' ');
    return `${slice.slice(0, lastSpace > 0 ? lastSpace : slice.length).replace(/[,;:\-–—]+$/, '')}…`;
}

export function englishTitle(name) {
    const long = `${name} – Free Online | Adawaty`;
    return long.length <= 62 ? long : `${name} | Adawaty`;
}

export function englishDescription(description) {
    const base = String(description).trim();
    const suffix = ' Free online tool, no sign-up needed.';
    return fitDescription(base.length + suffix.length <= 160 && base.length < 110 ? base + suffix : base);
}

/** Removes every <span|div data-copy="<lang>">…</span|div> (handles nesting of the same tag). */
export function stripLanguageSpans(html, lang) {
    let out = html;
    for (const tag of ['span', 'div']) {
        const open = `<${tag} data-copy="${lang}">`;
        const closeTag = `</${tag}>`;
        const openStart = `<${tag}`;
        let result = '';
        let cursor = 0;
        for (;;) {
            const start = out.indexOf(open, cursor);
            if (start === -1) break;
            result += out.slice(cursor, start);
            let depth = 1;
            let i = start + open.length;
            while (depth > 0) {
                const nextOpen = out.indexOf(openStart, i);
                const nextClose = out.indexOf(closeTag, i);
                if (nextClose === -1) throw new Error(`Unbalanced <${tag} data-copy="${lang}"> in page`);
                if (nextOpen !== -1 && nextOpen < nextClose) {
                    depth += 1;
                    i = nextOpen + openStart.length;
                } else {
                    depth -= 1;
                    i = nextClose + closeTag.length;
                }
            }
            cursor = i;
        }
        out = result + out.slice(cursor);
    }
    return out;
}

/** Pulls the visible FAQ question/answer pairs for one language out of rendered HTML. */
export function faqPairsFromHtml(html, lang) {
    const pairs = [];
    const spanPattern = new RegExp(`<span data-copy="${lang}">([\\s\\S]*?)</span>`);
    for (const block of html.split('<details class="faq-item">').slice(1)) {
        const summary = block.match(/<summary>([\s\S]*?)<\/summary>/)?.[1] ?? '';
        const answer = block.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '';
        const question = summary.match(spanPattern)?.[1];
        const text = answer.match(spanPattern)?.[1];
        if (question && text) pairs.push({ question: decodeEntities(question), answer: decodeEntities(text) });
    }
    return pairs;
}

export function decodeEntities(value) {
    return String(value)
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&quot;', '"')
        .replaceAll('&#39;', "'")
        .replaceAll('&amp;', '&');
}

export function breadcrumbJson(items) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        name: items[items.length - 1].name,
        itemListElement: items.map((entry, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: entry.name,
            item: { '@id': entry.url, name: entry.name },
        })),
    };
}

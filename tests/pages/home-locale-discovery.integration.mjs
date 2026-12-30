import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { bootstrapScript } from '../../scripts/lib/site-i18n.mjs';

const base = 'https://adawaty.tools';
const sitemap = [...readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
function reachable(root) {
    const seen = new Set([root]);
    const pending = [root];
    while (pending.length) {
        const current = pending.shift();
        const page = new URL(current);
        const file = '.'+page.pathname+'index.html';
        const html = readFileSync(file,'utf8');
        for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
            const next = new URL(match[1],current);
            next.hash=''; next.search='';
            if (next.origin!==base || !next.pathname.endsWith('/') || seen.has(next.href) || !existsSync('.'+next.pathname+'index.html')) continue;
            seen.add(next.href); pending.push(next.href);
        }
    }
    return seen;
}
for (const [lang, url, alt] of [['ar',base+'/',base+'/en/'],['en',base+'/en/',base+'/']]) {
    const html = readFileSync(lang==='ar'?'index.html':'en/index.html','utf8');
    const switchLink = html.match(/<a class="button button-quiet" id="language-toggle" href="([^"]+)" hreflang="([^"]+)">/);
    assert.ok(switchLink, 'native visible cross-language anchor required');
    assert.equal(new URL(switchLink[1],url).href, alt);
    assert.equal(switchLink[2],lang==='ar'?'en':'ar');
    const seen = reachable(url);
    assert.ok(sitemap.every(target=>seen.has(target)), 'all canonical sitemap URLs must be reachable via real anchors from either homepage');
    // Confirm no change to normal click behaviour (query/hash preserved),
    // but native modifier-click isn't unexpectedly intercepted.
    let capture;
    const storage = { setItem(){},removeItem(){} };
    const location = { href:url,search:'?q=pdf',hash:'#top' };
    const doc={documentElement:{dataset:{},appendChild(){}},createElement(){return {}},addEventListener(_,fn){capture=fn}};
    const source = bootstrapScript({lang,pagePath:'',analytics:false}).replace(/^<script[^>]*>/,'').replace(/<\/script>$/,'');
    runInNewContext(source,{document:doc,localStorage:storage,location});
    for(const modified of [false,true]) {
        let prevented=false,stopped=false;
        location.href=url;
        capture({target:{closest(selector){assert.match(selector,/a#language-toggle/);return {tagName:'A'}}},ctrlKey:modified, preventDefault(){prevented=true},stopImmediatePropagation(){stopped=true}});
        assert.equal(prevented,!modified);assert.ok(stopped);
        assert.equal(new URL(location.href,url).href,modified?url:alt+'?q=pdf#top');
    }
}
console.log('Both homepages reach all canonical sitemap URLs via static anchors; normal and modified language clicks verified.');

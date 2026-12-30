/** Bilingual catalogue pagination and audio file-size compression, real Chromium. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './server.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const work = mkdtempSync(path.join(tmpdir(), 'adawaty-media-smoke-'));
const { server, origin } = await startServer(root);
let browser;
const launch = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] } : {};
const grid = '#catalogue-grid .catalogue-card';
const more = '#catalogue-load-more';
const full = '[data-catalogue-static-tools]';
const count = async (page) => page.locator(grid).count();
const expectCards = (page, n) => page.waitForFunction(({grid,n}) => document.querySelectorAll(grid).length === n, {grid,n}, {timeout:15000});
const visible = (page, selector) => page.locator(selector).isVisible();
const log = (s) => console.log('PASS', s);
const assertWidth = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+2);

async function preparePage(context) {
    const page = await context.newPage();
    await page.route(/googlesyndication|googletagmanager/, route=>route.abort());
    // Optional offline fixture: use exactly the pinned npm @ffmpeg/core@0.12.6
    // browser WASM distribution. This changes only the test's delivery path, not production code.
    if (process.env.FFMPEG_CORE_DIR) await page.route('https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm/*', async route => {
        const name = new URL(route.request().url()).pathname.split('/').at(-1);
        assert.ok(['ffmpeg-core.js','ffmpeg-core.wasm'].includes(name));
        await route.fulfill({path:path.join(process.env.FFMPEG_CORE_DIR,name), contentType:name.endsWith('.wasm')?'application/wasm':'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});
    });
    return page;
}
async function result(page, buffer, name, mime, format, bitrate, locale) {
    await page.goto(origin+(locale==='en'?'/en':'')+'/tools/audio-format-converter/',{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#tool-form [name="audio"]',{timeout:30000});
    await page.selectOption('#tool-form [name="format"]',format);
    await page.selectOption('#tool-form [name="bitrate"]',bitrate);
    await page.setInputFiles('#tool-form [name="audio"]',{name,mimeType:mime,buffer});
    await page.click('#tool-form [type=submit]');
    await page.waitForFunction(()=>{let result=document.querySelector('#tool-result');let button=document.querySelector('#tool-form [type=submit]');return result&&!result.hidden&&button&&!button.disabled},null,{timeout:90000});
    return page.evaluate(async()=>{
        let r=document.querySelector('#tool-result'), l=document.querySelector('#result-download');
        const out={error:r.classList.contains('is-error'),details:document.querySelector('#result-details').textContent,label:document.querySelector('#result-label').textContent,filename:l&&!l.hidden?l.download:''};
        if(!out.error && out.filename){let b=new Uint8Array(await(await fetch(l.href)).arrayBuffer()), str='';for(let i=0;i<b.length;i+=0x8000)str+=String.fromCharCode(...b.subarray(i,i+0x8000));out.base64=btoa(str);}
        return out;
    });
}
try {
    browser=await chromium.launch(launch);
    for(const locale of ['ar','en']) for(const viewport of [{width:1366,height:768},{width:390,height:844}]){
        const context=await browser.newContext({viewport});const p=await preparePage(context);let prefix=locale==='en'?'/en':'';
        await p.goto(origin+prefix+'/all-tools/',{waitUntil:'domcontentloaded'});await expectCards(p,30);
        assert.equal(await p.locator(full).evaluate(el=>el.open),false);
        assert.equal(await visible(p,more),true);
        assert.equal(await p.locator(full+' a').count(),577); // full links remain available to user and crawlers
        await p.locator(more).click();await expectCards(p,60);
        const linkValues=await p.locator(grid+' a').evaluateAll(links=>links.map(x=>x.href));assert.equal(new Set(linkValues).size,linkValues.length);
        await p.locator('#catalogue-search').fill('qr-code-generator');await expectCards(p,1);assert.equal(await visible(p,more),false);
        await p.locator('#catalogue-search').fill('zzzzzz-nomatch-123');await expectCards(p,0);assert.equal(await visible(p,more),false);
        await p.locator('#catalogue-search').fill('');await expectCards(p,30);
        await p.locator(full+' summary').click();assert.equal(await p.locator(full).evaluate(el=>el.open),true);
        assert.ok(await visible(p,full+' a >> nth=0'));
        await p.locator(full+' summary').click();assert.equal(await p.locator(full).evaluate(el=>el.open),false);
        await p.locator('#catalogue-filters [data-category="audio"]').click();await expectCards(p,24);assert.equal(await visible(p,more),false);
        await p.goto(origin+prefix+'/categories/audio/',{waitUntil:'domcontentloaded'});await expectCards(p,24);assert.equal(await visible(p,more),false);assert.equal(await visible(p,'#catalogue-filters'),false);
        assert.equal(await p.locator(full).evaluate(el=>el.open),false);assert.ok(await assertWidth(p));
        log(`catalogue ${locale} ${viewport.width}px; 30→60, search 1/0, audio 24, expandable links`);await context.close();
    }
    const noJS=await browser.newContext({javaScriptEnabled:false}); const p=await preparePage(noJS);await p.goto(origin+'/all-tools/');
    assert.equal(await p.locator(full).getAttribute('open'),'');assert.equal(await p.locator(full+' a').count(),577);assert.ok(await p.locator(full+' a').first().isVisible());assert.equal(await visible(p,more),false);await noJS.close();log('no-JS static catalogue remains open and usable');
    // Generate original single tones solely as test fixtures (no music).
    const ff=(args)=>execFileSync('ffmpeg',['-y','-v','error','-f','lavfi','-i','sine=frequency=440:duration=2',...args]);
    const inMP3=path.join(work,'synthetic.mp3'), inWAV=path.join(work,'synthetic.wav');
    ff(['-c:a','libmp3lame','-b:a','192k',inMP3]);ff(['-c:a','pcm_s16le',inWAV]);
    for(const [source,mime,format,bitrate,lang,viewport,shrink] of [
        [inMP3,'audio/mpeg','mp3','64k','ar',{width:390,height:844},true],
        [inMP3,'audio/mpeg','mp3','96k','en',{width:1366,height:768},true],
        [inWAV,'audio/wav','m4a','96k','en',{width:1366,height:768},true],
        [inMP3,'audio/mpeg','wav','192k','en',{width:1366,height:768},false],
    ]){
        const context=await browser.newContext({viewport});const page=await preparePage(context);
        const bytes=readFileSync(source);const o=await result(page,bytes,path.basename(source),mime,format,bitrate,lang);
        assert.equal(o.error,false,`${format} ${bitrate}: ${o.label} ${o.details}`);
        assert.ok(o.filename.endsWith('.'+format),o.filename);const out=Buffer.from(o.base64,'base64');
        assert.ok(shrink?out.length<bytes.length:out.length>bytes.length);
        assert.match(o.details,lang==='ar'?/قبل:.*بعد:.*أقل بنسبة/:shrink?/Before:.*After:.*smaller/:/Before:.*After:.*larger/);
        const file=path.join(work,'out.'+format);writeFileSync(file,out);
        const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_format','-show_streams','-of','json',file]));
        assert.equal(probe.streams.length,1);assert.equal(probe.streams[0].codec_type,'audio');
        assert.equal(probe.streams[0].codec_name,({mp3:'mp3',m4a:'aac',wav:'pcm_s16le'})[format]);
        assert.ok(Math.abs(Number(probe.format.duration)-2)<0.3);
        if(format==='mp3')assert.ok(Math.abs(Number(probe.format.bit_rate)/1000-parseInt(bitrate))<parseInt(bitrate)*0.15);
        assert.ok(await assertWidth(page));
        log(`audio ${lang} ${format} ${bitrate}: ${bytes.length}→${out.length} bytes, ${probe.format.duration}s; ${o.details}`);
        await context.close();
    }
    const ctx=await browser.newContext(), page=await preparePage(ctx);
    const empty=await result(page,Buffer.alloc(0),'empty.mp3','audio/mpeg','mp3','64k','en');assert.ok(empty.error&&!empty.filename,JSON.stringify(empty));
    log('empty audio is rejected without downloadable output');
    const fake=await result(page,Buffer.from('not a valid MP3'),'fake.mp3','audio/mpeg','mp3','64k','en');assert.ok(fake.error&&!fake.filename,JSON.stringify(fake));
    log('corrupt audio is rejected without downloadable output');
    await ctx.close();
} finally {
    if(browser)await browser.close();
    await new Promise(resolve=>server.close(resolve));rmSync(work,{recursive:true,force:true});
}

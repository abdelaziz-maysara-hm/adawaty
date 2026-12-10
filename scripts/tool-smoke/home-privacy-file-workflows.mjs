import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {PDFDocument} from 'pdf-lib';
import {chromium} from 'playwright';
import {startServer} from './server.mjs';

const root=fileURLToPath(new URL('../../',import.meta.url));
const files=await Promise.all([200,300].map(async width=>{
    const pdf=await PDFDocument.create();
    pdf.addPage([width,160]);
    return {name:`page-${width}.pdf`,mimeType:'application/pdf',buffer:Buffer.from(await pdf.save())};
}));
const image=execFileSync('python3',['-c',`import sys,random
from PIL import Image
rng=random.Random(192)
im=Image.frombytes('RGB',(160,120),bytes(rng.randrange(256) for _ in range(160*120*3)))
im.save(sys.stdout.buffer,format='JPEG',quality=100)`]);
const permitted=new Set(['pdf-lib@1.17.1','tslib@1.14.1','@pdf-lib/standard-fonts@1.0.0','pako@1.0.11','@pdf-lib/upng@1.0.1']
    .map(pkg=>'https://cdn.jsdelivr.net/npm/'+pkg+'/+esm'));
const cached=new Map();
const server=await startServer(root);
let browser;
try{
    browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
    for (const [prefix,width,lang] of [['',390,'ar'],['/en',1280,'en']]){
        const page=await browser.newPage({viewport:{width,height:800},acceptDownloads:true});
        const broadRequests=[];
        await page.route('**/*',async route=>{
            const req=route.request(),url=req.url();
            if(req.method()!=='GET'){ broadRequests.push(url); return route.abort(); }
            if(url.startsWith(server.origin+'/'))return route.continue();
            if(!permitted.has(url))return route.abort();
            if(!cached.has(url))cached.set(url,execFileSync('curl',['-fsSL','--max-time','25',url],{maxBuffer:12_000_000}));
            return route.fulfill({body:cached.get(url),contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'}});
        });
        const home=server.origin+prefix+'/';
        const inspectHome=async()=>{
            assert.equal((await page.goto(home)).status(),200);
            assert.equal(await page.locator('html').getAttribute('lang'),lang);
            assert.equal(await page.locator('.workspace-top strong').innerText(),lang==='ar'?'داخل المتصفح':'In-browser');
            assert.match(await page.locator('.privacy-panel p').innerText(),lang==='ar'?/وضع سحابي اختياري.*لو اخترته ووافقت/:/optional cloud mode.*choose and confirm/);
        };
        await inspectHome();
        await page.locator('.footer-info-links a').filter({hasText:lang==='ar'?'سياسة الخصوصية':'Privacy policy'}).click();
        await page.waitForURL(server.origin+prefix+'/privacy/');
        assert.match(await page.locator('main').innerText(),lang==='ar'?/مهيّأ لاستخدام Google AdSense/:/configured for Google AdSense/);
        await inspectHome();
        await page.locator('.quick-searches a[href$="tools/pdf-merge/"]').click();
        await page.waitForURL(server.origin+prefix+'/tools/pdf-merge/');
        assert.equal(await page.locator('html').getAttribute('lang'),lang);
        await page.locator('input[name=pdfs]').setInputFiles(files);
        const download=async()=>{
            await page.locator('#tool-form button[type=submit]').click();
            const link=page.locator('#result-download');
            await link.waitFor({state:'visible',timeout:30000});
            const [d]=await Promise.all([page.waitForEvent('download'),link.click()]);
            return readFile(await d.path());
        };
        const merged=await PDFDocument.load(await download());
        assert.deepEqual(merged.getPages().map(p=>p.getWidth()),[200,300]);
        await page.goto(home);
        await page.locator('.quick-searches a[href$="tools/image-compressor/"]').click();
        await page.waitForURL(server.origin+prefix+'/tools/image-compressor/');
        await page.locator('input[name=image]').setInputFiles({name:'sample.jpg',mimeType:'image/jpeg',buffer:image});
        await page.locator('input[name=quality]').fill('45');
        const compressed=await download();
        assert.ok(compressed.length<image.length);
        assert.deepEqual([...compressed.subarray(0,3)],[255,216,255]);
        assert.deepEqual(broadRequests,[]);
        console.log(lang,width,'home messaging and privacy navigation; downloaded two-page merged PDF in order and smaller JPEG without POST');
        await page.close();
    }
}finally{
    await browser?.close();
    await new Promise((resolve,reject)=>server.server.close(e=>e?reject(e):resolve()));
}

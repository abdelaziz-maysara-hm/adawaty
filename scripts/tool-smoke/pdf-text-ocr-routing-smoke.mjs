import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {PDFDocument, StandardFonts} from 'pdf-lib';
import {chromium} from 'playwright';
import {startServer} from './server.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const files = {};
for (const mode of ['text','scanned']) {
 const pdf = await PDFDocument.create();
 const p = pdf.addPage([360,160]);
 if (mode === 'text') {
  p.drawText('Selectable fixture text', {x:25,y:80,font:await pdf.embedFont(StandardFonts.Helvetica),size:24});
 } else {
  const buf = execFileSync('python3',['-c', 'from PIL import Image, ImageDraw, ImageFont; import sys; im=Image.new("RGB",(720,320),"white"); ImageDraw.Draw(im).text((80,120),"SCANNED FIXTURE",fill="black",font=ImageFont.truetype("DejaVuSans.ttf",50)); im.save(sys.stdout.buffer,format="PNG")']);
  p.drawImage(await pdf.embedPng(buf), {x:0,y:0,width:360,height:160});
 }
 files[mode] = Buffer.from(await pdf.save());
}
const local=await startServer(root);
let browser;
const permitted=new Set([
 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.mjs',
 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.mjs',
]);
const fetched=new Map();
try {
 browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
 for(const [prefix,width,expected] of [['',390,'استخراج النص من PDF مصور (OCR)'],['/en',1280,'Scanned PDF OCR']]){
  const start=local.origin+prefix+'/tools/pdf-text-extractor/';
  const target=local.origin+prefix+'/tools/scanned-pdf-ocr/';
  const jsOff=await browser.newPage({viewport:{width,height:800},javaScriptEnabled:false});
  const document=await jsOff.goto(start,{waitUntil:'domcontentloaded'});
  assert.equal(document.status(),200);
  const link=jsOff.locator('[data-scanned-pdf-alternative]');
  assert.equal(await link.evaluate(a=>a.href),target);
  assert.equal(await link.isVisible(),true);
  await jsOff.close();
  const page=await browser.newPage({viewport:{width,height:800},acceptDownloads:true});
  await page.route('**/*',r=>{
   const req=r.request();
   if(req.url().startsWith(local.origin+'/'))return r.continue();
   if(req.method()!=='GET'||!permitted.has(req.url()))return r.abort();
   if(!fetched.has(req.url()))fetched.set(req.url(),execFileSync('curl',['-fsSL','--max-time','20',req.url()],{maxBuffer:12_000_000}));
   return r.fulfill({body:fetched.get(req.url()),contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'}});
  });
  for(const mode of ['text','scanned']){
   await page.goto(start);
   const active=page.locator('[data-scanned-pdf-alternative]');
   await page.locator('[name=pdf]').waitFor();
   assert.equal(await active.innerText(),expected);
   assert.equal(await active.evaluate(a=>a.href),target);
   assert.doesNotMatch(await page.locator('#tool-note').innerText(),/will be added|مرحلة لاحقة/);
   await page.locator('[name=pdf]').setInputFiles({name:mode+'.pdf',mimeType:'application/pdf',buffer:files[mode]});
   await page.locator('#tool-form button[type=submit]').click();
   const download=page.locator('#result-download');
   await download.waitFor({state:'visible',timeout:30000});
   const [d]=await Promise.all([page.waitForEvent('download'),download.click()]);
   const output=(await readFile(await d.path(),'utf8')).trim();
   assert.match(output,/^--- (?:Page|صفحة) 1 ---/);
   if(mode==='text')assert.match(output,/Selectable fixture text/);
   else assert.match(output,/^--- (?:Page|صفحة) 1 ---$/);
  }
  await Promise.all([page.waitForURL(target),page.locator('[data-scanned-pdf-alternative]').click()]);
  await page.locator('#tool-form input[type=file]').waitFor();
  assert.equal(await page.locator('main').getAttribute('data-tool-page'),'scanned-pdf-ocr');
  await page.close();
  console.log(prefix || '/ar','text and image-only fixtures plus working OCR destination verified');
 }
} finally {
 await browser?.close();
 await new Promise((resolve,reject)=>local.server.close(err=>err?reject(err):resolve()));
}

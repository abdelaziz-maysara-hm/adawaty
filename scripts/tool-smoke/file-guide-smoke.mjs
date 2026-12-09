/** Run in the repository with Playwright and Python libraries Pillow, python-docx,
 * python-pptx, openpyxl. CHROME_PATH can point at a compatible installed Chromium.
 * Only pinned GET requests for browser-engine modules leave the local origin.
 * The generated documents and every download stay in a temporary directory.
 */
import { chromium } from 'playwright';
import { startServer } from './server.mjs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
const dest = mkdtempSync(join(tmpdir(), 'adawaty-file-guides-'));
const f = (x) => join(dest, x);
const python = process.env.PYTHON || 'python3';
const root = fileURLToPath(new URL('../..', import.meta.url));
const verifyZip=(original,zip,dir)=>{
 const script="import zipfile,sys; a=zipfile.ZipFile(sys.argv[1]); b=zipfile.ZipFile(sys.argv[2]); src=[x for x in a.namelist() if x.startswith(sys.argv[3]) and not x.endswith('/')]; assert len(src)==2 and len(b.namelist())==2; assert all(a.read(x)==b.read(name) for x,name in zip(src,b.namelist())); print(b.namelist())";
 return execFileSync(python,['-c',script,f(original),zip,dir]).toString().trim();
};
let local;
let b;
try {
 execFileSync(python, [fileURLToPath(new URL('file-guide-fixtures.py', import.meta.url)), dest]);
 local = await startServer(root);
 const host = local.origin;
 b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
 const vendor = new Map();

  for(const [pref,width] of [['',390],['/en',1280]]){
   const p=await b.newPage({viewport:{width,height:840},acceptDownloads:true});
   const allowed=new Set(['https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm','https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs']);
   await p.route('**/*',r=>{
    const u=r.request().url();
    if(u.startsWith(host+'/'))return r.continue();
    if(!allowed.has(u)||r.request().method()!=='GET')return r.abort();
    if(!vendor.has(u))vendor.set(u,execFileSync('curl',['-fsSL','--max-time','15',u],{maxBuffer:8*1024*1024}));
    return r.fulfill({body:vendor.get(u),contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'}});
   });
   const run=async(id,files,fields={},download=true)=>{
    const response = await p.goto(host + pref + '/tools/' + id + '/');
    assert.equal(response.status(), 200);
    assert.equal(await p.locator('.product-about h3').count(), 3);
    for(const [k,v] of Object.entries(files))await p.locator('[name="'+k+'"]').setInputFiles(Array.isArray(v)?v.map(f):f(v));
    for(const [k,v] of Object.entries(fields)){
     const x=p.locator('[name="'+k+'"]');if(await x.evaluate(e=>e.tagName)==='SELECT')await x.selectOption(v);else await x.fill(v);
    }
    await p.locator('#tool-form [type="submit"]').click(); await p.locator('#tool-result').waitFor({state:'visible',timeout:16000});
    const text=await p.locator('#result-value').textContent(), detail=await p.locator('#result-details').textContent();
    const link=p.locator('#result-download');
    if(!download)return {text,detail,label:await p.locator('#result-label').textContent()};
    if(!await link.isVisible())throw new Error(id+': '+text+(await p.locator('#result-label').textContent())+' '+detail);
    const [dl]=await Promise.all([p.waitForEvent('download'),link.click()]);
    const filename=dl.suggestedFilename(), path=join(dest,'download-'+filename);await dl.saveAs(path);
    return {filename,path,bytes:readFileSync(path),text,detail};
   };
   let out=await run('text-file-duplicate-line-remover',{file:'repeated.txt'});assert.equal(out.bytes.toString(),'zebra\npear\nPear');console.log(pref,'dedup',out.filename);
   out=await run('gzip-file-compressor',{file:'note.txt'});assert.deepEqual(gunzipSync(out.bytes),readFileSync(f('note.txt')));console.log(pref,'gzip',out.filename);
   out=await run('gzip-file-decompressor',{file:'note.txt.gz'},{filename:'restored.txt'});assert.deepEqual(out.bytes,readFileSync(f('note.txt')));console.log(pref,'gunzip',out.filename);
   out=await run('multi-file-sha256-manifest',{files:['repeated.txt','note.txt']});
   const manifest=JSON.parse(out.bytes); assert.equal(manifest.algorithm,'SHA-256');
   for(const entry of manifest.files){assert.equal(entry.sha256,createHash('sha256').update(readFileSync(f(entry.name))).digest('hex'));assert.equal(entry.size,readFileSync(f(entry.name)).length);} assert.equal(manifest.files.length,2); console.log(pref,'manifest',out.filename);
   out=await run('extract-images-from-word',{word:'pictures.docx'});console.log(pref,'Word',out.filename,verifyZip('pictures.docx',out.path,'word/media/'));
   out=await run('extract-images-from-powerpoint',{powerpoint:'pictures.pptx'});console.log(pref,'PPTX',out.filename,verifyZip('pictures.pptx',out.path,'ppt/media/'));
   out=await run('csv-to-excel-converter',{file:'table.csv'},{delimiter:'semicolon'});
   const rows=JSON.parse(execFileSync(python,['-c',"import openpyxl,sys,json; w=openpyxl.load_workbook(sys.argv[1]); print(json.dumps(list(w['Sheet1'].values)))",out.path]));
   assert.deepEqual(rows,[['name','code'],['North;West','0012'],['مثال','0042']]); console.log(pref,'csv→xlsx',out.filename);
   out=await run('image-average-color-picker',{image:'blue.png'},{paletteSize:'3'},false);assert.equal(out.text,'#204080');console.log(pref,'color',out.text,out.detail);
   const empty=await run('extract-images-from-word',{word:'text-only.docx'},{},false);assert.match(empty.label+empty.text+empty.detail,/embedded images|صور مضمّنة/);
   const transparent=await run('image-average-color-picker',{image:'transparent.png'},{paletteSize:'3'},false);assert.match(transparent.label+transparent.text+transparent.detail,/opaque pixels|بكسلات معتمة/);
   await p.close();
  }
} finally {
 await b?.close();
 if (local) await new Promise((resolve, reject) => local.server.close((error) => error ? reject(error) : resolve()));
 rmSync(dest, { recursive: true, force: true });
}


export const cases={
'months-between-dates-calculator':[{startDate:'2024-01-15',endDate:'2024-03-14'},{startDate:'2024-01-15',endDate:'2025-03-15'}],
'week-number-calculator':[{date:'2021-01-01'},{date:'2021-01-04'}],
'html-tag-counter':[{html:'<main><P>One</P><p>Two</p></main>'},{html:'<img src="a.png"><br>'}],
'html-heading-extractor':[{html:'<main><h2>First <em>section</em></h2><h3>Sub</h3></main>'},{html:'<header><H1>A &amp; B</H1></header>'}],
'markdown-link-extractor':[{markdown:'[Guide](https://example.test/start) ![Pic](https://example.test/a.png)'},{markdown:'[Local](/docs) [Other](https://example.test "note")'}],
'csv-column-extractor':[{csv:'name,city\nA,Cairo\nB,Giza',delimiter:'comma',column:2},{csv:'name;label\nA;"North;West"\nB;',delimiter:'semicolon',column:2}],
'json-flattener':[{json:'{"user":{"name":"Ali","roles":["red","blue"]}}'},{json:'{"x":{},"y":[],"n":null}'}],
'text-file-merger':[{files:[{name:'one.txt',text:'First'},{name:'two.txt',text:'Second'}]},{files:[{name:'note.txt',text:'أدواتي'}]}],
'json-path-extractor':[{json:'{"users":[{"name":"Ali"},{"name":"Sara"}]}',path:'users[1].name'},{json:'{"user":{"city":"Cairo"}}',path:'user.city'}],
'json-to-xml-converter':[{json:'{"name":"A & B","count":2}',root:'record'},{json:'{"items":["a","b"]}',root:'root'}],
'css-specificity-calculator':[{selector:'#app .card:hover > h2::before'},{selector:'ul li.active'}],
'sitemap-entry-generator':[{url:'https://example.test/page?a=1&b=2',changeFrequency:'weekly',priority:0.8},{url:'https://example.test/page',changeFrequency:'monthly',priority:1}],
'url-slug-generator':[{title:'Best 10 Free Tools!',case:'lower'},{title:'أفضل أدوات 2026!',case:'keep'}],
'grade-calculator':[{earned:18,total:20},{earned:17,total:20}],
'xml-formatter':[{xml:'<catalog><entry>Text</entry></catalog>'},{xml:'<a><b/></a>'}],
'list-intersection':[{first:'Apple\nOrange\nBanana\nApple',second:'Banana\nApple\nMango'},{first:'apple\nApple',second:'Apple'}],
'list-union':[{first:'Apple\nOrange',second:'Orange\nBanana'},{first:' red \n\nBlue',second:'red\nblue'}],
'list-difference':[{first:'Apple\nOrange\nBanana',second:'Banana\nMango'},{first:'Apple\nApple\nBanana',second:'banana'}],
'text-diff-checker':[{original:'first\nold',changed:'first\nnew'},{original:'same\ntext',changed:'same\ntext'}],
'text-file-line-sorter':[{file:{name:'list.txt',text:'zebra\r\npear\r\napple'}},{file:{name:'gaps.txt',text:'pear\n\napple'}}]
};

import assert from 'node:assert/strict';
import {getToolDefinition} from '../../src/product/tool-definitions.js';

export const expected={
'months-between-dates-calculator':['1','14'],
'week-number-calculator':['53','1'],
'html-tag-counter':[{p:2,main:1},{br:1,img:1}],
'html-heading-extractor':['H2\tFirst section\nH3\tSub','H1\tA & B'],
'markdown-link-extractor':['https://example.test/start\tGuide','/docs\tLocal\nhttps://example.test\tOther'],
'csv-column-extractor':['city\nCairo\nGiza','label\nNorth;West\n'],
'json-flattener':[{'user.name':'Ali','user.roles.0':'red','user.roles.1':'blue'},{x:{},y:[],n:null}],
'text-file-merger':['===== one.txt =====\nFirst\n\n===== two.txt =====\nSecond','===== note.txt =====\nأدواتي'],
'json-path-extractor':['"Sara"','"Cairo"'],
'json-to-xml-converter':['<?xml version="1.0" encoding="UTF-8"?>\n<record>\n  <name>A &amp; B</name>\n  <count>2</count>\n</record>\n','<?xml version="1.0" encoding="UTF-8"?>\n<root>\n  <items>\n    <item>a</item>\n    <item>b</item>\n  </items>\n</root>\n'],
'css-specificity-calculator':['0-1-2-2','0-0-1-2'],
'sitemap-entry-generator':['<url>\n  <loc>https://example.test/page?a=1&amp;b=2</loc>\n  <changefreq>weekly</changefreq>\n  <priority>0.8</priority>\n</url>','<url>\n  <loc>https://example.test/page</loc>\n  <changefreq>monthly</changefreq>\n  <priority>1.0</priority>\n</url>'],
'url-slug-generator':['best-10-free-tools','أفضل-أدوات-2026'],
'grade-calculator':['90%','85%'],
'xml-formatter':['<catalog>\n  <entry>Text</entry>\n</catalog>','<a>\n  <b/>\n</a>'],
'list-intersection':['Apple\nBanana','Apple'],
'list-union':['Apple\nOrange\nBanana','red\nBlue\nblue'],
'list-difference':['Apple\nOrange','Apple\nBanana'],
'text-diff-checker':['+1 / -1','0'],
'text-file-line-sorter':['apple\npear\nzebra','apple\npear\n'],
};
export const downloads=new Set(['html-heading-extractor','markdown-link-extractor','csv-column-extractor','text-file-merger','json-path-extractor','json-to-xml-converter','list-intersection','list-union','list-difference','text-file-line-sorter']);
export function compare(value,want,lang,id){
 if(typeof want==='string') assert.equal(value,want,`${id}/${lang}`);
 else assert.deepEqual(JSON.parse(value),want,`${id}/${lang}`);
}
const toFile=({name,text})=>new File([text],name,{type:'text/plain'});
for(const [id,args] of Object.entries(cases)){
 if(id==='html-heading-extractor') continue; // Native DOMParser runs in the Chromium route smoke.
 const t=getToolDefinition(id);
 for(const lang of ['ar','en']) for(const [i,input] of args.entries()){
  const a={...input};
  if(a.file)a.file=toFile(a.file);
  if(a.files)a.files=a.files.map(toFile);
  const r=await (t.calculate??t.process)(a,lang);
  compare(r.download?await r.download.blob.text():r.value,expected[id][i],lang,id);
  if(id==='week-number-calculator') assert.equal(r.details,'2021');
  if(id==='grade-calculator') assert.ok(r.label.endsWith(i===0?'A':'B'));
 }
}
for(const lang of ['ar','en']){
 assert.throws(()=>getToolDefinition('months-between-dates-calculator').calculate({startDate:'2024-05-01',endDate:'2024-04-01'},lang));
 assert.throws(()=>getToolDefinition('grade-calculator').calculate({earned:21,total:20},lang));
 await assert.rejects(()=>getToolDefinition('json-path-extractor').process({json:'{"user":{}}',path:'user.name'},lang));
}
console.log('38 worked non-DOM guide cases and three invalid inputs verified in both languages.');

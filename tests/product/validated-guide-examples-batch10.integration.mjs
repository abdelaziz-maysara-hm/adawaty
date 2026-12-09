export const cases={
'query-string-builder':[ {json:'{"q":"two words","tag":["red","blue"],"x":null}'}, {json:'{"x":false,"n":0}'} ],
'date-difference-calculator':[{startDate:'2024-02-28',endDate:'2024-03-01'},{startDate:'2024-03-01',endDate:'2024-02-28'}],
'date-add-subtract-calculator':[{startDate:'2024-02-28',operation:'add',amount:2,unit:'days'},{startDate:'2024-01-31',operation:'add',amount:1,unit:'months'}],
'inclusive-date-range-calculator':[{startDate:'2024-02-28',endDate:'2024-03-01'},{startDate:'2024-03-01',endDate:'2024-03-01'}],
'decimal-hours-to-time-calculator':[{decimalHours:7.75},{decimalHours:1.1}],
'age-calculator':[{birthDate:'2000-01-15',referenceDate:'2024-03-20'},{birthDate:'2024-02-10',referenceDate:'2024-03-05'}],
'rgb-to-hex-converter':[{red:64,green:128,blue:255},{red:0,green:15,blue:16}],
'rgb-to-hsl-converter':[{red:255,green:0,blue:0},{red:128,green:128,blue:128}],
'html-entity-encoder-decoder':[{operation:'encode',text:'<a>&'},{operation:'decode',text:'&lt;a&gt;&amp; &nbsp;'}],
'csv-to-json-converter':[{csv:'name,score\nAli,95'},{csv:'city,note\nCairo,"hot, dry"'}],
'json-to-csv-converter':[{json:'[{"name":"Ali","score":95},{"name":"Sara","city":"Cairo"}]'},{json:'[{"note":"hot, dry"}]'}],
'unicode-code-point-converter':[{text:'A🚀',operation:'encode'},{text:'U+0628 U+0041',operation:'decode'}],
'url-domain-extractor':[{text:'https://example.test/a https://example.test/b https://sub.example.test/a broken'},{text:'https://EXAMPLE.test:8080/a https://example.test/b'}],
'url-parser':[{url:'https://example.test:8080/tools?x=1&x=2#results'},{url:'https://example.test:443/a'}],
'url-query-parameter-remover':[{text:'https://example.test/a?utm_source=x#top https://example.test/b?keep=y'},{text:'https://example.test:8080/a%20b?x=1#s'}],
'line-prefix-adder':[{text:'First\n\nThird',affix:'- '},{text:'a\r\nb',affix:'> '}],
'line-suffix-adder':[{text:'a\nb',affix:','},{text:'a\n\nb',affix:'!'}],
'list-frequency-table':[{items:'Apple\nBanana\nApple\napple'},{items:' pear \n\npear\napple'}],
'list-chunker':[{items:'A\nB\nC\nD\nE',size:2},{items:' A \n\nB',size:3}],
'anagram-checker':[{first:'Listen',second:'Silent!'},{first:'باب',second:'تاب'}]
};

import assert from 'node:assert/strict';
import {getToolDefinition} from '../../src/product/tool-definitions.js';

export const expected = {
  'query-string-builder': ['?q=two+words&tag=red&tag=blue&x=', '?x=false&n=0'],
  'date-difference-calculator': ['2','2'],
  'date-add-subtract-calculator': ['2024-03-01','2024-03-02'],
  'inclusive-date-range-calculator': ['3','1'],
  'decimal-hours-to-time-calculator': ['7:45:00','1:06:00'],
  'age-calculator': ['8,831','24'],
  'rgb-to-hex-converter': ['#4080FF','#000F10'],
  'rgb-to-hsl-converter': ['hsl(0, 100.0%, 50.0%)','hsl(0, 0.0%, 50.2%)'],
  'html-entity-encoder-decoder': ['&lt;a&gt;&amp;','<a>& &nbsp;'],
  'csv-to-json-converter': [[{name:'Ali', score:'95'}],[{city:'Cairo',note:'hot, dry'}]],
  'json-to-csv-converter': ['name,score,city\nAli,95,\nSara,,Cairo','note\n"hot, dry"'],
  'unicode-code-point-converter': ['U+0041 U+1F680','بA'],
  'url-domain-extractor': ['example.test\nsub.example.test','example.test'],
  'url-parser': [
     {protocol:'https',hostname:'example.test',port:'8080',pathname:'/tools',query:{x:'2'},fragment:'results'},
     {protocol:'https',hostname:'example.test',port:'',pathname:'/a',query:{},fragment:''},
  ],
  'url-query-parameter-remover': ['https://example.test/a\nhttps://example.test/b','https://example.test:8080/a%20b'],
  'line-prefix-adder': ['- First\n- \n- Third','> a\n> b'],
  'line-suffix-adder': ['a,\nb,','a!\n!\nb!'],
  'list-frequency-table': ['2\tApple\n1\tapple\n1\tBanana','2\tpear\n1\tapple'],
  'list-chunker': ['A\nB\n\nC\nD\n\nE','A\nB'],
  'anagram-checker': [{en:'Anagrams',ar:'متطابقان'},{en:'Not anagrams',ar:'غير متطابقين'}],
};
for(const [id,args] of Object.entries(cases)) {
 const tool=getToolDefinition(id);
 for(const lang of ['ar','en']) for(const [i,input] of args.entries()) {
  const r=await (tool.calculate??tool.process)(input,lang); const want=expected[id][i];
  if(r.download) assert.equal(await r.download.blob.text(),want,id);
  else if(id==='date-add-subtract-calculator') assert.equal(r.details,want,id);
  else if(id==='age-calculator') assert.ok(r.details.includes(want),id);
  else if(id==='date-difference-calculator') assert.match(r.value,/^2 /,id);
  else if(id==='anagram-checker') assert.equal(r.value,want[lang],id);
  else if(typeof want==='object') assert.deepEqual(JSON.parse(r.value),want,id);
  else assert.equal(r.value,want,id);
 }
}
assert.throws(()=>getToolDefinition('csv-to-json-converter').calculate({csv:'x,x\na,b'},'en'));
assert.throws(()=>getToolDefinition('inclusive-date-range-calculator').calculate({startDate:'2024-03-02',endDate:'2024-03-01'},'ar'));
assert.throws(()=>getToolDefinition('rgb-to-hex-converter').calculate({red:256,blue:0,green:0},'en'));
await assert.rejects(()=>getToolDefinition('url-query-parameter-remover').process({text:'https://example.test/ broken'},'en'));
console.log('40 guide examples verified in both languages, including six tools’ downloadable text and TSV.');

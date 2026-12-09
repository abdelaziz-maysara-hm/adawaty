export const cases={
'json-array-sorter':[{json:'[{"n":10},{"n":2}]',property:'n',direction:'ascending'},{json:'[{"name":"A"},{"name":"B"}]',property:'name',direction:'descending'}],
'json-key-sorter':[{json:'{"z":1,"a":{"y":2,"b":3}}'},{json:'[{"z":1,"a":2},{"name":"second"}]'}],
'json-merge':[{base:'{"m":{"a":1},"list":[1],"v":true}',overlay:'{"m":{"b":2},"list":[2],"v":"new"}'},{base:'{"x":[1]}',overlay:'{"x":null}'}],
'json-minifier':[{json:'{ "a": "one two", "b": true }'},{json:'[ 1, 2, 3 ]'}],
'json-property-remover':[{json:'[{"note":"x","name":"A"},{"name":"B","note":"y"}]',property:'note'},{json:'{"note":"x","nested":{"note":"y"}}',property:'note'}],
'json-validator':[{json:'[1,2,3]'},{json:'null'}],
'json-string-escaper':[{operation:'escape',text:'Line\n"A"'},{operation:'unescape',text:'Line\\n\\"A\\"'}],
'javascript-string-escape-tool':[{text:`it's "ok"\nnext`},{text:'a\\b'}],
'query-string-parser':[{query:'https://example.test/s?q=two+words&tag=a&tag=b#top'},{query:'x=%26&empty='}],
'regex-escape-tool':[{text:'$10.00 (sale)'},{text:'a+b?'}],
'regex-tester':[{pattern:'(cat)',flags:'i',text:'Cat dog cat'},{pattern:'dog',flags:'g',text:'cat'}],
'semver-calculator':[{versionA:'1.4.0',versionB:'1.4.0-beta.1'},{versionA:'2.3.4+one',versionB:'2.3.4+two'}],
'cron-expression-builder':[{minute:'0',hour:'9',day:'*',month:'*',weekday:'1-5'},{minute:'*/15',hour:'*',day:'*',month:'*',weekday:'*'}],
'cron-expression-parser':[{expression:'0 9 * * 1-5'},{expression:'*/15 * * * *'}],
'csv-header-renamer':[{csv:'name,city\nA,Cairo',delimiter:'comma',column:1,header:'full_name'},{csv:'id;city\n1;Cairo',delimiter:'semicolon',column:2,header:'town'}],
'csv-row-sorter':[{csv:'name,score\nA,10\nB,2',delimiter:'comma',column:2,direction:'ascending'},{csv:'name;city\nA;Cairo\nB;Alexandria',delimiter:'semicolon',column:2,direction:'descending'}],
'csv-row-filter':[{csv:'name,city\nA,Cairo\nB,New Cairo\nC,Giza',delimiter:'comma',column:2,query:'cairo',mode:'equals'},{csv:'name,city\nA,Cairo\nB,New Cairo\nC,Giza',delimiter:'comma',column:2,query:'cairo',mode:'contains'}],
'csv-transposer':[{csv:'name,A,B\ncity,Cairo,Giza',delimiter:'comma'},{csv:'a,b\nc',delimiter:'comma'}],
'csv-to-markdown-table':[{csv:'name,city\nA,Cairo',delimiter:'comma'},{csv:'name;note\nA;x|y',delimiter:'semicolon'}],
'html-comment-remover':[{html:'<p>A</p><!-- note --><p>B</p>'},{html:'<div><!--first\nsecond-->Text</div>'}]
};

import assert from 'node:assert/strict';
import {getToolDefinition} from '../../src/product/tool-definitions.js';

export const expected={
'json-array-sorter':[[{n:2},{n:10}],[{name:'B'},{name:'A'}]],
'json-key-sorter':['{\n  "a": {\n    "b": 3,\n    "y": 2\n  },\n  "z": 1\n}','[\n  {\n    "a": 2,\n    "z": 1\n  },\n  {\n    "name": "second"\n  }\n]'],
'json-merge':[{m:{a:1,b:2},list:[1,2],v:'new'},{x:null}],
'json-minifier':['{"a":"one two","b":true}','[1,2,3]'],
'json-property-remover':[[{name:'A'},{name:'B'}],{nested:{note:'y'}}],
'json-validator':[{en:'Valid',ar:'صالح'},{en:'Valid',ar:'صالح'}],
'json-string-escaper':['Line\\n\\"A\\"','Line\n"A"'],
'javascript-string-escape-tool':[`it\\'s \\"ok\\"\\nnext`,'a\\\\b'],
'query-string-parser':[{q:'two words',tag:['a','b']},{x:'&',empty:''}],
'regex-escape-tool':['\\$10\\.00 \\(sale\\)','a\\+b\\?'],
'regex-tester':['2','0'],
'semver-calculator':['A > B','='],
'cron-expression-builder':['0 9 * * 1-5','*/15 * * * *'],
'cron-expression-parser':[{en:'0 — 9 — Mon–Fri',ar:'0 — 9 — اثنين–جمعة'},{en:'every 15 minute(s) — every hour',ar:'كل 15 دقيقة — كل ساعة'}],
'csv-header-renamer':['full_name,city\nA,Cairo','id;town\n1;Cairo'],
'csv-row-sorter':['name,score\nB,2\nA,10','name;city\nA;Cairo\nB;Alexandria'],
'csv-row-filter':['name,city\nA,Cairo','name,city\nA,Cairo\nB,New Cairo'],
'csv-transposer':['name,city\nA,Cairo\nB,Giza','a,c\nb,'],
'csv-to-markdown-table':['| name | city |\n| --- | --- |\n| A | Cairo |','| name | note |\n| --- | --- |\n| A | x\\|y |'],
'html-comment-remover':['<p>A</p><p>B</p>','<div>Text</div>'],
};
export const downloads=new Set(['json-array-sorter','json-property-remover','csv-header-renamer','csv-row-sorter','csv-row-filter','csv-transposer','csv-to-markdown-table','html-comment-remover']);
export function compare(value,want,lang,id){
 if(typeof want==='string') assert.equal(value,want,`${id}/${lang}`);
 else if(Object.hasOwn(want,lang)) assert.equal(value,want[lang],`${id}/${lang}`);
 else assert.deepEqual(JSON.parse(value),want,`${id}/${lang}`);
}
for(const [id,args] of Object.entries(cases)){
 if(id==='html-comment-remover') continue; // A native DOMParser is required; the Chromium smoke exercises both examples.
 const tool=getToolDefinition(id);
 for(const lang of ['ar','en']) for(const [i,input] of args.entries()){
  const r=await (tool.calculate??tool.process)(input,lang);
  compare(r.download?await r.download.blob.text():r.value,expected[id][i],lang,id);
  if(id==='json-validator') assert.ok(r.label.includes(i===0?'array':'null'));
  if(id==='regex-tester'&&i===0) assert.match(r.details,/@8.*cat/);
 }
}
for(const [id,input] of [
 ['json-validator',{json:'[1,]'}],['json-string-escaper',{operation:'unescape',text:'Dangling\\'}],
 ['semver-calculator',{versionA:'invalid',versionB:'1.0.0'}],
 ['cron-expression-parser',{expression:'* * * * * *'}],
 ['regex-tester',{pattern:'(',flags:'i',text:'cat'}],
]) for(const lang of ['ar','en']) assert.throws(()=>getToolDefinition(id).calculate(input,lang),id);
console.log('38 worked non-DOM inputs in both languages and five invalid input contracts verified.');

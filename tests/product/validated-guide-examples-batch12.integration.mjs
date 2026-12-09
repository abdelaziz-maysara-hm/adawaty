export const cases={
'twitter-card-generator':[{title:'A & B',description:'Preview',image:'https://example.test/card.png',site:'@example'},{title:'Tools',description:'An "example"',image:'https://example.test/x.png?a=1&b=2',site:'@example'}],
'meta-tag-generator':[{title:'A & B',description:'Example',keywords:'tools,notes',robots:'noindex,follow'},{title:'Tools',description:'A "quote"',keywords:'tools',robots:'index,follow'}],
'open-graph-generator':[{title:'A & B',description:'Notes',url:'https://example.test/guide',image:'https://example.test/card.png'},{title:'Tools',description:'Website',url:'https://example.test/tools?x=1&y=2',image:'https://example.test/x.png'}],
'robots-txt-generator':[{domain:'https://example.test/',disallow:'admin/\n\n/private/'},{domain:'https://example.test/',disallow:''}],
'canonical-tag-generator':[{url:'https://example.test/guide?x=1&y=2'},{url:'https://example.test:443/page'}],
'serp-snippet-preview':[{title:'Tool guide',url:'https://example.test/guide',description:'Simple notes.'},{title:'A',url:'https://example.test/',description:'Example'}],
'wcag-contrast-checker':[{foreground:'#000',background:'#fff'},{foreground:'#777777',background:'#ffffff'}],
'color-tint-shade-generator':[{color:'#000000',mode:'tint',amount:50},{color:'#ffffff',mode:'shade',amount:25}],
'css-glassmorphism-generator':[{opacity:20,blur:12,radius:16},{opacity:50,blur:0,radius:8}],
'css-gradient-generator':[{angle:90,color1:'#000000',color2:'#ffffff'},{angle:360,color1:'#ff0000',color2:'#0000ff'}],
'arc-length-calculator':[{radius:10,angle:90},{radius:5,angle:180}],
'arithmetic-sequence-calculator':[{first:3,difference:4,term:10},{first:10,difference:-2,term:4}],
'arithmetic-series-sum-calculator':[{first:3,difference:4,terms:10},{first:10,difference:-2,terms:4}],
'chord-length-calculator':[{radius:10,angle:60},{radius:5,angle:180}],
'herons-formula-calculator':[{a:3,b:4,c:5},{a:6,b:8,c:10}],
'geometric-mean-calculator':[{values:'4, 9'},{values:'2\n8'}],
'harmonic-mean-calculator':[{values:'2, 6'},{values:'4\n4'}],
'logarithm-calculator':[{number:1000,base:10},{number:8,base:2}],
'number-base-converter':[{value:'1010',fromBase:'2',toBase:'10'},{value:'255',fromBase:'10',toBase:'16'}],
'percentage-error-calculator':[{observed:9.5,actual:10},{observed:12,actual:10}]
};

import assert from 'node:assert/strict';
import {getToolDefinition} from '../../src/product/tool-definitions.js';

export const checks = {
 'twitter-card-generator':[['summary_large_image','content="A &amp; B"'],['An &quot;example&quot;','a=1&amp;b=2']],
 'meta-tag-generator':[['<title>A &amp; B</title>','content="noindex,follow"'],['A &quot;quote&quot;','content="index,follow"']],
 'open-graph-generator':[['og:type" content="website"','A &amp; B'],['og:url" content="https://example.test/tools?x=1&amp;y=2"']],
 'robots-txt-generator':[['Disallow: /admin/','Disallow: /private/','Sitemap: https://example.test/sitemap.xml'],['User-agent: *','Allow: /','Sitemap: https://example.test/sitemap.xml']],
 'canonical-tag-generator':['<link rel="canonical" href="https://example.test/guide?x=1&amp;y=2">','<link rel="canonical" href="https://example.test/page">'],
 'serp-snippet-preview':['Tool guide\nhttps://example.test/guide\nSimple notes.','A\nhttps://example.test/\nExample'],
 'wcag-contrast-checker':['21.00:1','4.48:1'],
 'color-tint-shade-generator':['#808080','#BFBFBF'],
 'css-glassmorphism-generator':[['rgba(255, 255, 255, 0.20)','blur(12px)','border-radius: 16px'],['rgba(255, 255, 255, 0.50)','blur(0px)','border-radius: 8px']],
 'css-gradient-generator':['background: linear-gradient(90deg, #000000, #ffffff);','background: linear-gradient(0deg, #ff0000, #0000ff);'],
 'arc-length-calculator':['15.707963','15.707963'],
 'arithmetic-sequence-calculator':['39','4'],
 'arithmetic-series-sum-calculator':['210','28'],
 'chord-length-calculator':['10','10'],
 'herons-formula-calculator':['6','24'],
 'geometric-mean-calculator':['6','4'],
 'harmonic-mean-calculator':['3','4'],
 'logarithm-calculator':['3','3'],
 'number-base-converter':['10','FF'],
 'percentage-error-calculator':['5%','20%'],
};
for(const [id,args] of Object.entries(cases)) for(const lang of ['ar','en']) for(const [i,input] of args.entries()){
 const result=getToolDefinition(id).calculate(input,lang), want=checks[id][i];
 if(Array.isArray(want)) for(const snippet of want) assert.ok(result.value.includes(snippet),`${id}/${lang}: ${snippet}`);
 else assert.equal(result.value,want,`${id}/${lang}`);
 if(id==='herons-formula-calculator') assert.equal(result.details,i===0?'s = 6':'s = 12');
 if(id==='serp-snippet-preview') assert.ok(result.details.includes(i===0?'13/160':'7/160'));
 if(id==='wcag-contrast-checker') assert.equal(result.details,i===0?'AAA':lang==='ar'?'غير ناجح للنص العادي':'Fails normal text');
 if(id==='robots-txt-generator' && i===1) assert.ok(!result.value.includes('Disallow'));
}
const failures=[
 ['herons-formula-calculator',{a:1,b:2,c:3}],
 ['percentage-error-calculator',{observed:2,actual:0}],
 ['logarithm-calculator',{number:1000,base:1}],
 ['harmonic-mean-calculator',{values:'0, 4'}],
 ['geometric-mean-calculator',{values:'-2, 4'}],
 ['number-base-converter',{value:'12',fromBase:'2',toBase:'10'}],
];
for(const [id,input] of failures) for(const lang of ['ar','en']) assert.throws(()=>getToolDefinition(id).calculate(input,lang),id);
console.log('40 worked guide inputs passed in both languages; six invalid inputs rejected.');

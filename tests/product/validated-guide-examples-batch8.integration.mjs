export const examples={
 'time-addition-calculator':[{time:'23:30',hours:2,minutes:45},{time:'08:15',hours:24,minutes:0}],
 'time-duration-calculator':[{startTime:'22:30',endTime:'01:15'},{startTime:'09:00',endTime:'09:00'}],
 'triangle-circumradius-calculator':[{a:3,b:4,c:5},{a:6,b:8,c:10}],
 'required-final-grade-calculator':[{currentGrade:82,completedWeight:70,targetGrade:85},{currentGrade:60,completedWeight:80,targetGrade:85}],
 'expected-value-calculator':[{outcomes:'0, 10, 50',probabilities:'50, 40, 10'},{outcomes:'-2, 6',probabilities:'50, 50'}],
 'standard-error-calculator':[{standardDeviation:12,sampleSize:100},{standardDeviation:12,sampleSize:25}],
 'css-clamp-calculator':[{minSize:16,maxSize:32,minViewport:320,maxViewport:1200},{minSize:16,maxSize:32,minViewport:400,maxViewport:1200}],
 'text-word-wrapper':[{text:'one two three four five',width:10},{text:'abcdefghijklmn',width:10}],
 'hreflang-tag-generator':[{arabicUrl:'https://example.test/ar/',englishUrl:'https://example.test/en/'},{arabicUrl:'https://example.test/ar/?a=1&b=2',englishUrl:'https://example.test/en/'}],
 'acronym-generator':[{text:'As Soon As Possible'},{text:'Single Sign On'}],
 'binary-to-ip-address':[{binary:'11000000.10101000.00000001.00000001'},{binary:'11000000.00000000.00000010.00000001'}],
 'fuel-economy-calculator':[{distance:500,fuel:40},{distance:400,fuel:20}],
};
import assert from 'node:assert/strict';
import { getToolDefinition } from '../../src/product/tool-definitions.js';

const expected = [
 ['02:15','08:15'], ['2:45','0:00'], ['2.5','5'], ['92%','185%'], ['9','2'], ['1.2','2.4'],
 ['clamp(1rem, 0.6364rem + 1.8182vw, 2rem)','clamp(1rem, 0.5rem + 2vw, 2rem)'],
 ['one two\nthree four\nfive','abcdefghijklmn'], [null,null], ['ASAP','SSO'], ['192.168.1.1','192.0.2.1'], ['12.5 km/L','20 km/L'],
];
for (const [index,[id, inputs]] of Object.entries(examples).entries()) {
 for (const language of ['ar','en']) {
  const calculate = getToolDefinition(id).calculate;
  inputs.forEach((input,i)=>{
   const r=calculate(input,language);
   if (id==='hreflang-tag-generator') {
    assert.equal(r.value.split('\n').length,3);
    assert.match(r.value,/hreflang="x-default" href="https:\/\/example.test\/en\//);
    if (i===1) assert.match(r.value,/a=1&amp;b=2/);
   } else {
    assert.equal(r.value,expected[index][i],`${id}/${language}/${i}`);
   }
   if (id==='fuel-economy-calculator') assert.equal(r.details,i===0?'8 L/100km':'5 L/100km');
   if (id==='time-addition-calculator') assert.match(r.details,/1/);
   if (id==='time-duration-calculator') assert.match(r.details,i===0?/165/:/^0/);
  });
 }
}
for (const [id,input] of [
 ['triangle-circumradius-calculator',{a:1,b:2,c:3}],
 ['expected-value-calculator',{outcomes:'3, 5',probabilities:'10, 20'}],
 ['css-clamp-calculator',{minSize:32,maxSize:16,minViewport:320,maxViewport:1200}],
 ['text-word-wrapper',{text:'',width:10}],
 ['binary-to-ip-address',{binary:'01.0.0.1'}],
]) for (const lang of ['ar','en']) assert.throws(()=>getToolDefinition(id).calculate(input,lang),id);
console.log('24 independently documented input/output examples verified in both languages, plus five invalid inputs.');

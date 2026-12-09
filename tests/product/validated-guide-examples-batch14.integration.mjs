export const cases={
'work-hours-calculator':[{startTime:'09:00',endTime:'17:00',breakMinutes:30},{startTime:'22:00',endTime:'06:00',breakMinutes:45}],
'birthday-countdown-calculator':[{birthDate:'2000-12-10'},{birthDate:'1990-12-09'}],
'julian-day-number-calculator':[{date:'2000-01-01'},{date:'1970-01-01'}],
'weekend-days-between-dates-calculator':[{startDate:'2024-03-01',endDate:'2024-03-03'},{startDate:'2024-03-02',endDate:'2024-03-02'}],
'decimal-degrees-dms-converter':[{direction:'decimal-to-dms',decimal:30.5,degree:30,minute:30,second:0},{direction:'dms-to-decimal',decimal:30.5,degree:-30,minute:30,second:0}],
'geometric-sequence-calculator':[{first:2,ratio:3,term:6},{first:16,ratio:0.5,term:4}],
'geometric-series-sum-calculator':[{first:2,ratio:3,terms:5},{first:5,ratio:1,terms:4}],
'weighted-average-calculator':[{score1:80,weight1:20,score2:90,weight2:30,score3:95,weight3:50},{score1:60,weight1:1,score2:80,weight2:1,score3:100,weight3:2}],
'weighted-course-grade-calculator':[{score1:90,weight1:20,score2:85,weight2:25,score3:88,weight3:25,score4:95,weight4:30},{score1:80,weight1:5,score2:90,weight2:5,score3:80,weight3:5,score4:90,weight4:5}],
'quiz-average-calculator':[{score1:75,score2:80,score3:85,score4:90,score5:95},{score1:50,score2:50,score3:50,score4:50,score5:100}],
'attendance-calculator':[{attended:36,totalClasses:40},{attended:3,totalClasses:4}],
'attendance-goal-calculator':[{attended:32,total:40,target:85},{attended:36,total:40,target:85}],
'allowable-absences-calculator':[{attended:36,total:40,minimum:75},{attended:30,total:40,minimum:75}],
'caesar-cipher':[{text:'Abc xyz!',shift:3},{text:'Def',shift:-3}],
'rot13-converter':[{text:'Hello World!'},{text:'Uryyb Jbeyq!'}],
'palindrome-checker':[{text:'Never odd or even'},{text:'Example'}],
'nato-phonetic-alphabet-converter':[{text:'AB 2'},{text:'XZ'}],
'morse-code-translator':[{text:'SOS 2',operation:'encode'},{text:'... --- ... / ..---',operation:'decode'}],
'word-frequency-analyzer':[{text:'Tools, tools save time.'},{text:'أداة أداة نص'}],
'reading-time-calculator':[{text:Array(100).fill('word').join(' '),speed:200},{text:'One two three four five',speed:100}]
};

import assert from 'node:assert/strict';
import {getToolDefinition} from '../../src/product/tool-definitions.js';

export const outputs=[
 ['7.5','7.25'],['1','0'],['2451545','2440588'],['2','1'],['30° 30′ 0″','-30.5°'],
 ['486','2'],['242','20'],['90.5','85'],['89.75%','85%'],['85%','60%'],
 ['90%','75%'],['14','0'],['8','0'],['Def abc!','Abc'],['Uryyb Jbeyq!','Hello World!'],
 [{ar:'نعم',en:'Yes'},{ar:'لا',en:'No'}],['Alpha Bravo / Two','X-ray Zulu'],['... --- ... / ..---','SOS 2'],
 ['tools: 2\nsave: 1\ntime: 1','أداة: 2\nنص: 1'],['0.50 min','0.05 min'],
];
const LocalDate=globalThis.Date;
class FixedDate extends LocalDate {
 constructor(...args){super(...(args.length?args:[2026,11,9,12]));}
}
try{
 globalThis.Date=FixedDate;
 for(const [ix,[id,args]] of Object.entries(cases).entries()) for(const lang of ['ar','en']) for(const [i,input] of args.entries()){
  const result=getToolDefinition(id).calculate(input,lang), want=outputs[ix][i];
  if(id==='birthday-countdown-calculator') assert.equal(result.value.split(' ')[0],want,id);
  else assert.equal(result.value,typeof want==='object'?want[lang]:want,`${id}/${lang}`);
  if(id==='work-hours-calculator') assert.match(result.details,i===0?/^450 /:/^435 /);
  if(id==='quiz-average-calculator') assert.ok(result.details.includes(i===0?'95%':'100%'));
 }
}finally{globalThis.Date=LocalDate;}
for(const [id,input] of [
 ['work-hours-calculator',{startTime:'09:00',endTime:'09:10',breakMinutes:11}],
 ['weekend-days-between-dates-calculator',{startDate:'2024-03-03',endDate:'2024-03-01'}],
 ['attendance-calculator',{attended:41,totalClasses:40}],
 ['attendance-goal-calculator',{attended:41,total:40,target:85}],
 ['allowable-absences-calculator',{attended:41,total:40,minimum:75}],
]) for(const lang of ['ar','en']) assert.throws(()=>getToolDefinition(id).calculate(input,lang),id);
console.log('40 worked guide examples in both languages and 5 invalid input contracts verified.');

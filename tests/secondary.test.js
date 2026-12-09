import test from 'node:test';
import assert from 'node:assert/strict';
import {h,ordered,normalize,recover,wordCount,classify,pairResult} from '../src/secondary-core.js';
import {units,lessons} from '../src/secondary-content.js';
import {storyChapters} from '../src/secondary-story.js';
import {reviews} from '../src/secondary-reviews.js';
import {grammarCases,grammarMarkup,grammarResult} from '../src/secondary-grammar.js';

test('saved progress accepts known ids and string drafts, removes duplicates, and preserves its own namespace',()=>{
 const ids=['u1-l1','story-1','review-1'];
 assert.deepEqual(recover({completed:['u1-l1','missing','u1-l1','story-1'],notes:{'review-1':'<draft>','u1-l1':12,missing:'x'},theme:'dark'},ids),{completed:['u1-l1','story-1'],notes:{'review-1':'<draft>'},theme:'dark'});
 for(const bad of [null,42,[],{completed:'oops',notes:[],theme:'purple'}])assert.deepEqual(recover(bad,ids),{completed:[],notes:{},theme:'light'});
});
test('learner text remains escaped; bilingual search and word count support Arabic and contractions',()=>{
 assert.equal(h('<img src=x onerror="x"> & \'x\''),'&lt;img src=x onerror=&quot;x&quot;&gt; &amp; &#39;x&#39;');
 assert.equal(normalize('  إِنْجِلِيزِيَّة  '),normalize('انجليزيه'));
 assert.equal(normalize('CULTURE'), 'culture');
 assert.equal(wordCount("I've planned a well-organised trip. مرحبًا!"),6);
});
test('ordering is deterministic, does not mutate data, and preserves the entire explanation attached to each choice',()=>{
 const positions=new Set();
 for(const question of [...lessons.flatMap(l=>l.questions),...storyChapters.flatMap(c=>c.questions),...reviews.flatMap(r=>r.questions)]){
  const original=structuredClone(question),result=ordered(question);
  assert.deepEqual(question,original);assert.deepEqual(ordered(question),result);
  assert.deepEqual(result.choices.toSorted((a,b)=>a.text.localeCompare(b.text)),question.choices.toSorted((a,b)=>a.text.localeCompare(b.text)));
  positions.add(result.choices.findIndex(c=>c.correct));
 }
 assert.equal(positions.size,3);
});
test('classification distinguishes missing, wrong and correct answers without treating omissions as correct',()=>{
 const activity={items:[{answer:'cause',whyAr:'a'},{answer:'effect',whyAr:'b'}]};
 assert.deepEqual(classify(activity,['','effect']).map(x=>[x.answered,x.correct]),[[false,false],[true,true]]);
 assert.equal(classify(activity,['effect','cause']).filter(x=>x.correct).length,0);
});
test('select-two checks reject missing, duplicate, extra, out of range and mixed answers',()=>{
 const question={choices:[{correct:true},{correct:false},{correct:true},{correct:false},{correct:false}]};
 assert.deepEqual(pairResult(question,[2,0]),{answered:true,correct:true});
 assert.deepEqual(pairResult(question,[0,1]),{answered:true,correct:false});
 for(const selected of [[],[0],[0,0],[0,2,3],[-1,2],[0,5],['0',2]])assert.deepEqual(pairResult(question,selected),{answered:false,correct:false});
});
test('each of twelve units connects to a working lab and every authored lab case renders a meaningful result',()=>{
 assert.equal(units.length,12);assert.equal(Object.keys(grammarCases).length,12);
 for(const unit of units){assert.ok(grammarCases[unit.grammarKey],unit.id);assert.match(grammarMarkup(unit.grammarKey),/data-grammar=/);}
 for(const [key,group] of Object.entries(grammarCases)){
  assert.ok(group.cases.length>=3);
  for(let i=0;i<group.cases.length;i++){const result=grammarResult(key,i);assert.ok(result.includes(h(group.cases[i].before)));assert.ok(result.includes(h(group.cases[i].after)));assert.ok(result.includes(h(group.cases[i].why)));}
  assert.equal(grammarResult(key,999),grammarResult(key,0));
 }
 assert.equal(grammarMarkup('missing'),'');
});
test('past perfect and relative transformations preserve the source facts',()=>{
 const lost=grammarCases['past-perfect'].cases.find(c=>c.before.includes('invitation'));
 assert.equal(lost.after,'When I reached the hall, I had already lost the invitation.');
 const sister=grammarCases.relative.cases.find(c=>c.before.includes('only sister'));
 assert.equal(sister.after,'Salma, who lives in Aswan, is my only sister.');
});

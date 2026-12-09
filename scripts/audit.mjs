import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {existsSync,lstatSync,readFileSync,readdirSync} from 'node:fs';
import {dirname,relative,resolve,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {lessons as foundationLessons,levels} from '../src/content.js';
import {listeningByLesson} from '../src/listening.js';
import {lessons,units} from '../src/secondary-content.js';
import {grammarCases} from '../src/secondary-grammar.js';
import {storyChapters} from '../src/secondary-story.js';
import {reviews} from '../src/secondary-reviews.js';

const projectRoot=fileURLToPath(new URL('..',import.meta.url));
const words=text=>String(text).trim().split(/\s+/u).filter(Boolean).length;
const present=text=>typeof text==='string'&&text.trim().length>0;
const arabic=text=>present(text)&&/[\u0621-\u064a]/u.test(text);
const privateParts=new Set(['tmp','test','tests','__tests__','node_modules','.git']);
const testModule=name=>/\.(?:test|spec)\.js$/iu.test(name);

export function auditCourse(base=projectRoot){
 const root=resolve(base);
 for(const file of ['index.html','foundation.html','styles.css','secondary.css','favicon.svg','README.md','CURRICULUM.md','SOURCE_NOTES.md','src/assets/fonts/OFL.txt'])localFile(root,file);
 auditFoundation();
 assert.equal(units.length,12,'Secondary coverage: twelve units are required.');
 assert.equal(lessons.length,60,'Secondary coverage: sixty actual lessons are required.');
 assert.deepEqual(units.map(unit=>unit.number),Array.from({length:12},(_,i)=>i+1));
 const ids=new Set(),questionIds=new Set(),sectionIds=new Set(),passages=new Set(),answerPositions=[0,0,0];
 let sectionCount=0,lessonQuestions=0,readingCount=0,listeningCount=0;
 for(const unit of units){
  unique(ids,unit.id,'course item');assert.equal(unit.id,`u${unit.number}`);
  assert.equal(unit.term,unit.number<=6?1:2,unit.id+': wrong term');
  assert.ok(present(unit.title)&&arabic(unit.titleAr)&&arabic(unit.overviewAr),unit.id+': framing');
  sourcePages(unit);assert.ok(grammarCases[unit.grammarKey],unit.id+': grammar laboratory is missing');
  assert.equal(unit.lessons.length,5,unit.id+': five different lessons are required');
  assert.deepEqual(unit.lessons.map(lesson=>lesson.number),[1,2,3,4,5]);
  for(const lesson of unit.lessons){
   unique(ids,lesson.id,'course item');assert.equal(lesson.id,`${unit.id}-l${lesson.number}`);
   assert.equal(lesson.unitId,unit.id,lesson.id+': broken unit link');assert.equal(lesson.grammarKey,unit.grammarKey,lesson.id+': broken grammar link');
   assert.ok(present(lesson.title)&&arabic(lesson.titleAr),lesson.id+': bilingual title');sourcePages(lesson);
   assert.ok(lesson.pdfPages[0]>=unit.pdfPages[0]&&lesson.pdfPages[1]<=unit.pdfPages[1],lesson.id+': pages fall outside unit');
   assert.ok(lesson.objectivesAr.length>=3&&lesson.objectivesAr.every(arabic),lesson.id+': Arabic objectives');vocabulary(lesson.words,lesson.id);
   assert.ok(lesson.sections.length>=3,lesson.id+': detailed sections');const skills=new Set();
   for(const section of lesson.sections){
    unique(sectionIds,section.id,'section');skills.add(section.id);
    assert.ok(present(section.title)&&section.explanationAr.length>=2&&section.explanationAr.every(arabic),`${lesson.id}/${section.id}: explanation`);
    assert.ok(section.examples.length&&section.examples.every(e=>present(e.en)&&arabic(e.ar)&&arabic(e.noteAr)),`${lesson.id}/${section.id}: explained example`);
    assert.ok(lesson.questions.some(q=>q.skill===section.id),`${lesson.id}/${section.id}: no linked practice`);sectionCount++;
   }
   if([1,4].includes(lesson.number)){
    assert.ok(lesson.reading&&present(lesson.reading.title)&&arabic(lesson.reading.guideAr),lesson.id+': reading guidance');
    assert.ok(words(lesson.reading.text)>=120,lesson.id+': original reading is too short');unique(passages,lesson.reading.text,'original passage');
    assert.ok(lesson.questions.some(q=>q.skill==='reading'),lesson.id+': reading comprehension is missing');readingCount++;
   }
   if([2,3].includes(lesson.number)){
    assert.ok(lesson.listening&&present(lesson.listening.title)&&arabic(lesson.listening.guideAr),lesson.id+': listening guidance');
    assert.ok(words(lesson.listening.script)>=90,lesson.id+': original listening is too short');unique(passages,lesson.listening.script,'original passage');
    assert.ok(lesson.questions.some(q=>q.skill==='listening'),lesson.id+': listening comprehension is missing');listeningCount++;
   }
   assert.ok(lesson.questions.length>=5,lesson.id+': at least five questions');
   for(const q of lesson.questions){
    checkQuestion(q,questionIds);
    assert.ok(skills.has(q.skill)||q.skill==='reading'&&lesson.reading||q.skill==='listening'&&lesson.listening,q.id+': unlinked skill');
    answerPositions[q.choices.findIndex(c=>c.correct)]++;lessonQuestions++;
   }
   activity(lesson.activity,lesson.id);
   assert.ok(present(lesson.speaking.prompt)&&words(lesson.speaking.model)>=15&&arabic(lesson.speaking.guideAr),lesson.id+': useful speaking model');writing(lesson.writing,lesson.id);
  }
 }
 assert.equal(readingCount,24);assert.equal(listeningCount,24);
 assert.ok(answerPositions.every(count=>count>=lessonQuestions*.15),'Secondary keys show a position bias: '+answerPositions);
 for(const [key,group] of Object.entries(grammarCases)){
  assert.ok(units.some(unit=>unit.grammarKey===key),key+': unused grammar group');assert.ok(arabic(group.title)&&group.cases.length>=3,key+': grammar coverage');
  for(const e of group.cases)assert.ok(present(e.label)&&present(e.before)&&present(e.after)&&arabic(e.why),key+': incomplete grammar comparison');
 }
 assert.equal(storyChapters.length,12,'Twelve story chapters are required.');
 for(const [index,chapter] of storyChapters.entries()){
  unique(ids,chapter.id,'course item');assert.equal(chapter.number,index+1);sourcePages(chapter);
  assert.ok(present(chapter.title)&&arabic(chapter.titleAr)&&arabic(chapter.overviewAr)&&Array.isArray(chapter.summaryAr)&&chapter.summaryAr.length>=3&&chapter.summaryAr.every(arabic),chapter.id+': chapter framing');
  assert.ok(chapter.events.length>=4&&chapter.events.every(arabic),chapter.id+': ordered events');
  assert.ok(chapter.analysis.length>=3&&chapter.questions.length>=5,chapter.id+': analysis and questions');const skills=new Set(['events']);
  for(const section of chapter.analysis){
   unique(sectionIds,section.id,'section');skills.add(section.id);assert.ok(arabic(section.title)&&arabic(section.textAr)&&present(section.exampleEn),chapter.id+': analysis evidence');
   assert.ok(chapter.questions.some(q=>q.skill===section.id),`${chapter.id}/${section.id}: no linked practice`);
  }
  for(const q of chapter.questions){checkQuestion(q,questionIds);assert.ok(skills.has(q.skill),q.id+': unlinked story skill');}
  vocabulary(chapter.words,chapter.id);activity(chapter.activity,chapter.id);writing(chapter.writing,chapter.id);
 }
 assert.equal(reviews.length,4,'Four independent reviews are required.');
 for(const [index,review] of reviews.entries()){
  unique(ids,review.id,'course item');assert.equal(review.id,`review-${index+1}`);sourcePages(review);
  assert.ok(arabic(review.title)&&arabic(review.scopeAr)&&arabic(review.descriptionAr),review.id+': review scope');
  assert.ok(words(review.passage)>=120,review.id+': independent passage');unique(passages,review.passage,'original passage');
  assert.ok(review.questions.length>=10&&review.multiQuestions.length>=2&&review.transformations.length>=3,review.id+': mixed review tasks');
  const grammar=units.slice(index*3,index*3+3).map(unit=>unit.grammarKey),skills=new Set(['reading','vocabulary','translation','punctuation','writing',...grammar]);
  for(const q of review.questions){checkQuestion(q,questionIds);assert.ok(skills.has(q.skill),q.id+': skill outside review scope');}
  for(const skill of ['reading','translation','punctuation','writing',...grammar])assert.ok(review.questions.some(q=>q.skill===skill),review.id+': missing '+skill+' practice');
  for(const q of review.multiQuestions)checkQuestion(q,questionIds,5,2);
  for(const t of review.transformations)assert.ok(present(t.prompt)&&present(t.model)&&arabic(t.whyAr),review.id+': explained transformation');writing(review.writing,review.id);
 }
 const runtimeFiles=auditAssets(root);
 return {foundationLessons:foundationLessons.length,units:units.length,lessons:lessons.length,storyChapters:storyChapters.length,reviews:reviews.length,sections:sectionCount,lessonQuestions,questions:questionIds.size,answerPositions,runtimeFiles};
}
function unique(set,value,context){assert.ok(present(value)&&!set.has(value),`Duplicate or empty ${context}: ${String(value).slice(0,80)}`);set.add(value);}
function sourcePages(item){assert.ok(Array.isArray(item.pdfPages)&&item.pdfPages.length===2&&item.pdfPages.every(p=>Number.isInteger(p)&&p>=1&&p<=286)&&item.pdfPages[0]<=item.pdfPages[1]&&present(item.printedPages),item.id+': source pages');}
function vocabulary(entries,id){assert.ok(entries.length>=4&&entries.every(e=>present(e.en)&&arabic(e.ar)&&present(e.example)),id+': vocabulary in context');}
function checkQuestion(q,ids,options=3,correct=1){unique(ids,q.id,'question id');assert.ok(present(q.prompt),q.id+': prompt');assert.equal(q.choices.length,options,q.id+': choice count');assert.equal(new Set(q.choices.map(c=>c.text)).size,options,q.id+': repeated choices');assert.ok(q.choices.every(c=>present(c.text)&&typeof c.correct==='boolean'&&arabic(c.whyAr)),q.id+': each choice needs a key and Arabic explanation');assert.equal(q.choices.filter(c=>c.correct).length,correct,q.id+': correct-answer count');}
function activity(data,id){assert.ok(arabic(data.instructionAr)&&data.categories.length>=2&&new Set(data.categories).size===data.categories.length&&data.items.length>=3,id+': activity structure');assert.ok(data.items.every(i=>present(i.text)&&data.categories.includes(i.answer)&&arabic(i.whyAr)),id+': activity answer or explanation');}
function writing(data,id){assert.ok(present(data.prompt)&&present(data.model)&&data.stepsAr.length>=3&&data.stepsAr.every(arabic)&&data.rubricAr.length>=3&&data.rubricAr.every(arabic),id+': writing workshop');}
function localFile(root,file){const path=resolve(root,file);assert.ok(path.startsWith(root+sep),'Asset escapes project: '+file);assert.ok(existsSync(path)&&lstatSync(path).isFile()&&!lstatSync(path).isSymbolicLink()&&lstatSync(path).size>0,'Missing or invalid local file: '+file);return path;}
function auditAssets(root){
 const entries={'index.html':['./src/secondary-app.js','./secondary.css','./foundation.html'],'foundation.html':['./src/app.js','./styles.css']},runtime=new Set();
 const add=(owner,reference)=>{assert.ok(reference.startsWith('./')||reference.startsWith('../'),owner+': runtime dependency must be relative: '+reference);const path=resolve(root,dirname(owner),reference.split(/[?#]/u)[0]),name=relative(root,path).split(sep).join('/');localFile(root,name);runtime.add(name);};
 for(const [file,expected] of Object.entries(entries)){
  const html=readFileSync(localFile(root,file),'utf8');for(const ref of expected)assert.ok(html.includes(ref),file+': missing '+ref);
  assert.ok(!/<script[^>]+src=["']https?:\/\//iu.test(html),file+': remote runtime script');
  for(const tag of html.match(/<(?:script|link)\b[^>]*>/giu)||[]){const ref=tag.match(/\b(?:src|href)=["']([^"']+)["']/iu)?.[1];if(ref)add(file,ref);}
 }
 for(const file of ['styles.css','secondary.css']){
  const css=readFileSync(localFile(root,file),'utf8');assert.ok(!/@import\s+(?:url\s*\()?\s*["']?https?:/iu.test(css),file+': remote CSS import');
  for(const match of css.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/giu))add(file,match[1]);
 }
 function walk(directory){for(const entry of readdirSync(resolve(root,directory),{withFileTypes:true})){
  const name=`${directory}/${entry.name}`;assert.ok(!entry.isSymbolicLink(),'Runtime symlink is not supported: '+name);
  if(entry.isDirectory()){if(!privateParts.has(entry.name.toLowerCase()))walk(name);}else if(entry.isFile()&&entry.name.endsWith('.js')&&!testModule(entry.name)){
   const path=localFile(root,name),source=readFileSync(path,'utf8');for(const match of source.matchAll(/^\s*(?:import|export)\s+(?:[^'"\n]*?\s+from\s*)?["']([^"']+)["']/gmu))add(name,match[1]);
   const check=spawnSync(process.execPath,['--check',path],{encoding:'utf8',timeout:10000});assert.equal(check.status,0,`${name}: JavaScript syntax failed\n${check.stderr||check.error?.message||''}`);runtime.add(name);
  }
 }}walk('src');return [...runtime].sort();
}
function auditFoundation(){
 assert.equal(foundationLessons.length,24,'Foundation must retain 24 CEFR lessons.');assert.deepEqual(levels.map(l=>l.id),['A1','A2','B1']);assert.deepEqual(levels.map(l=>foundationLessons.filter(x=>x.level===l.id).length),[8,8,8]);assert.equal(new Set(foundationLessons.map(l=>l.id)).size,24);assert.deepEqual(Object.keys(listeningByLesson).sort(),foundationLessons.map(l=>l.id).sort());
 const answers=[0,0,0],listeningAnswers=[0,0,0];for(const l of foundationLessons){
  assert.ok(l.title&&l.theme&&l.scene&&l.outcome&&l.focus?.label&&l.focus?.rule&&l.focus?.example,l.id+': foundation framing');assert.equal(l.words.length,4);assert.ok(l.reading.length>=80&&l.speak.length>=12&&l.write.length>=12);assert.equal(l.questions.length,3);
  const listening=listeningByLesson[l.id];assert.ok(listening.script.length>=100);assert.equal(listening.questions.length,2);
  for(const [questions,positions] of [[l.questions,answers],[listening.questions,listeningAnswers]])for(const q of questions){assert.ok(q.prompt&&q.explain);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);positions[q.answer]++;}
 }assert.deepEqual(answers,[24,24,24]);assert.deepEqual(listeningAnswers,[16,16,16]);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){const r=auditCourse();console.log(`Course audit passed: ${r.units} units, ${r.lessons} secondary lessons, ${r.storyChapters} story chapters, ${r.reviews} reviews; ${r.foundationLessons} CEFR foundation lessons retained. ${r.questions} explained questions; keys ${r.answerPositions.join('/')}; local assets and module syntax verified.`);}

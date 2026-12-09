import test from 'node:test';
import assert from 'node:assert/strict';
import {playAudio,stopAudio,togglePause} from '../src/secondary-audio.js';

test('speech is optional, chunks original text, supports pause, and cancels stale end callbacks',()=>{
 globalThis.window={};let states=[];
 playAudio('Hello.',1,s=>states.push(s));assert.match(states.at(-1),/غير متاح/);
 const spoken=[];let cancels=0;
 const synth={paused:false,cancel(){cancels++;},getVoices(){return [{lang:'en-GB',name:'test'}];},speak(utterance){spoken.push(utterance);},pause(){this.paused=true;},resume(){this.paused=false;}};
 globalThis.window={speechSynthesis:synth,SpeechSynthesisUtterance:class{}};
 globalThis.speechSynthesis=synth;
 globalThis.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 playAudio('First sentence. Second sentence?',.8,s=>states.push(s));
 const first=spoken.at(-1);assert.equal(first.lang,'en-GB');assert.equal(first.rate,.8);first.onstart();assert.match(states.at(-1),/يُقرأ/);
 assert.equal(togglePause(s=>states.push(s)),true);assert.equal(synth.paused,true);
 assert.equal(togglePause(s=>states.push(s)),false);assert.equal(synth.paused,false);
 first.onend();const second=spoken.at(-1);assert.match(second.text,/Second/);
 const count=spoken.length;stopAudio();second.onend();assert.equal(spoken.length,count);
 assert.equal(togglePause(s=>states.push(s)),false);assert.match(states.at(-1),/أولًا/);
 playAudio('New attempt.',1,s=>states.push(s));spoken.at(-1).onerror({error:'unavailable'});assert.match(states.at(-1),/تعذر/);assert.equal(cancels,3);
 delete globalThis.window;delete globalThis.speechSynthesis;delete globalThis.SpeechSynthesisUtterance;
});

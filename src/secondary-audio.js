let active=null,token=0;
export function stopAudio(){token++;active=null;if('speechSynthesis' in window)window.speechSynthesis.cancel();}
export function playAudio(text,rate=1,onState=()=>{}){
 stopAudio();const thisToken=token;
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){onState('الصوت غير متاح في هذا المتصفح؛ افتح النص المكتوب.');return;}
 const chunks=String(text).match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text];let cursor=0;
 const next=()=>{if(thisToken!==token)return;if(cursor>=chunks.length){active=null;onState('انتهى النص. أعد الاستماع أو راجع التفاصيل.');return;}
  active=new SpeechSynthesisUtterance(chunks[cursor++]);active.lang='en-GB';active.rate=rate;
  const voice=speechSynthesis.getVoices().find(voice=>/^en[-_](GB|US)/i.test(voice.lang));if(voice)active.voice=voice;
  active.onstart=()=>{if(thisToken===token)onState('يُقرأ النص الآن. استمع للفكرة ثم التفاصيل.');};
  active.onend=next;active.onerror=event=>{if(thisToken===token){active=null;onState('تعذر إخراج الصوت. يمكنك متابعة التدريب بالنص المكتوب.');}};
  speechSynthesis.speak(active);
 };onState('جارٍ بدء الصوت…');next();
}
export function togglePause(onState=()=>{}){if(!active||!('speechSynthesis' in window)){onState('ابدأ الاستماع أولًا.');return false;}if(speechSynthesis.paused){speechSynthesis.resume();onState('استؤنفت القراءة.');return false;}speechSynthesis.pause();onState('القراءة متوقفة مؤقتًا.');return true;}

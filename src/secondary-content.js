import {units1to3} from './secondary-units-1-3.js';
import {units4to6} from './secondary-units-4-6.js';
import {units7to9} from './secondary-units-7-9.js';
import {units10to12} from './secondary-units-10-12.js';
import {ordered} from './secondary-core.js';
export const units=[...units1to3,...units4to6,...units7to9,...units10to12].sort((a,b)=>a.number-b.number).map(unit=>({...unit,lessons:unit.lessons.map(lesson=>({...lesson,unitId:unit.id,unitNumber:unit.number,grammarKey:unit.grammarKey,questions:lesson.questions.map(ordered)}))}));
export const lessons=units.flatMap(unit=>unit.lessons);
export const sourceUrl='https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/English_language_Sec3_tr1.pdf';

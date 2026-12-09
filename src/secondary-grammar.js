import {h} from './secondary-core.js';
// أزواج أمثلة مراجعة يدويًا؛ المختبر لا يدعي تحليل جملة يكتبها المستخدم.
export const grammarCases={
  "perfect": {
    "title": "المكتمل أم النشاط المستمر؟",
    "cases": [
      {
        "label": "نتيجة مكتملة الآن",
        "before": "We started the report yesterday. It is ready now.",
        "after": "We have finished the report.",
        "why": "نركز على النتيجة الحالية؛ فالمضارع التام البسيط يذكر الإنجاز. لا نضيف yesterday إلى جملة المضارع التام نفسها.",
        "timeline": [
          "started yesterday",
          "finished",
          "now: ready"
        ]
      },
      {
        "label": "نشاط مستمر ومدة",
        "before": "We started checking at nine. We are still checking.",
        "after": "We have been checking the data since nine.",
        "why": "المضارع التام المستمر يبرز النشاط والمدة المتصلة بالحاضر؛ وتأتي نقطة بداية بعد since.",
        "timeline": [
          "nine: began",
          "checking…",
          "now: still checking"
        ]
      },
      {
        "label": "المعلوم والمجهول",
        "before": "The team has checked the data.",
        "after": "The data has been checked by the team.",
        "why": "صار المفعول موضوع الجملة، وبقي الزمن مضارعًا تامًا: has/have + been + التصريف الثالث. تعامل data هنا بوصفها اسمًا جمعيًا مفردًا، ويجوز جمعها في استعمالات أخرى.",
        "timeline": [
          "earlier action",
          "checking completed",
          "now: result"
        ]
      },
      {
        "label": "فعل حالة",
        "before": "I met my tutor in September. I still know her.",
        "after": "I have known my tutor since September.",
        "why": "الفعل know فعل حالة في هذا المعنى؛ نستخدم المضارع التام البسيط مع المدة، ولا نقول have been knowing.",
        "timeline": [
          "September",
          "knowing continues",
          "now"
        ]
      }
    ]
  },
  "reported": {
    "title": "انقل المعنى، وحدد وقت النقل",
    "cases": [
      {
        "label": "خبر ينقل في وقت لاحق",
        "before": "Mona said, “I am preparing the model.”",
        "after": "Mona said that she was preparing the model.",
        "why": "في نقل لاحق من منظور ماضٍ، يتحول am preparing إلى was preparing، ويتغير الضمير I إلى she تبعًا للمتكلمة."
      },
      {
        "label": "أمر مثبت",
        "before": "The teacher said to us, “Check the label.”",
        "after": "The teacher told us to check the label.",
        "why": "نستخدم tell + مفعول + to + مصدر. لا نصوغ الأمر المنقول في صورة خبر بزمن ماضٍ."
      },
      {
        "label": "طلب منفي",
        "before": "The guide said to me, “Please do not touch the glass.”",
        "after": "The guide asked me not to touch the glass.",
        "why": "نحافظ على النفي بوضع not قبل to، ويظل المخاطَب me واضحًا."
      },
      {
        "label": "حقيقة ما زالت صحيحة",
        "before": "The teacher said, “Water freezes at zero degrees Celsius under standard conditions.”",
        "after": "The teacher said that water freezes at zero degrees Celsius under standard conditions.",
        "why": "يمكن إبقاء المضارع للحقيقة المستمرة؛ فالتراجع الزمني لا يغيّر كل فعل دون النظر إلى السياق. والظروف العلمية المذكورة جزء من العبارة."
      }
    ]
  },
  "modals": {
    "title": "كيف تتغير قوة الاستنتاج؟",
    "cases": [
      {
        "label": "استنتاج حاضر قوي",
        "before": "The only classroom key is in Hala’s hand. The door has just opened.",
        "after": "Hala must have the key.",
        "why": "نستخدم must + مصدر هنا للاستنتاج من قرينة، وليس للأمر. لا نحول قوة الاستنتاج إلى نسبة يقين حسابية."
      },
      {
        "label": "إمكان في الماضي",
        "before": "The office was closed when I called. Perhaps the staff had left.",
        "after": "The staff might have left early.",
        "why": "نستخدم might have + التصريف الثالث للتعبير عن احتمال في الماضي. لا نعرف من القرينة وحدها أنه حدث يقينًا."
      },
      {
        "label": "نفي استنتاج ماضٍ",
        "before": "Nour was with us all evening. Someone else sent the parcel then.",
        "after": "Nour cannot have sent the parcel then.",
        "why": "نستخدم cannot have + التصريف الثالث لاستبعاد الحدث في ضوء القرينة المفترضة في المثال."
      },
      {
        "label": "لوم على فعل حدث",
        "before": "I ignored the warning and lost my draft.",
        "after": "I should not have ignored the warning.",
        "why": "نستخدم should not have + التصريف الثالث لمراجعة فعل وقع في الماضي، بخلاف تقديم النصيحة للمستقبل."
      }
    ]
  },
  "adjectives": {
    "title": "الصفة في مكانها",
    "cases": [
      {
        "label": "عدد قبل الاسم",
        "before": "The expedition lasts three days.",
        "after": "It is a three-day expedition.",
        "why": "في الصفة المركبة السابقة للاسم، تبقى day مفردة، ويربط العدد بها واصل. بعد الفعل نقول lasts three days."
      },
      {
        "label": "ظرف ينتهي بـly",
        "before": "The guide is highly respected.",
        "after": "She is a highly respected guide.",
        "why": "لا نضع واصلًا بعد الظرف highly؛ فهو يصف respected. لا نعمم الواصل على كل كلمتين قبل الاسم."
      },
      {
        "label": "إحساس أم مسبب له؟",
        "before": "The film made the pupils feel excited.",
        "after": "The pupils were excited by the exciting film.",
        "why": "تصف excited من شعر بالإثارة، وتصف exciting ما أثار هذا الشعور. لا تعني القاعدة أن كل شخص يأخذ اللاحقة -ed، وكل شيء يأخذ -ing."
      },
      {
        "label": "مركب ثابت بعد الفعل",
        "before": "Her coat has an old-fashioned style.",
        "after": "Her coat is old-fashioned.",
        "why": "تحتفظ بعض المركبات بالواصل بعد الفعل؛ فموضع الصفة وحده لا يمحو واصل المركب الثابت."
      }
    ]
  },
  "causative": {
    "title": "من ينفذ العمل؟",
    "cases": [
      {
        "label": "have مع المنفذ",
        "before": "A technician will repair our projector. We arranged this.",
        "after": "We will have a technician repair our projector.",
        "why": "نستخدم have + شخص + مصدر دون to؛ فالفاعل يرتب العمل، والفني ينفذه."
      },
      {
        "label": "get مع المنفذ",
        "before": "We persuaded a technician to repair our projector.",
        "after": "We got a technician to repair our projector.",
        "why": "نستخدم get + شخص + to + مصدر، بخلاف have + شخص + المصدر المجرد."
      },
      {
        "label": "الاهتمام بالشيء",
        "before": "A technician repaired the projector for us yesterday.",
        "after": "We had the projector repaired yesterday.",
        "why": "نستخدم have + مفعول + تصريف ثالث. لا تعني الجملة أننا أصلحنا الجهاز بأيدينا. والفعل had هنا ماضٍ بسيط، وليس علامة على الماضي التام."
      },
      {
        "label": "إذن بدل الترتيب",
        "before": "The teacher permitted us to use the camera.",
        "after": "The teacher let us use the camera.",
        "why": "نستخدم let + شخص + مصدر دون to، ونستخدم allow + شخص + to + مصدر. الإذن يختلف في المعنى عن تكليف منفذ بالعمل."
      }
    ]
  },
  "reported-questions": {
    "title": "من سؤال مباشر إلى سؤال منقول",
    "cases": [
      {
        "label": "سؤال نعم أو لا",
        "before": "He asked me, “Are you free?”",
        "after": "He asked me if I was free.",
        "why": "نضيف if أو whether، ويعود ترتيب الجملة الخبرية: فاعل ثم فعل. لا نقول if was I."
      },
      {
        "label": "سؤال بأداة",
        "before": "She asked me, “Where do you study?”",
        "after": "She asked me where I studied.",
        "why": "نحفظ أداة الاستفهام where، ونحذف do المساعدة للسؤال، ونرتب I studied عند النقل من منظور ماضٍ."
      },
      {
        "label": "سؤال ماضٍ",
        "before": "He asked her, “Did you enjoy the visit?”",
        "after": "He asked her whether she had enjoyed the visit.",
        "why": "عند التراجع الزمني في هذا السياق، يتحول الماضي البسيط إلى ماضٍ تام. لا نبقي did مع had."
      },
      {
        "label": "فاعل السؤال",
        "before": "They asked, “Who called the office?”",
        "after": "They asked who had called the office.",
        "why": "تمثل who فاعل called، فلا نضيف لها فاعلًا آخر. يحدد السياق إن كان التراجع الزمني مطلوبًا."
      }
    ]
  },
  "past-perfect": {
    "title": "حدثان في الماضي؛ أين نضع العدسة؟",
    "cases": [
      {
        "label": "الحدث الأسبق المكتمل",
        "before": "First the train left. Later I reached the station.",
        "after": "When I reached the station, the train had left.",
        "why": "نستخدم had + التصريف الثالث لتحديد الحدث الذي اكتمل قبل نقطة أخرى في الماضي.",
        "timeline": [
          "train left",
          "I reached station",
          "now"
        ]
      },
      {
        "label": "نشاط ومدة قبل الماضي",
        "before": "We started waiting at ten and were still waiting when the desk opened at eleven.",
        "after": "We had been waiting for an hour when the desk opened.",
        "why": "نستخدم had been + صيغة -ing لإبراز مدة الانتظار السابقة للافتتاح؛ فالتركيز هنا على النشاط المستمر.",
        "timeline": [
          "10: waiting starts",
          "11: desk opens",
          "now"
        ]
      },
      {
        "label": "نتيجة لا مدة",
        "before": "I lost the invitation before I reached the hall.",
        "after": "When I reached the hall, I had already lost the invitation.",
        "why": "فقد الدعوة حدث مكتمل قبل الوصول؛ لذلك نستخدم had lost. لا تحمل had been losing المعنى نفسه هنا.",
        "timeline": [
          "lost invitation",
          "reached hall",
          "now"
        ]
      },
      {
        "label": "حالة مستمرة قبل الماضي",
        "before": "I knew Rania for years before we worked together.",
        "after": "I had known Rania for years before we worked together.",
        "why": "الفعل know فعل حالة في هذا المعنى؛ نستخدم had known مع المدة بدلًا من had been knowing.",
        "timeline": [
          "knew Rania",
          "worked together",
          "now"
        ]
      }
    ]
  },
  "passive": {
    "title": "غيّر موضوع الجملة، واحفظ الزمن",
    "cases": [
      {
        "label": "ماضٍ بسيط",
        "before": "The museum displayed the map.",
        "after": "The map was displayed by the museum.",
        "why": "صار مفعول displayed موضوع الجملة المبنية للمجهول، واستعملنا was + التصريف الثالث للحفاظ على الماضي البسيط."
      },
      {
        "label": "مضارع مستمر",
        "before": "The team is restoring the wall.",
        "after": "The wall is being restored by the team.",
        "why": "يحفظ is/are + being + التصريف الثالث زمن المضارع المستمر؛ فحذف being يغير الزمن."
      },
      {
        "label": "مضارع تام",
        "before": "They have repaired the gate.",
        "after": "The gate has been repaired.",
        "why": "نستخدم has/have + been + التصريف الثالث. طابقنا has مع gate المفردة، ويمكن حذف منفذ العمل إن لم يكن مهمًا."
      },
      {
        "label": "فعل لازم",
        "before": "The guests arrived at noon.",
        "after": "The guests arrived at noon.",
        "why": "الفعل arrive لازم؛ لا يأخذ مفعولًا نحوله إلى موضوع جملة مبنية للمجهول. لا نقول were arrived في هذا المعنى."
      }
    ]
  },
  "verb-patterns": {
    "title": "الصيغة تغيّر المقصود",
    "cases": [
      {
        "label": "تذكر مهمة قبل فعلها",
        "before": "A task was in my mind, and I completed it.",
        "after": "I remembered to send the email.",
        "why": "يعني remember to أن الشخص تذكر أداء المهمة، ثم أداها؛ فيأتي إرسال الرسالة بعد التذكر."
      },
      {
        "label": "تذكر حدث سابق",
        "before": "I sent the email yesterday. I can recall that moment.",
        "after": "I remember sending the email.",
        "why": "يعني remember + صيغة -ing استرجاع ذكرى حدث مضى، وليس تذكيرًا بفعل لم يؤدَّ بعد."
      },
      {
        "label": "التوقف أم غرض التوقف؟",
        "before": "We interrupted our walk because we wanted a drink.",
        "after": "We stopped to drink some water.",
        "why": "يفيد stop to إيقاف عمل آخر من أجل الشرب؛ أما stopped drinking فتعني إنهاء الشرب نفسه."
      },
      {
        "label": "تجربة حل",
        "before": "The old method failed, so I tested another method.",
        "after": "I tried restarting the device.",
        "why": "يعني try + صيغة -ing تجربة وسيلة لمعرفة أثرها؛ أما try to restart فتعني محاولة إنجاز إعادة التشغيل، وقد تنجح أو تفشل."
      }
    ]
  },
  "relative": {
    "title": "هل تحدد المعلومة أم تضيفها؟",
    "cases": [
      {
        "label": "معلومة تحدد المقصود",
        "before": "Some volunteers spoke Arabic. Those volunteers helped us.",
        "after": "The volunteers who spoke Arabic helped us.",
        "why": "الصلة تحدد مجموعة المتطوعين؛ لذلك لا نضع فواصل. تمثل who فاعل spoke، فلا تحذف."
      },
      {
        "label": "مفعول يمكن حذفه",
        "before": "I met a guide yesterday. The guide is here.",
        "after": "The guide I met yesterday is here.",
        "why": "يمكن حذف ضمير الوصل المفعول في الصلة المحددة: the guide who/whom/that I met. يمثل I فاعل met."
      },
      {
        "label": "معلومة إضافية",
        "before": "Salma is my only sister. She lives in Aswan.",
        "after": "Salma, who lives in Aswan, is my only sister.",
        "why": "الفواصل تحيط بمعلومة إضافية عن شخص محدد. لا نستخدم that، ولا نحذف ضمير الوصل في هذه الصلة. ونحافظ على only من الجملة الأصلية."
      },
      {
        "label": "اختزال صلة مبنية للمجهول",
        "before": "The rooms which were cleaned yesterday are ready.",
        "after": "The rooms cleaned yesterday are ready.",
        "why": "اختزلنا which were مع الحفاظ على المعنى المبني للمجهول. تمثل cleaned وصفًا للغرف، وليست فعلًا تامًا بلا فاعل."
      }
    ]
  },
  "comparison": {
    "title": "قارن وحدد نطاق المقارنة",
    "cases": [
      {
        "label": "طرفان",
        "before": "This story is interesting. That story is less interesting.",
        "after": "This story is more interesting than that one.",
        "why": "نستخدم more مع الصفة الطويلة، وتأتي than قبل الطرف الثاني. لا نقول more interestinger."
      },
      {
        "label": "ظرف يصف الأداء",
        "before": "Salma reads clearly. Mona reads less clearly.",
        "after": "Salma reads more clearly than Mona.",
        "why": "الكلمة clearly ظرف؛ فنحن نقارن طريقة القراءة. لا نستبدلها بالصفة clear لوصف الفعل في هذا التركيب."
      },
      {
        "label": "تغيران مرتبطان",
        "before": "As practice increases, reading becomes easier.",
        "after": "The more you practise, the easier reading becomes.",
        "why": "يربط تركيب the + comparative … the + comparative درجتين متغيرتين؛ ولا يلزم أن تسبقهما عبارة اسمية واحدة."
      },
      {
        "label": "تقوية درجة المقارنة",
        "before": "The new edition is better, with a large improvement.",
        "after": "The new edition is much better.",
        "why": "تقوي much وfar وa lot درجة المقارنة؛ ولا تصح very better. أما a little فتبين فرقًا صغيرًا."
      }
    ]
  },
  "tags": {
    "title": "سؤال قصير يطابق الجملة",
    "cases": [
      {
        "label": "خبر مثبت",
        "before": "She has finished the application.",
        "after": "She has finished the application, hasn’t she?",
        "why": "الفعل has مساعد للمضارع التام؛ نحفظه في السؤال المذيل، ونعكس الإثبات، ونستخدم ضمير الفاعل."
      },
      {
        "label": "دون فعل مساعد",
        "before": "They chose a course.",
        "after": "They chose a course, didn’t they?",
        "why": "يأخذ الماضي البسيط دون مساعد الفعل did في السؤال المذيل. يكون الذيل منفيًا بعد الخبر المثبت هنا."
      },
      {
        "label": "Everyone",
        "before": "Everyone knows the plan.",
        "after": "Everyone knows the plan, don’t they?",
        "why": "الفعل الرئيسي مفرد مع everyone، لكن السؤال المذيل يستخدم they والفعل المساعد do؛ فتأتي don’t they."
      },
      {
        "label": "اقتراح بـLet’s",
        "before": "Let’s compare the courses.",
        "after": "Let’s compare the courses, shall we?",
        "why": "يمثل Let’s اقتراحًا مشتركًا، ويأخذ shall we في السؤال المذيل. لا يعامل كفاعل مثل he أو they."
      },
      {
        "label": "I am",
        "before": "I am ready.",
        "after": "I am ready, aren’t I?",
        "why": "هذه الصيغة المعتادة مع I am المثبتة. لا نستخدم am not I في السؤال المذيل المعتاد."
      },
      {
        "label": "أمر منفي",
        "before": "Don’t close the window.",
        "after": "Don’t close the window, will you?",
        "why": "يتبع الأمر المنفي هنا will you. لا نعمم قلب القطبية المستخدم مع الجمل الخبرية على كل أمر."
      }
    ]
  }
};
export function grammarResult(key,index=0){const group=grammarCases[key];if(!group)return '';const data=group.cases[index]||group.cases[0];return `<p class="en lab-before" lang="en" dir="ltr">${h(data.before)}</p><p class="en" lang="en" dir="ltr"><strong>${h(data.after)}</strong></p>${data.timeline?`<div class="lab-timeline" aria-label="خط الزمن من اليسار لليمين">${data.timeline.map(value=>`<span lang="en">${h(value)}</span>`).join('')}</div>`:''}<p>${h(data.why)}</p>`;}
export function grammarMarkup(key){const group=grammarCases[key];if(!group)return '';return `<section class="study-block" id="lab"><h2>مختبر اللغة: ${h(group.title)}</h2><p class="guide">بدّل الحالة، وتتبّع ما تغيّر في الصياغة والمعنى. الأمثلة محددة ومراجعة.</p><div class="lab"><div class="lab-controls"><label>الحالة التي تريد فحصها<select data-grammar="${h(key)}">${group.cases.map((item,i)=>`<option value="${i}">${h(item.label)}</option>`).join('')}</select></label></div><div class="lab-result" aria-live="polite">${grammarResult(key)}</div></div></section>`;}

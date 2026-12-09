// أوراق أصلية مستقلة؛ ترتيب البدائل ثابت وموزع، والمفاتيح مرتبطة بالبدائل نفسها.
export const reviews=[
  {
    "id": "review-1",
    "title": "مراجعة 1: فكرة تتطور إلى فعل",
    "scopeAr": "الوحدات 1–3",
    "descriptionAr": "اقرأ تجربة فريق مدرسي، ثم اجمع المعجم والأزمنة ونقل الكلام والترجمة وكتابة الحجة.",
    "pdfPages": [
      47,
      54
    ],
    "printedPages": "47–54",
    "passage": "A school team has been testing a small system that reminds people to close unused classroom taps. Lina, the student coordinator, has recorded water use every afternoon for two weeks. Before the test, the team asked a caretaker to explain which pipes served each room. They did not change any equipment themselves.\n\nOn Monday, a sensor sent several warnings, although no tap was open. Some students immediately called the system a failure. Lina disagreed. “A warning is information, not a final conclusion,” she told them. The caretaker found that the sensor had been placed too near a wet cleaning cloth. After it was moved, the false warnings stopped.\n\nThe team has now written a report. It describes both the useful reminders and the mistake. Lina does not claim that one school can solve every water problem. Instead, she argues that careful measurement, technical advice, and small changes can help a community use resources more responsibly. Next month, another class will repeat the test before the school decides whether to expand it.",
    "questions": [
      {
        "id": "r1-q1",
        "skill": "reading",
        "prompt": "Why did the team consult the caretaker?",
        "choices": [
          {
            "text": "To understand the pipes before the test",
            "correct": true,
            "whyAr": "تربط الفقرة الأولى الاستشارة بمعرفة الأنابيب التي تخدم كل غرفة."
          },
          {
            "text": "To avoid collecting any measurements",
            "correct": false,
            "whyAr": "استمرت قياسات لينا، فلم تستبدلها الاستشارة."
          },
          {
            "text": "To ask him to write every student’s report",
            "correct": false,
            "whyAr": "لا يذكر النص أنه كتب تقارير الطلاب."
          }
        ]
      },
      {
        "id": "r1-q2",
        "skill": "reading",
        "prompt": "What caused the false warnings?",
        "choices": [
          {
            "text": "Every classroom tap was open",
            "correct": false,
            "whyAr": "ينفي النص أن صنبورًا كان مفتوحًا وقت التنبيه."
          },
          {
            "text": "Lina had never recorded water use",
            "correct": false,
            "whyAr": "تذكر الفقرة الأولى أن لينا سجلت استهلاك الماء يوميًا."
          },
          {
            "text": "The sensor was near a wet cloth",
            "correct": true,
            "whyAr": "حدد المختص موضع الحساس قرب القماشة المبتلة."
          }
        ]
      },
      {
        "id": "r1-q3",
        "skill": "reading",
        "prompt": "Which claim is supported by the report?",
        "choices": [
          {
            "text": "The test revealed benefits and a limitation",
            "correct": true,
            "whyAr": "يناقش التقرير الفائدة والخطأ معًا؛ فلا يخفي أحدهما."
          },
          {
            "text": "The system can solve all water problems",
            "correct": false,
            "whyAr": "ترفض لينا هذا التعميم صراحة."
          },
          {
            "text": "The school has already expanded it everywhere",
            "correct": false,
            "whyAr": "سيتخذ القرار بعد إعادة التجربة، ولم ينفذ التوسع بعد."
          }
        ]
      },
      {
        "id": "r1-q4",
        "skill": "vocabulary",
        "prompt": "In this context, “expand the test” means ...",
        "choices": [
          {
            "text": "repair a broken pipe",
            "correct": false,
            "whyAr": "إصلاح الأنبوب مهمة مختلفة عن توسيع التجربة."
          },
          {
            "text": "make it larger in scope",
            "correct": true,
            "whyAr": "التوسع يعني مد التجربة إلى نطاق أكبر."
          },
          {
            "text": "hide its results",
            "correct": false,
            "whyAr": "لا يشير الفعل إلى إخفاء النتائج."
          }
        ]
      },
      {
        "id": "r1-q5",
        "skill": "perfect",
        "prompt": "Choose the form that highlights an ongoing two-week activity.",
        "choices": [
          {
            "text": "Lina recording the results for two weeks.",
            "correct": false,
            "whyAr": "ينقص هذا التركيب فعل مساعد ليكون جملة تامة."
          },
          {
            "text": "Lina has been record the results for two weeks.",
            "correct": false,
            "whyAr": "تلزم صيغة -ing بعد been في هذا التركيب."
          },
          {
            "text": "Lina has been recording the results for two weeks.",
            "correct": true,
            "whyAr": "يركز المضارع التام المستمر على نشاط متكرر متصل بالحاضر."
          }
        ]
      },
      {
        "id": "r1-q6",
        "skill": "reported",
        "prompt": "Report a past instruction: “Do not touch the pipes,” the caretaker told us.",
        "choices": [
          {
            "text": "The caretaker told us not touching the pipes.",
            "correct": false,
            "whyAr": "لا يأخذ الأمر المنقول هذا التركيب؛ نحتاج not to touch."
          },
          {
            "text": "The caretaker told us not to touch the pipes.",
            "correct": true,
            "whyAr": "ينقل تركيب told + مفعول + not to + مصدر النهي إلى كلام غير مباشر."
          },
          {
            "text": "The caretaker told not us touch the pipes.",
            "correct": false,
            "whyAr": "ترتيب المفعول ومصدر الطلب غير سليم."
          }
        ]
      },
      {
        "id": "r1-q7",
        "skill": "modals",
        "prompt": "The floor is dry. We are not sure whether a leak occurred earlier. Choose a cautious possibility.",
        "choices": [
          {
            "text": "There might have been a leak.",
            "correct": true,
            "whyAr": "يعبر might have been عن احتمال في الماضي، دون إثبات يقيني."
          },
          {
            "text": "There must has been a leak.",
            "correct": false,
            "whyAr": "يلزم have بعد الفعل الناقص، كما أن معنى اليقين يتجاوز المطلوب هنا."
          },
          {
            "text": "There might be been a leak.",
            "correct": false,
            "whyAr": "لا يتبع might التركيب be been؛ الصيغة الصحيحة للاحتمال الماضي هي might have been."
          }
        ]
      },
      {
        "id": "r1-q8",
        "skill": "translation",
        "prompt": "Choose the accurate Arabic meaning: “The team has reduced waste without hiding the limitations.”",
        "choices": [
          {
            "text": "زاد الفريق الهدر وأخفى الحدود.",
            "correct": false,
            "whyAr": "تعكس الترجمة معنى الفعل والعبارة المنفية."
          },
          {
            "text": "أنهى الفريق جميع مشكلات المياه نهائيًا.",
            "correct": false,
            "whyAr": "تضيف ادعاءً غير موجود في الجملة الأصلية."
          },
          {
            "text": "قلّل الفريق الهدر دون إخفاء حدود التجربة.",
            "correct": true,
            "whyAr": "تحفظ الترجمة معنى تقليل الهدر وعدم إخفاء حدود التجربة."
          }
        ]
      },
      {
        "id": "r1-q9",
        "skill": "translation",
        "prompt": "Translate: «طلبت منا أن نراجع القياسات قبل نشر التقرير».",
        "choices": [
          {
            "text": "She asked us to check the measurements before publishing the report.",
            "correct": true,
            "whyAr": "تحفظ الترجمة الطلب والمخاطَبين والترتيب الزمني."
          },
          {
            "text": "She said us checking the measurements after publishing.",
            "correct": false,
            "whyAr": "لا يأخذ said المفعول us هنا دون to، كما تغير معنى before إلى after."
          },
          {
            "text": "She asked us check the measures because the report.",
            "correct": false,
            "whyAr": "ينقص التركيب to بعد us، وعبارة because the report غير مكتملة."
          }
        ]
      },
      {
        "id": "r1-q10",
        "skill": "punctuation",
        "prompt": "Choose a correctly punctuated sentence.",
        "choices": [
          {
            "text": "However, the team repeated the test.",
            "correct": true,
            "whyAr": "تتبع العبارة الانتقالية However فاصلة قبل الجملة التامة هنا."
          },
          {
            "text": "However; the team repeated the test.",
            "correct": false,
            "whyAr": "لا تمثل However جملة مستقلة تصلها فاصلة منقوطة بالجملة التالية."
          },
          {
            "text": "However the team, repeated the test.",
            "correct": false,
            "whyAr": "تفصل الفاصلة الفاعل عن فعله دون سبب."
          }
        ]
      },
      {
        "id": "r1-q11",
        "skill": "writing",
        "prompt": "Which addition would strengthen an argumentative report?",
        "choices": [
          {
            "text": "A claim that every test is perfect",
            "correct": false,
            "whyAr": "هذا تعميم بلا دليل يناقض المعطيات."
          },
          {
            "text": "An unrelated description of a holiday",
            "correct": false,
            "whyAr": "لا يخدم وصف العطلة موضوع الحجة المطروحة."
          },
          {
            "text": "A relevant measured result and an explanation of its limits",
            "correct": true,
            "whyAr": "الدليل المتصل بالدعوى وتوضيح حدوده أقوى من تكرار الرأي."
          }
        ]
      },
      {
        "id": "r1-q12",
        "skill": "writing",
        "prompt": "What distinguishes a personal blog from a technical instruction sheet?",
        "choices": [
          {
            "text": "It can use a personal voice to reflect on an experience.",
            "correct": true,
            "whyAr": "تسمح المدونة بالصوت الشخصي والتأمل، مع الحفاظ على التنظيم."
          },
          {
            "text": "It must contain no facts.",
            "correct": false,
            "whyAr": "وجود صوت شخصي لا يمنع استخدام الحقائق."
          },
          {
            "text": "It must always be a poem.",
            "correct": false,
            "whyAr": "المدونة ليست ملزمة بالشكل الشعري."
          }
        ]
      }
    ],
    "multiQuestions": [
      {
        "id": "r1-m1",
        "prompt": "Choose TWO words that can mean “reduce” in “reduce the impact”.",
        "choices": [
          {
            "text": "increase",
            "correct": false,
            "whyAr": "تعني الزيادة، فتعكس الاتجاه المطلوب."
          },
          {
            "text": "ignore",
            "correct": false,
            "whyAr": "التجاهل ليس تقليلًا."
          },
          {
            "text": "invent",
            "correct": false,
            "whyAr": "الابتكار لا يعني التقليل."
          },
          {
            "text": "lessen",
            "correct": true,
            "whyAr": "تعني تخفيف الأثر."
          },
          {
            "text": "mitigate",
            "correct": true,
            "whyAr": "تعني الحد من شدة الأثر."
          }
        ]
      },
      {
        "id": "r1-m2",
        "prompt": "Choose TWO words opposite in meaning to “automated” in this context.",
        "choices": [
          {
            "text": "robotic",
            "correct": false,
            "whyAr": "تتصل بالآلات والأتمتة، فلا تعارض automated."
          },
          {
            "text": "automatic",
            "correct": false,
            "whyAr": "قريبة في المعنى من automated."
          },
          {
            "text": "computer-controlled",
            "correct": false,
            "whyAr": "التحكم بالحاسوب نوع من الأتمتة."
          },
          {
            "text": "manual",
            "correct": true,
            "whyAr": "تعني manual إنجاز العمل باليد في المقابلة المقصودة."
          },
          {
            "text": "hand-operated",
            "correct": true,
            "whyAr": "تعني التشغيل يدويًا بدلًا من التشغيل الآلي."
          }
        ]
      }
    ],
    "transformations": [
      {
        "prompt": "Rewrite using “has been”: The team is checking the results. It started at nine and is still checking.",
        "model": "The team has been checking the results since nine.",
        "whyAr": "تحدد since نقطة البداية، ويبرز المضارع التام المستمر النشاط المتصل بالحاضر."
      },
      {
        "prompt": "Report the statement in a later past context: Lina said, “I am testing the sensor.”",
        "model": "Lina said that she was testing the sensor.",
        "whyAr": "تغير الضمير، وتحول المضارع المستمر إلى was testing في سياق النقل المحدد."
      },
      {
        "prompt": "Express regret with “should”: I ignored the warning. It was a mistake.",
        "model": "I should not have ignored the warning.",
        "whyAr": "نقيّم فعلًا وقع في الماضي باستخدام should not have + التصريف الثالث."
      }
    ],
    "writing": {
      "prompt": "Write an argumentative essay of 180–200 words: Should schools test resource-saving technology before buying it?",
      "model": "Schools should test resource-saving technology before making a large purchase. A demonstration can be impressive, but a short trial in real classrooms gives decision-makers evidence about everyday use.\n\nFirst, a trial shows whether the equipment addresses an actual need. If a school wants to reduce wasted water, it should record a starting level and compare later measurements under similar conditions. A lower bill alone may reflect a holiday rather than a better device. Careful records make the argument stronger.\n\nSecond, testing helps staff discover practical limitations. A sensor may give false warnings, or a display may be difficult to read. Reporting these problems does not mean rejecting all technology. It allows the supplier and the school to improve the plan before spending more money.\n\nSome people argue that trials take time. That is true, especially when staff are busy. However, a clear timetable and a small sample can keep the work manageable. Students can help record observations while qualified staff handle technical changes.\n\nIn conclusion, a well-planned trial protects resources and supports a responsible decision. Schools should buy technology because useful evidence supports it, not simply because it looks new.",
      "stepsAr": [
        "حدد الموقف والمتلقي.",
        "اكتب سببين، مع مثال وحدود للدليل.",
        "اعرض اعتراضًا وردًا عليه، ثم نتيجة معللة."
      ],
      "rubricAr": [
        "أطروحة واضحة ومرتبطة بالسؤال.",
        "سببان ودليل، مع الحفاظ على حدوده.",
        "اعتراض ورد منصف عليه.",
        "ترابط وفقرات وترقيم وصحة لغوية.",
        "راجعت المدى 180–200 كلمة دون حشو."
      ]
    }
  },
  {
    "id": "review-2",
    "title": "مراجعة 2: رحلة يصنعها التعاون",
    "scopeAr": "الوحدات 4–6",
    "descriptionAr": "معجم البيئة والتقنية والتواصل، والصفات المركبة والتراكيب السببية (causative) والسؤال المنقول، ثم مراجعة إلكترونية وموقف تواصل.",
    "pdfPages": [
      96,
      104
    ],
    "printedPages": "96–104",
    "passage": "Our science club joined a three-day coastal workshop last spring. The organizers had a local guide lead the first walk, and they got a technician to check the cameras before we left. The guide showed us how to observe wildlife without disturbing it. We took photographs from the marked path and left the rocky pools untouched.\n\nOn the second morning, a strong wind changed our plans. Some members were disappointed because they had expected another boat trip. The organizers explained the conditions and offered an indoor activity instead. We compared our photographs and built a small digital exhibition. Two students who rarely spoke in class worked together on the captions.\n\nLater, I asked my friend whether she had enjoyed the change. She said the exhibition had helped her notice details that she had missed outside. I agreed, although I wished the meeting room had been quieter. In my online review, I praised the helpful staff and explained that limitation. A useful review should help a future visitor make a decision, not merely announce that everything was amazing or terrible.",
    "questions": [
      {
        "id": "r2-q1",
        "skill": "reading",
        "prompt": "Who checked the cameras?",
        "choices": [
          {
            "text": "The boat’s passengers",
            "correct": false,
            "whyAr": "لا يحدد النص ركاب القارب بوصفهم منفذي الفحص."
          },
          {
            "text": "A technician",
            "correct": true,
            "whyAr": "يحدد تركيب got a technician to check الفني بوصفه منفذ الفحص."
          },
          {
            "text": "The writer alone",
            "correct": false,
            "whyAr": "لم يسند النص الفحص إلى الكاتب وحده."
          }
        ]
      },
      {
        "id": "r2-q2",
        "skill": "reading",
        "prompt": "Why did the indoor exhibition happen?",
        "choices": [
          {
            "text": "The guide disliked wildlife.",
            "correct": false,
            "whyAr": "شرح المرشد كيفية مراقبة الكائنات دون إزعاجها."
          },
          {
            "text": "The cameras had all broken.",
            "correct": false,
            "whyAr": "الفحص قبل الرحلة لا يثبت انكسار الكاميرات."
          },
          {
            "text": "The wind changed the outdoor plan.",
            "correct": true,
            "whyAr": "دفعت الريح القوية المجموعة إلى تنفيذ بديل داخل المكان."
          }
        ]
      },
      {
        "id": "r2-q3",
        "skill": "reading",
        "prompt": "Which criticism did the writer include?",
        "choices": [
          {
            "text": "The staff refused every alternative.",
            "correct": false,
            "whyAr": "قدم المنظمون النشاط الداخلي بديلًا؛ فلم يرفضوا كل البدائل."
          },
          {
            "text": "The meeting room was too noisy.",
            "correct": true,
            "whyAr": "ذكر الكاتب أنه كان يتمنى أن تكون الغرفة أهدأ."
          },
          {
            "text": "The group was not allowed to take any photographs.",
            "correct": false,
            "whyAr": "التقط أفراد المجموعة صورًا من المسار المحدد."
          }
        ]
      },
      {
        "id": "r2-q4",
        "skill": "adjectives",
        "prompt": "Complete: It was a ... workshop.",
        "choices": [
          {
            "text": "three-day",
            "correct": true,
            "whyAr": "يبقى الاسم مفردًا في الصفة العددية المركبة السابقة للموصوف."
          },
          {
            "text": "three days",
            "correct": false,
            "whyAr": "تمثل three days عبارة مدة مستقلة، وليست الصفة المركبة المطلوبة قبل workshop."
          },
          {
            "text": "three-days",
            "correct": false,
            "whyAr": "لا نجمع day في هذا المركب السابق للاسم."
          }
        ]
      },
      {
        "id": "r2-q5",
        "skill": "adjectives",
        "prompt": "Choose the correct description.",
        "choices": [
          {
            "text": "We were interesting in the interested exhibition.",
            "correct": false,
            "whyAr": "تبدل الصفتان معنى الانفعال ومصدره، ولا يستقيم تركيب interesting in بهذا المعنى."
          },
          {
            "text": "We were interest in the exhibition.",
            "correct": false,
            "whyAr": "تلزم صفة أو صيغة فعل صحيحة بعد were؛ ولا تصلح interest هنا."
          },
          {
            "text": "We were interested in the interesting exhibition.",
            "correct": true,
            "whyAr": "تصف interested الإحساس، وتصف interesting ما يثيره في هذا السياق."
          }
        ]
      },
      {
        "id": "r2-q6",
        "skill": "causative",
        "prompt": "Choose the causative sentence with “get”.",
        "choices": [
          {
            "text": "They got a technician to check the cameras.",
            "correct": true,
            "whyAr": "التركيب الصحيح هو get + شخص + to + مصدر."
          },
          {
            "text": "They got a technician check the cameras.",
            "correct": false,
            "whyAr": "حذفت الجملة to اللازمة في هذا التركيب."
          },
          {
            "text": "They got a technician checking the cameras done.",
            "correct": false,
            "whyAr": "تخلط الجملة بين تراكيب مختلفة، فلا تحفظ المعنى المقصود."
          }
        ]
      },
      {
        "id": "r2-q7",
        "skill": "reported-questions",
        "prompt": "Report a question in a past context: “Did you enjoy the activity?” I asked her.",
        "choices": [
          {
            "text": "I asked her did she enjoyed the activity.",
            "correct": false,
            "whyAr": "تخلط الجملة بين did والماضي enjoyed، ولا تستخدم رابط السؤال المنقول."
          },
          {
            "text": "I asked her whether she had enjoyed the activity.",
            "correct": true,
            "whyAr": "نستخدم whether وترتيب الجملة الخبرية، مع had enjoyed في سياق النقل المحدد."
          },
          {
            "text": "I asked her whether had she enjoyed the activity.",
            "correct": false,
            "whyAr": "احتفظت الجملة بترتيب الاستفهام بعد أداة النقل، والصحيح she had enjoyed."
          }
        ]
      },
      {
        "id": "r2-q8",
        "skill": "translation",
        "prompt": "Translate: «ساعدنا التعاون على التكيف مع تغير الخطة».",
        "choices": [
          {
            "text": "Collaboration helped us to ignore all plans forever.",
            "correct": false,
            "whyAr": "تضيف تجاهل الخطط والاستمرار إلى الأبد، وهما غير موجودين في الأصل."
          },
          {
            "text": "Competition prevented us from changing every plan.",
            "correct": false,
            "whyAr": "تبدل التعاون بالتنافس، والمساعدة بالمنع."
          },
          {
            "text": "Collaboration helped us adapt to the change in the plan.",
            "correct": true,
            "whyAr": "تحفظ الترجمة التعاون والمساعدة والتكيف مع التغير."
          }
        ]
      },
      {
        "id": "r2-q9",
        "skill": "translation",
        "prompt": "Choose the Arabic meaning of “The guide encouraged us to leave the pools untouched.”",
        "choices": [
          {
            "text": "أجبرنا المرشد على تجفيف البرك.",
            "correct": false,
            "whyAr": "التجفيف غير موجود في العبارة، ويخالف الحفاظ على البرك."
          },
          {
            "text": "شجّعنا المرشد على ترك البرك دون العبث بها.",
            "correct": true,
            "whyAr": "تعني untouched هنا ترك البرك دون إحداث تغيير فيها."
          },
          {
            "text": "منع المرشد جميع الزوار من التعلم.",
            "correct": false,
            "whyAr": "تضيف الترجمة منع التعلم دون قرينة."
          }
        ]
      },
      {
        "id": "r2-q10",
        "skill": "vocabulary",
        "prompt": "A “repetitive” task is one that ...",
        "choices": [
          {
            "text": "is always creative and new",
            "correct": false,
            "whyAr": "يناقض الوصف فكرة التكرار."
          },
          {
            "text": "involves doing the same action many times",
            "correct": true,
            "whyAr": "جوهر المعنى هو تكرار الفعل مرات كثيرة."
          },
          {
            "text": "can only happen once",
            "correct": false,
            "whyAr": "ينفي الوصف التكرار بدلًا من تعريفه."
          }
        ]
      },
      {
        "id": "r2-q11",
        "skill": "punctuation",
        "prompt": "Choose a correctly punctuated review opening.",
        "choices": [
          {
            "text": "The guide was helpful, but the room was noisy.",
            "correct": true,
            "whyAr": "تصل but جملتين مستقلتين، وتسبقها فاصلة في هذا البناء."
          },
          {
            "text": "The guide, was helpful but the room, was noisy.",
            "correct": false,
            "whyAr": "تفصل الفواصل المبتدأ عن خبره دون وظيفة."
          },
          {
            "text": "The guide was helpful but, the room was noisy.",
            "correct": false,
            "whyAr": "تقطع الفاصلة بعد but الرابط عن الجملة التي تليه."
          }
        ]
      },
      {
        "id": "r2-q12",
        "skill": "writing",
        "prompt": "What makes an online review useful?",
        "choices": [
          {
            "text": "Only a star rating with no explanation",
            "correct": false,
            "whyAr": "لا توضح الدرجة وحدها التجربة أو سبب التقييم."
          },
          {
            "text": "An invented complaint to sound dramatic",
            "correct": false,
            "whyAr": "يفسد اختلاق الشكوى صدق الدليل."
          },
          {
            "text": "Specific evidence, a balanced judgment, and a clear recommendation",
            "correct": true,
            "whyAr": "تفيد المراجعة الزائر بتفاصيل محددة وحكم معلل."
          }
        ]
      }
    ],
    "multiQuestions": [
      {
        "id": "r2-m1",
        "prompt": "Choose TWO words close in meaning to “breathtaking” when describing a view.",
        "choices": [
          {
            "text": "ordinary",
            "correct": false,
            "whyAr": "تعني عاديًا، فلا تؤدي معنى الإبهار."
          },
          {
            "text": "repetitive",
            "correct": false,
            "whyAr": "تعني متكررًا، ولا تعني بديعًا."
          },
          {
            "text": "invisible",
            "correct": false,
            "whyAr": "تعني غير مرئي، فلا تصف جمال المنظر المشاهد."
          },
          {
            "text": "spectacular",
            "correct": true,
            "whyAr": "تصف مشهدًا شديد الجمال والأثر."
          },
          {
            "text": "stunning",
            "correct": true,
            "whyAr": "تعني لافتًا إلى درجة الإبهار في هذا السياق."
          }
        ]
      },
      {
        "id": "r2-m2",
        "prompt": "Choose TWO words opposite to “varied” in a description of activities.",
        "choices": [
          {
            "text": "diverse",
            "correct": false,
            "whyAr": "مرادفة للتنوع، وليست ضده."
          },
          {
            "text": "different",
            "correct": false,
            "whyAr": "تشير إلى الاختلاف، لا إلى التكرار المقصود."
          },
          {
            "text": "wide-ranging",
            "correct": false,
            "whyAr": "تعني متنوعًا واسع النطاق."
          },
          {
            "text": "repetitive",
            "correct": true,
            "whyAr": "تفيد تكرار النشاط بدلًا من تنوعه."
          },
          {
            "text": "monotonous",
            "correct": true,
            "whyAr": "تعني رتيبًا يفتقر إلى التنوع."
          }
        ]
      }
    ],
    "transformations": [
      {
        "prompt": "Use “had”: A guide led the walk for us. We arranged it.",
        "model": "We had a guide lead the walk.",
        "whyAr": "نستخدم have + شخص + مصدر مجرد. ولأن الترتيب وقع في الماضي، استعملنا had."
      },
      {
        "prompt": "Use a compound adjective: The course lasts four weeks.",
        "model": "It is a four-week course.",
        "whyAr": "تبقى week مفردة في المركب العددي السابق للاسم course."
      },
      {
        "prompt": "Report later: He asked me, “Where are you staying?”",
        "model": "He asked me where I was staying.",
        "whyAr": "نحفظ where، ونستخدم ترتيب الجملة الخبرية، مع مطابقة الضمير والزمن لسياق النقل المحدد."
      }
    ],
    "writing": {
      "prompt": "Write a balanced online review of an imagined learning workshop in 5–6 sentences. Include a recommendation and a limitation.",
      "model": "Last month, I joined a weekend photography workshop at a local learning centre. The tutor explained each task clearly and gave us time to practise in pairs. I especially enjoyed comparing different photographs of the same street. However, the afternoon room was crowded, so it was sometimes difficult to hear feedback. I would recommend the workshop to beginners who want practical guidance. Booking a smaller group would make the experience even better.",
      "stepsAr": [
        "قدم المكان والنشاط، ووضح أنهما متخيلان إن لم تكن التجربة حقيقية.",
        "اذكر تفصيلين يدعمان رأيك وقيدًا واحدًا.",
        "اختم بتحديد من تنصحه بالورشة وتحسين محدد."
      ],
      "rubricAr": [
        "كتبت 5–6 جمل مترابطة.",
        "دعمت الثناء بتفصيل وقيد عادل.",
        "قدمت توصية تلائم مستوى المتعلم.",
        "راجعت الصفات والأزمنة والترقيم."
      ]
    }
  },
  {
    "id": "review-3",
    "title": "مراجعة 3: دليل يقود إلى تفسير",
    "scopeAr": "الوحدات 7–9",
    "descriptionAr": "اقرأ لغزًا صغيرًا، وتتبّع الماضي والمجهول وأنماط الأفعال، ثم ابنِ خبرًا أو تفسيرًا بالدليل.",
    "pdfPages": [
      203,
      210
    ],
    "printedPages": "49–56",
    "passage": "The volunteers had prepared the museum’s temporary exhibition before the first visitors arrived. A small model ship stood beside a handwritten label. At noon, the label disappeared, although the cabinet had remained locked. The manager did not accuse anyone. She asked the team to describe what each person had noticed.\n\nOmar remembered seeing a sheet of paper beside an open window. Salma said she had been sorting spare labels when a sudden breeze entered the room. The model’s label had not been stolen from inside the cabinet: it had been placed outside the glass while a spelling mistake was being corrected. The breeze had pushed it behind a display board.\n\nWhen the team found the paper, they compared it with the exhibition record. The same small correction appeared on both copies. This detail supported their explanation more strongly than the locked cabinet alone. They decided to keep future labels in a folder during editing. In the final report, the manager described what had happened, how the evidence was checked, and what would change. A surprising event had become an opportunity to improve a simple procedure.",
    "questions": [
      {
        "id": "r3-q1",
        "skill": "reading",
        "prompt": "Why was the cabinet’s lock not enough to explain the missing label?",
        "choices": [
          {
            "text": "All labels were hidden inside the model ship.",
            "correct": false,
            "whyAr": "لا يرد هذا الموضع في النص."
          },
          {
            "text": "The manager had never locked any cabinet.",
            "correct": false,
            "whyAr": "يؤكد النص أن الخزانة ظلت مقفلة."
          },
          {
            "text": "The label had been outside the cabinet during editing.",
            "correct": true,
            "whyAr": "يفسر وجود الملصق خارج الزجاج أثناء التصحيح فقده رغم قفل الخزانة."
          }
        ]
      },
      {
        "id": "r3-q2",
        "skill": "reading",
        "prompt": "Which detail checked the identity of the recovered label?",
        "choices": [
          {
            "text": "The colour of Omar’s clothes",
            "correct": false,
            "whyAr": "لم يرد لون ملابس عمر بوصفه قرينة أصلًا."
          },
          {
            "text": "The matching correction on the label and the record",
            "correct": true,
            "whyAr": "مطابقة التصحيح قرينة على أن الورقة المستعادة هي الملصق المقصود."
          },
          {
            "text": "The manager’s first guess alone",
            "correct": false,
            "whyAr": "لم تكتف المديرة بتخمين، بل قورنت الأدلة."
          }
        ]
      },
      {
        "id": "r3-q3",
        "skill": "reading",
        "prompt": "What is the most appropriate title?",
        "choices": [
          {
            "text": "A Missing Label and a Careful Check",
            "correct": true,
            "whyAr": "يجمع العنوان المشكلة وطريقة حلها."
          },
          {
            "text": "Why Museums Never Use Paper",
            "correct": false,
            "whyAr": "هذا استنتاج مطلق يناقض وجود الملصقات الورقية في النص."
          },
          {
            "text": "The Theft That No Evidence Could Explain",
            "correct": false,
            "whyAr": "لم يكن الأمر سرقة، ووصل الفريق إلى تفسير مدعوم."
          }
        ]
      },
      {
        "id": "r3-q4",
        "skill": "past-perfect",
        "prompt": "Complete: By the time visitors arrived, the team ... the exhibition.",
        "choices": [
          {
            "text": "has prepared",
            "correct": false,
            "whyAr": "يربط المضارع التام الحدث بالحاضر، بينما النقطة المرجعية هنا ماضية."
          },
          {
            "text": "had preparing",
            "correct": false,
            "whyAr": "يلزم التصريف الثالث بعد had في الماضي التام."
          },
          {
            "text": "had prepared",
            "correct": true,
            "whyAr": "اكتمل الإعداد قبل وصول الزوار في الماضي؛ لذلك يلزم الماضي التام."
          }
        ]
      },
      {
        "id": "r3-q5",
        "skill": "passive",
        "prompt": "Choose the passive equivalent: The team is correcting the label.",
        "choices": [
          {
            "text": "The label is being corrected by the team.",
            "correct": true,
            "whyAr": "تحفظ الجملة المضارع المستمر باستخدام is being corrected."
          },
          {
            "text": "The label has corrected the team.",
            "correct": false,
            "whyAr": "تقلب الجملة الأدوار، وتجعل الملصق منفذًا للتصحيح."
          },
          {
            "text": "The label is corrected yesterday.",
            "correct": false,
            "whyAr": "تغير الجملة الاستمرار، وتضيف yesterday التي لا توافق زمن الفعل هنا."
          }
        ]
      },
      {
        "id": "r3-q6",
        "skill": "verb-patterns",
        "prompt": "“Omar remembered seeing the paper” means ...",
        "choices": [
          {
            "text": "He could not remember any past event.",
            "correct": false,
            "whyAr": "ينفي البديل معنى الجملة، التي تؤكد تذكر حدث سابق."
          },
          {
            "text": "He recalled a past sight of the paper.",
            "correct": true,
            "whyAr": "يعني remember + صيغة -ing استرجاع ذكرى سابقة."
          },
          {
            "text": "He remembered a future task and then looked at it.",
            "correct": false,
            "whyAr": "هذا أقرب إلى remember to see، وليس معنى الجملة المذكورة."
          }
        ]
      },
      {
        "id": "r3-q7",
        "skill": "verb-patterns",
        "prompt": "Choose a correct sentence.",
        "choices": [
          {
            "text": "They avoided accuse a visitor without evidence.",
            "correct": false,
            "whyAr": "لا يناسب المصدر المجرد دون رابط الفعل avoid في هذا التركيب."
          },
          {
            "text": "They avoided to accuse a visitor without evidence.",
            "correct": false,
            "whyAr": "لا يتبع avoid مصدر مسبوق بـ to هنا."
          },
          {
            "text": "They avoided accusing a visitor without evidence.",
            "correct": true,
            "whyAr": "يتبع avoid فعل بصيغة -ing في هذا التركيب."
          }
        ]
      },
      {
        "id": "r3-q8",
        "skill": "translation",
        "prompt": "Translate: «كان الفريق ينتظر منذ ساعة عندما فُتح الباب».",
        "choices": [
          {
            "text": "The team has wait since an hour when the door opens.",
            "correct": false,
            "whyAr": "صياغة الفعل غير صحيحة، ولا تأتي مدة an hour بعد since؛ كما تبدلت النقطة الزمنية."
          },
          {
            "text": "The team had been waiting for an hour when the door opened.",
            "correct": true,
            "whyAr": "يبرز الماضي التام المستمر مدة الانتظار السابقة لحدث ماضٍ."
          },
          {
            "text": "The team will have waited after the door opens.",
            "correct": false,
            "whyAr": "ينقل البديل الأحداث إلى المستقبل، ويغير العلاقة الزمنية."
          }
        ]
      },
      {
        "id": "r3-q9",
        "skill": "translation",
        "prompt": "Choose the Arabic meaning: “Evidence should support the explanation rather than follow an accusation.”",
        "choices": [
          {
            "text": "ينبغي أن يسند الدليل التفسير بدل أن يأتي بعد اتهام.",
            "correct": true,
            "whyAr": "تحفظ الترجمة علاقة الدليل بالتفسير، وتفضيل تقديم الدليل على اتباع الاتهام."
          },
          {
            "text": "الأدلة تمنع وجود أي تفسير دائمًا.",
            "correct": false,
            "whyAr": "هذا تعميم يخالف العبارة الأصلية."
          },
          {
            "text": "يجب تجاهل الدليل إذا كان الاتهام مثيرًا.",
            "correct": false,
            "whyAr": "يعكس البديل الموقف دون سند."
          }
        ]
      },
      {
        "id": "r3-q10",
        "skill": "punctuation",
        "prompt": "Choose a correctly punctuated sentence.",
        "choices": [
          {
            "text": "The label, was missing; the team checked, the records.",
            "correct": false,
            "whyAr": "تفصل الفواصل أجزاء التركيب الواحد دون سبب."
          },
          {
            "text": "The label was missing the team checked the records.",
            "correct": false,
            "whyAr": "يلصق البديل جملتين تامتين دون علامة أو رابط."
          },
          {
            "text": "The label was missing; the team checked the records.",
            "correct": true,
            "whyAr": "يمكن وصل جملتين مستقلتين متصلتين بالمعنى بفاصلة منقوطة."
          }
        ]
      },
      {
        "id": "r3-q11",
        "skill": "writing",
        "prompt": "A reliable news report should distinguish ...",
        "choices": [
          {
            "text": "long words from every short word",
            "correct": false,
            "whyAr": "ليس طول الكلمات معيارًا لموثوقية الخبر."
          },
          {
            "text": "a checked fact from an unconfirmed explanation",
            "correct": true,
            "whyAr": "يميز التقرير الموثوق ما ثبت مما بقي تفسيرًا غير مؤكد."
          },
          {
            "text": "fiction from facts by changing no labels",
            "correct": false,
            "whyAr": "يتطلب التمييز توضيحًا صريحًا، ولا يتحقق بإخفاء الفروق."
          }
        ]
      },
      {
        "id": "r3-q12",
        "skill": "writing",
        "prompt": "A fair mystery solution should ...",
        "choices": [
          {
            "text": "connect with clues introduced earlier",
            "correct": true,
            "whyAr": "يتيح هذا المسار للقارئ فهم الحل من أدلة ظهرت سابقًا."
          },
          {
            "text": "ignore the evidence completely",
            "correct": false,
            "whyAr": "يلغي تجاهل الدليل أساس حل اللغز."
          },
          {
            "text": "depend only on a new character never mentioned",
            "correct": false,
            "whyAr": "لا يحقق حل خارج الأدلة المقدمة منطق اللغز المطلوب."
          }
        ]
      }
    ],
    "multiQuestions": [
      {
        "id": "r3-m1",
        "prompt": "Choose TWO words close to “enormous” when describing size.",
        "choices": [
          {
            "text": "tiny",
            "correct": false,
            "whyAr": "تعني صغيرًا جدًا، فتعكس الاتجاه المطلوب."
          },
          {
            "text": "minute",
            "correct": false,
            "whyAr": "تعني ضئيلًا في الاستعمال الوصفي المقصود."
          },
          {
            "text": "invisible",
            "correct": false,
            "whyAr": "تعني غير مرئي، ولا تحدد كبر الحجم."
          },
          {
            "text": "immense",
            "correct": true,
            "whyAr": "تعني ضخمًا، فتقارب المعنى المطلوب."
          },
          {
            "text": "huge",
            "correct": true,
            "whyAr": "تعني كبيرًا جدًا في السياق نفسه."
          }
        ]
      },
      {
        "id": "r3-m2",
        "prompt": "Choose TWO words close to “mysterious” in “a mysterious event”.",
        "choices": [
          {
            "text": "obvious",
            "correct": false,
            "whyAr": "تعني واضحًا، فتعاكس الغموض."
          },
          {
            "text": "ordinary",
            "correct": false,
            "whyAr": "تعني عاديًا، وليست مرادفة للغموض."
          },
          {
            "text": "documented",
            "correct": false,
            "whyAr": "تعني موثقًا، ولا تعني غامضًا."
          },
          {
            "text": "puzzling",
            "correct": true,
            "whyAr": "تعني محيرًا يتطلب تفسيرًا."
          },
          {
            "text": "enigmatic",
            "correct": true,
            "whyAr": "تعني غامضًا غير واضح المعنى."
          }
        ]
      }
    ],
    "transformations": [
      {
        "prompt": "Use the passive: The curator has checked the record.",
        "model": "The record has been checked by the curator.",
        "whyAr": "نحفظ المضارع التام باستخدام has been + التصريف الثالث."
      },
      {
        "prompt": "Use “had been”: She started sorting at ten. She was still sorting at eleven when the wind arrived.",
        "model": "She had been sorting for an hour when the wind arrived.",
        "whyAr": "تبرز مدة الساعة استمرار النشاط قبل نقطة أخرى في الماضي."
      },
      {
        "prompt": "Explain the difference: I stopped reading. / I stopped to read.",
        "model": "In the first sentence, I ended the reading activity. In the second, I paused another activity in order to read.",
        "whyAr": "لا يتطابق معنى صيغة -ing مع معنى المصدر المسبوق بـ to بعد هذا الفعل."
      }
    ],
    "writing": {
      "prompt": "Write an expository article of 180–200 words explaining how students can check information before sharing it.",
      "model": "Checking information before sharing it is a useful habit for every student. A surprising message may attract attention, but popularity does not show whether a claim is accurate. A clear checking process reduces the chance of spreading a mistake.\n\nFirst, identify exactly what the message claims. Separate a reported event from an opinion or a prediction. A statement about something that happened yesterday requires different evidence from a personal judgment about a film.\n\nNext, look for the original source. Check who produced the information, when it was published, and whether important conditions have been left out. An old photograph may be genuine while the new description attached to it is false. Reading beyond the headline often reveals such differences.\n\nThen compare the claim with another reliable source. Agreement between copies of the same unsupported post does not provide independent confirmation. If a detail remains uncertain, describe it as uncertain or wait before sharing it.\n\nFinally, pass on the context as well as the claim. Include a useful source reference and correct any mistake openly. These steps cannot remove every uncertainty, but they make communication more careful and trustworthy.",
      "stepsAr": [
        "حدد الغرض التفسيري والقارئ.",
        "رتب الخطوات بروابط وأمثلة محددة.",
        "اختم بفائدة العملية مع بيان حدودها."
      ],
      "rubricAr": [
        "تفسير مرتب دون اتهام أفراد.",
        "خطوات قابلة للتطبيق، ومثال يفرق بين الحقيقة والرأي.",
        "مصادر واضحة وبيان لحدود اليقين.",
        "فقرات وروابط وزمن وترقيم سليم.",
        "راجعت المدى 180–200 كلمة دون تكرار."
      ]
    }
  },
  {
    "id": "review-4",
    "title": "مراجعة 4: أشخاص يتركون أثرًا",
    "scopeAr": "الوحدات 10–12",
    "descriptionAr": "الضيافة والأدب والاختيار الجامعي في نص جديد، مع صلة ومقارنة وسؤال مذيل وترجمة وكتابة سيرة.",
    "pdfPages": [
      245,
      252
    ],
    "printedPages": "91–98",
    "passage": "When Mariam joined a university reading club, she expected long discussions about famous books. She did not expect to help create a welcome pack for new students. The club’s adviser, who had once moved to a new city herself, asked each member to contribute something useful.\n\nMariam interviewed an older student whose first month had been difficult. He explained that a clear map and a friendly invitation had helped more than an expensive gift. Another member wrote a short poem about finding a familiar voice in an unfamiliar place. The group included both items, but they checked that each page had a practical purpose.\n\nAt the end of the term, new students were invited to comment on the pack. Several said that the map was easier to use than the university’s larger printed guide. Others valued a list of people who could answer questions. The poem received fewer comments, yet one reader said it had made the pack feel personal rather than official. Mariam learned that different forms of writing could serve the same welcome without doing exactly the same job.",
    "questions": [
      {
        "id": "r4-q1",
        "skill": "reading",
        "prompt": "What surprised Mariam about the club?",
        "choices": [
          {
            "text": "It refused to read any literature.",
            "correct": false,
            "whyAr": "لا يقول النص إن النادي امتنع عن قراءة الأدب."
          },
          {
            "text": "It charged students for an expensive gift.",
            "correct": false,
            "whyAr": "وردت الهدية في المقارنة، لا بوصفها تكلفة فرضها النادي."
          },
          {
            "text": "It worked on a practical welcome pack.",
            "correct": true,
            "whyAr": "توقعت مريم نقاشات عن الكتب، ولم تتوقع إعداد حزمة مساعدة عملية."
          }
        ]
      },
      {
        "id": "r4-q2",
        "skill": "reading",
        "prompt": "Why did the older student value a map and an invitation?",
        "choices": [
          {
            "text": "They had helped him during a difficult first month.",
            "correct": true,
            "whyAr": "يربط النص المنفعة بتجربة صعوبة الطالب في بداية دراسته."
          },
          {
            "text": "They guaranteed a job after graduation.",
            "correct": false,
            "whyAr": "لا يتضمن النص ضمان وظيفة بعد التخرج."
          },
          {
            "text": "They removed the need to ask anyone questions.",
            "correct": false,
            "whyAr": "تتضمن الحزمة قائمة بأشخاص يمكن سؤالهم، فلا تلغي طلب المساعدة."
          }
        ]
      },
      {
        "id": "r4-q3",
        "skill": "reading",
        "prompt": "Which interpretation of the poem’s role is best supported?",
        "choices": [
          {
            "text": "It contained all the university’s maps.",
            "correct": false,
            "whyAr": "الخريطة والقصيدة عنصران مختلفان في الحزمة."
          },
          {
            "text": "It added a personal feeling for at least one reader.",
            "correct": true,
            "whyAr": "ذكر قارئ واحد هذا الأثر؛ ولا تعمم الفقرة الاستجابة على الجميع."
          },
          {
            "text": "Everyone thought it was the only useful page.",
            "correct": false,
            "whyAr": "كانت تعليقات القراء على القصيدة أقل، ولم يجمع الجميع على أنها الصفحة المفيدة الوحيدة."
          }
        ]
      },
      {
        "id": "r4-q4",
        "skill": "relative",
        "prompt": "Complete: A student ... first month was difficult shared his experience.",
        "choices": [
          {
            "text": "which",
            "correct": false,
            "whyAr": "لا تعبر which عن علاقة الإضافة لشخص في هذا التركيب."
          },
          {
            "text": "who",
            "correct": false,
            "whyAr": "تلزم علاقة إضافة قبل first month، ولا تكفي who التي تمثل فاعلًا في تركيب آخر."
          },
          {
            "text": "whose",
            "correct": true,
            "whyAr": "تربط whose الطالب بشهره الأول، وتعبر عن علاقة الإضافة."
          }
        ]
      },
      {
        "id": "r4-q5",
        "skill": "relative",
        "prompt": "The adviser is already identified. Choose a clause adding extra information.",
        "choices": [
          {
            "text": "The adviser, that had moved cities, understood the problem.",
            "correct": false,
            "whyAr": "لا تستخدم that في الصلة غير المحددة المحاطة بالفواصل."
          },
          {
            "text": "The adviser, who had moved cities, understood the problem.",
            "correct": true,
            "whyAr": "تعرض الفواصل معلومة إضافية عن شخص محدد، وتمثل who فاعل الصلة."
          },
          {
            "text": "The adviser, had moved cities, understood the problem.",
            "correct": false,
            "whyAr": "حذف البديل فاعل الصلة، ووضع بنيتين فعليتين دون رابط سليم."
          }
        ]
      },
      {
        "id": "r4-q6",
        "skill": "comparison",
        "prompt": "Choose the correct comparison.",
        "choices": [
          {
            "text": "The map was much easier to use than the larger guide.",
            "correct": true,
            "whyAr": "تقوي much صيغة easier، وتحدد than الطرف الثاني في المقارنة."
          },
          {
            "text": "The map was easiest than the guide.",
            "correct": false,
            "whyAr": "تمثل easiest صيغة التفضيل العليا، ولا تستخدم بهذه الصورة مع than."
          },
          {
            "text": "The map was more easier to use than the guide.",
            "correct": false,
            "whyAr": "الجمع بين more وeasier مقارنة مضاعفة غير صحيحة."
          }
        ]
      },
      {
        "id": "r4-q7",
        "skill": "tags",
        "prompt": "Complete: Everyone needs support at first, ...?",
        "choices": [
          {
            "text": "doesn’t they",
            "correct": false,
            "whyAr": "يأخذ الضمير they الفعل المساعد do، وليس does."
          },
          {
            "text": "aren’t he",
            "correct": false,
            "whyAr": "لا يوجد فعل مساعد من be في الجملة، ولا يطابق he المرجع everyone هنا."
          },
          {
            "text": "don’t they",
            "correct": true,
            "whyAr": "يأتي الفعل الرئيسي مفردًا مع everyone، ويعود عليه they في السؤال المذيل مع do."
          }
        ]
      },
      {
        "id": "r4-q8",
        "skill": "translation",
        "prompt": "Translate: «الطالب الذي قابلته أعطاني نصيحة مفيدة».",
        "choices": [
          {
            "text": "The student I met gave me useful advice.",
            "correct": true,
            "whyAr": "يمكن حذف ضمير الوصل المفعول في الصلة المحددة، وكلمة advice غير معدودة."
          },
          {
            "text": "The student met I gave me a useful advices.",
            "correct": false,
            "whyAr": "اختل ترتيب فاعل الصلة، وجمعت advice على نحو غير صحيح."
          },
          {
            "text": "The student where I met gave a useful advice.",
            "correct": false,
            "whyAr": "لا تؤدي where دور المفعول الشخصي، ولا تأخذ advice أداة التنكير a هنا."
          }
        ]
      },
      {
        "id": "r4-q9",
        "skill": "translation",
        "prompt": "Choose the Arabic meaning: “Feedback helps learners improve without promising instant success.”",
        "choices": [
          {
            "text": "تمنع التغذية الراجعة أي تحسن.",
            "correct": false,
            "whyAr": "يعكس البديل معنى helps."
          },
          {
            "text": "تساعد التغذية الراجعة المتعلمين على التحسن دون أن تعدهم بنجاح فوري.",
            "correct": true,
            "whyAr": "تحفظ الترجمة المساعدة ونفي الوعد بنجاح فوري."
          },
          {
            "text": "تضمن التعليقات النجاح الفوري لكل متعلم.",
            "correct": false,
            "whyAr": "تحول نفي الضمان إلى ضمان مطلق."
          }
        ]
      },
      {
        "id": "r4-q10",
        "skill": "punctuation",
        "prompt": "Choose the correct form for this question tag.",
        "choices": [
          {
            "text": "The pack is ready, doesn’t it?",
            "correct": false,
            "whyAr": "فعل الجملة is؛ فيطابقه isn’t في الذيل، وليس doesn’t."
          },
          {
            "text": "The pack is ready, isn’t it?",
            "correct": true,
            "whyAr": "تسبق السؤال المذيل فاصلة، وتتبعه علامة استفهام، مع فعل مساعد مطابق."
          },
          {
            "text": "The pack is ready isn’t it.",
            "correct": false,
            "whyAr": "ينقص البديل الفصل بالفاصلة وعلامة الاستفهام."
          }
        ]
      },
      {
        "id": "r4-q11",
        "skill": "writing",
        "prompt": "What should a concise biography focus on?",
        "choices": [
          {
            "text": "Invented dates presented as verified facts",
            "correct": false,
            "whyAr": "يفسد عرض التواريخ المختلقة بوصفها حقائق موثقة صدق السيرة."
          },
          {
            "text": "Only the writer’s own day in first person",
            "correct": false,
            "whyAr": "هذا أقرب إلى يومية الكاتب، لا إلى سيرة شخص آخر."
          },
          {
            "text": "Important life stages, achievements, and their significance",
            "correct": true,
            "whyAr": "تنظم السيرة الحقائق ذات الدلالة وعلاقتها بحياة الشخص وأثره."
          }
        ]
      },
      {
        "id": "r4-q12",
        "skill": "writing",
        "prompt": "Which feature can support a short poem without requiring rhyme?",
        "choices": [
          {
            "text": "A rule that every line must give a statistic",
            "correct": false,
            "whyAr": "ذكر إحصاء في كل سطر ليس شرطًا شعريًا في الورشة."
          },
          {
            "text": "An image that connects with a feeling",
            "correct": true,
            "whyAr": "يمكن أن تعمل الصورة والشعور والموسيقى دون قافية إلزامية."
          },
          {
            "text": "No choice of words or rhythm at all",
            "correct": false,
            "whyAr": "يلغي البديل عناصر الصياغة الشعرية من اختيار كلمات وإيقاع."
          }
        ]
      }
    ],
    "multiQuestions": [
      {
        "id": "r4-m1",
        "prompt": "Choose TWO words close to “inspiring” in “an inspiring speaker”.",
        "choices": [
          {
            "text": "discouraging",
            "correct": false,
            "whyAr": "تعني مثبطًا للهمة، لا ملهمًا."
          },
          {
            "text": "irrelevant",
            "correct": false,
            "whyAr": "تعني غير متصل بالموضوع، فلا تؤدي معنى الإلهام."
          },
          {
            "text": "isolating",
            "correct": false,
            "whyAr": "تعني عازلًا، ولا تساوي الإلهام."
          },
          {
            "text": "motivating",
            "correct": true,
            "whyAr": "تصف ما يدفع إلى الفعل والاجتهاد."
          },
          {
            "text": "encouraging",
            "correct": true,
            "whyAr": "تصف ما يبعث التشجيع والثقة."
          }
        ]
      },
      {
        "id": "r4-m2",
        "prompt": "Choose TWO words opposite to “cheerful”.",
        "choices": [
          {
            "text": "joyful",
            "correct": false,
            "whyAr": "قريبة من البهجة، وليست ضدها."
          },
          {
            "text": "happy",
            "correct": false,
            "whyAr": "قريبة من cheerful، وليست ضدها."
          },
          {
            "text": "bright",
            "correct": false,
            "whyAr": "قد تصف البهجة، فلا تؤدي معنى الحزن المقابل هنا."
          },
          {
            "text": "gloomy",
            "correct": true,
            "whyAr": "تعني كئيبًا في المقابلة الوجدانية المقصودة."
          },
          {
            "text": "sad",
            "correct": true,
            "whyAr": "تعني حزينًا، فتعكس المرح المقصود."
          }
        ]
      }
    ],
    "transformations": [
      {
        "prompt": "Join with a defining relative clause: I met a mentor. Her advice helped me.",
        "model": "I met a mentor whose advice helped me.",
        "whyAr": "تربط whose علاقة الإضافة بالمرجع، ولا نضيف her بعدها."
      },
      {
        "prompt": "Rewrite with “as … as”: The short guide and the long guide are equally useful.",
        "model": "The short guide is as useful as the long guide.",
        "whyAr": "تستخدم المساواة as + صفة + as، دون إضافة more."
      },
      {
        "prompt": "Add a question tag: Let’s compare the courses.",
        "model": "Let’s compare the courses, shall we?",
        "whyAr": "يمثل Let’s اقتراحًا جماعيًا، ويأخذ shall we في السؤال المذيل."
      }
    ],
    "writing": {
      "prompt": "Write a 180–200-word biography of a fictional volunteer. State that the person is fictional, and use a clear life sequence.",
      "model": "The following biography describes a fictional volunteer, Salma Nabil. Her story illustrates how a small educational project might grow through patience and cooperation. It is not a record of a real person.\n\nSalma was born in a coastal town in 1990. As a child, she enjoyed borrowing books from her school library and reading stories to her younger cousins. She later studied education and became a primary-school teacher. During her first year at work, she noticed that some pupils had few opportunities to read outside lessons.\n\nIn 2016, Salma started a weekly reading circle with two colleagues. At first, they used one borrowed classroom and a box of donated books. The project faced difficulties: transport was unreliable, and volunteers could not always attend. Rather than promise a service they could not maintain, the team reduced the schedule and trained local helpers.\n\nOver the next five years, the circle developed several small neighbourhood groups. Salma’s main achievement was not a famous award but a system that other volunteers could continue. Her fictional example shows why a biography should connect dates and actions with lasting influence, rather than list events without explaining their meaning.",
      "stepsAr": [
        "صرح بأن الشخص خيالي قبل عرض الأحداث.",
        "رتب المراحل زمنيًا، واربط الإنجاز بصعوبة وأثر.",
        "اختم بسبب أهمية الشخص، دون ادعاء جوائز أو تاريخ حقيقي."
      ],
      "rubricAr": [
        "خيال معلن وترتيب واضح للحياة.",
        "حقائق ثابتة ومتسقة داخل السيناريو.",
        "سبب ونتيجة وصعوبات وأثر.",
        "ضمير الغائب وأزمنة وروابط وترقيم سليم.",
        "راجعت المدى 180–200 كلمة، ونقحت الحشو."
      ]
    }
  }
];

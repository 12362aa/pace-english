# التحقق الحالي — 9 ديسمبر 2026، إصدار 1.1.0

أذن أحمد في9 ديسمبر بنشر التحديثات الحالية. رُفع إصدار المنتج `d8e39f1edfa20a92dfed2b12f826f99739a9a122`، ونجح البناء والنشر في Actions [48308524963](https://github.com/12362aa/pace-english/actions/runs/48308524963). أُعيدت اختبارات19/19 والتدقيق والبناء قبل الرفع. الرابط العام <https://12362aa.github.io/pace-english/> وملفات الحمولة27/27 عادت HTTP200 وبأحجام وSHA256 مطابقة لبناء نظيف من أجسامGit بنهاياتLF (`git -c core.autocrlf=false archive`). الحجم1290799بايت، وبصمةrelease.json `17bc3a53dc54e83286486b36960eac9d2ef8f463f566019a3aee2ed3824be428`. دليل الفحص `tmp/english-public-d8e39f1-lf.json`. المقارنة الأولى مع بناءWindows لم تطابق بسببCRLF، وحفظ دليلها؛ لم يغيّر المصدر للتحايل على المقارنة.

الفحوص التالية تخص المصدر الذي نُشر؛ دليل النشر أعلاه. لا تسجل الفحوص قبولًا مرئيًا جديدًا نيابة عن أحمد. سجل6 ديسمبر أدناه يخص الإصدار السابق.

- المصدر الرسمي مثبت: كتاب الطالب 2026/2027، 286 صفحة، SHA256 `8a68efde80dfe38bcbf9fa29a0906104d726c446436bbabd5c2b858327225b19`. خريطة كل حصة وإحالات PDF والمطبوع في CURRICULUM ومصفوفات specs. المحتوى أصلي، وPDF والنص المستخرج خارج البناء.
- المحتوى: 12 وحدة و60 حصة و200 محور و316 سؤالًا، 12 فصل رواية و60 سؤالًا، 4 أوراق و48 سؤالًا منفردًا و8 أسئلة «اختر إجابتين» و12 تحويلًا. 12 مختبرًا لغويًا بـ50 حالة. مجموع أسئلة الاختيار 432، منها424 سؤالًا منفردًا. دورة24 درس CEFR محفوظة في foundation.html بتخزين مستقل.
- `npm test`:19/19 ناجح. يشمل الحفظ والاستعادة وتنقية البيانات والتهريب وحفظ المفاتيح عند الخلط وتصنيف النشاط واختيار إجابتين والصوت الاختياري وإلغاء callbacks القديمة، وربط المختبرات وتصحيح التحويلات، وتدقيق البناء المعزول وبصماته وحفظ الإصدار السابق عند فشل التدقيق. أدلة: tmp/english-final-tests.log.
- `npm run check` ناجح: المفاتيح في حصص المنهج104/108/104، وتغطية المحاور وإحالات المصدر والأصول المحلية وsyntax سليمة. الدليل tmp/english-audit.log.
- فحص المتصفح عبر CUA وtmp/qa-secondary.html:4620 تحققًا؛60 حصة و12 فصلًا و4 أوراق،424 سؤالًا/1272 بديلًا،72 نشاطًا،50 حالة قواعد،80 زوجًا للمتعددات. تجرّب الأسباب والصواب والإعادة وإبطال النتيجة بعد تغيير الاختيار، ومسودات آمنة ودفتر وحفظ وبحث وفصل دراسي.152 صفحة على عرضي390 و320 بلا تجاوز أفقي. الفحص الواسع تم داخلiframe؛المشاهدة المنفصلة غطت سطح مكتب1280 وهاتف390 و320 والفاتح والداكن والتنقل وتركيز الكيبورد.
- فحص state مستقل:12/12 لاستعادة البيانات وإعادة التحميل، وحفظ تقدم foundation القديم وعدم اختلاطه بالجديد، ومسودات المسارين، واستعادة بيانات تالفة ورابط ناقص وترميز hash غير صالح. تغيرات بيانات الاختبار أعيدت إلى قيمها السابقة. الدليل tmp/english-browser-current.json، والأداة الخاصة غير مبنية.
- الصوت: محاولة تشغيل فعلية في المتصفح أعادت «تعذر إخراج الصوت»، ثم ظهر البديل المكتوب وعمل الإنهاء. لا أسجل سماع صوت ناجح. اختبارات الوحدة تثبت مسار pause/resume/chunks/cancellation ببديل اختباري فقط. الإنشاء مراجعة ذاتية ولا يوجد ادعاء تصحيح دلالي أو تقييم نطق آلي.
- البناء:27 ملف حمولة + release.json؛ مطابقة27/27،1291562 بايت، وبصمة manifest `31e6589528a4b42da81814db58d748e72f603206617747760359ba6f2c3aaa94`. الدليل tmp/english-final-build.log وtmp/english-build-integrity.json. هذه بصمة البناء المحلي؛ بصمة البناء المنشور منGit موثقة في أول السجل.

---

# Verification record — 6 December 2026

## Scope and source

Pace English is an original general English course for practical communication at CEFR A1–B1. `SOURCE_NOTES.md` links to the Council of Europe's CEFR overview, global scale, self-assessment grid, and descriptors. The course does not claim to be an Egyptian Ministry syllabus, certification exam, or official CEFR assessment. The Council of Europe pages returned HTTP 403 from this network during this check, so their current live availability was not verified.

## Content and automated checks

- 24 distinct lessons: 8 each for A1, A2, and B1.
- 72 lesson questions and 48 listening comprehension questions. Answer positions are balanced 24/24/24 and 16/16/16.
- Every lesson has an outcome, situation, language focus, four vocabulary entries, original reading, three explained lesson questions, a separate listening passage with two explained questions, a speaking prompt, and a writing prompt.
- Speaking recordings are optional, remain in page memory, and are not uploaded. Drafts and progress stay in browser local storage.
- `npm test`: **8/8 passed**, including content structure, answer balancing, listening alignment, search/scoring, path traversal protection, and clean import of the local server module.
- `npm run check`: **passed** for all 24 lessons, all 48 listening questions, answer distribution, and local runtime assets.
- `npm run build`: **passed**; creates a static `dist/` directory from the allowlist and copies the local JavaScript modules.

## Runtime and release state

- `npm start` served `http://localhost:4177/` with HTTP 200 and the expected Pace English document title; the root uses relative local app and stylesheet paths.
- Visible browser review: the home page and the first A1 lesson rendered in the in-app browser. The course navigation opened `Hello, nice to meet you`; selecting the correct answer displayed the expected explanation and `Solved: 1/3` feedback. The page returned to the home screen with course progress still at 0/24.
- At the captured desktop viewport (778×713 CSS px), the document width was 763 px and the browser reported no console errors. The responsive review then raised mobile body copy, answer text, and support labels to at least 12 px (14 px for lesson instructions and answers), moved the small-screen navigation to its own row, and enlarged key controls and answer choices to at least 44 px. A phone-width visual rendering remains unverified: the in-app browser screenshot stayed at its default layout after a 390×844 viewport override, so it did not demonstrate the narrow-screen breakpoint.
- A fresh HEAD check of the CEFR overview, global-scale table, and Companion Volume URLs on `coe.int` / `rm.coe.int` returned HTTP 403 from this network. The official references remain linked in `SOURCE_NOTES.md`; their live content was not independently retrieved during this check. The course therefore makes no claim of official approval or Egyptian curriculum alignment.
- The English project has its own GitHub repository and GitHub Pages workflow. Public-release verification is recorded below.
- The Arabic site and biological-geological site were separately checked as public HTTP 200 pages on this date; their project-specific release evidence is maintained in their own folders.

## Public release — 7 December 2026

- Public repository: <https://github.com/12362aa/pace-english>.
- Public site: <https://12362aa.github.io/pace-english/>.
- GitHub Actions run `47740005920` completed successfully: tests, course audit, static build, Pages artifact upload, and deployment all passed.
- Post-deployment smoke check returned HTTP 200 for the home page and the local stylesheet, favicon, app module, lesson content, and listening content. The page title matched Pace English.
- The phone-width visual rendering remains unverified; the desktop browser's attempted 390×844 override did not show the narrow-screen breakpoint. This limitation is retained in the release record.

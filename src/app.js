import { getLesson, lessons, levels, searchLessons } from "./content.js";
import { getListening } from "./listening.js";

const view = document.querySelector("#view");
const STATE_KEY = "pace-english-progress-v1";
const LESSON_IDS = new Set(lessons.map((lesson) => lesson.id));
let state = readState();
let query = "";
let levelFilter = "all";
let practiceSet = [];
let correctNow = new Set();
let lessonAttempted = new Set();
let lessonFirstTry = new Set();
let practiceAttempted = new Set();
let practiceFirstTry = new Set();
let listeningCorrect = new Set();
let listeningAttempted = new Set();
let listeningFirstTry = new Set();
let activeRecorder = null;
let activeStream = null;
let recordingChunks = [];
let recordingUrl = null;

function readState() {
  try {
    const data = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
    return {
      completed: Array.isArray(data.completed) ? data.completed.filter((id) => LESSON_IDS.has(id)) : [],
      best: data.best && typeof data.best === "object" ? Object.fromEntries(Object.entries(data.best).filter(([id, score]) => LESSON_IDS.has(id) && Number.isInteger(score) && score >= 0 && score <= 3)) : {},
      notes: data.notes && typeof data.notes === "object" ? Object.fromEntries(Object.entries(data.notes).filter(([id, note]) => LESSON_IDS.has(id) && typeof note === "string")) : {},
      practiceBest: Number.isInteger(data.practiceBest) && data.practiceBest >= 0 && data.practiceBest <= 5 ? data.practiceBest : 0,
      theme: data.theme === "dark" ? "dark" : "light"
    };
  } catch {
    return { completed: [], best: {}, notes: {}, practiceBest: 0, theme: "light" };
  }
}

function save() {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);
}
function raw(value) { return { html: String(value) }; }
function fmt(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    const value = values[key] ?? "";
    return value && typeof value === "object" && Object.hasOwn(value, "html") ? value.html : esc(value);
  });
}
function route() { return decodeURIComponent(location.hash.slice(1) || "learn"); }
function summary() {
  const done = new Set(state.completed);
  return { done, count: done.size, percent: Math.round((done.size / lessons.length) * 100) };
}
function nextLesson() { return lessons.find((lesson) => !state.completed.includes(lesson.id)) || lessons[0]; }
function toast(message) {
  const node = document.querySelector("#toast");
  node.textContent = message;
  node.classList.add("is-visible");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => node.classList.remove("is-visible"), 2400);
}
function activateNav(page) {
  const active = page.startsWith("lesson/") ? "learn" : page.split("/")[0];
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function lessonCard(lesson, done) {
  return fmt("<a class='lesson-card' href='#lesson/{id}'><span class='lesson-card-top'><span class='unit-label'>{unit} · {theme}</span><span class='lesson-time'>{status}</span></span><strong>{title}</strong><span class='lesson-outcome'>{outcome}</span><span class='card-arrow' aria-hidden='true'>↗</span></a>", {
    id: lesson.id, unit: String(lesson.unit).padStart(2, "0"), theme: lesson.theme,
    status: done ? "✓ Done" : lesson.time, title: lesson.title, outcome: lesson.outcome
  });
}

function renderHome() {
  const stats = summary();
  const visible = searchLessons(query, levelFilter);
  const groups = levels.map((item) => {
    const total = lessons.filter((lesson) => lesson.level === item.id).length;
    const done = lessons.filter((lesson) => lesson.level === item.id && stats.done.has(lesson.id)).length;
    const cards = visible.filter((lesson) => lesson.level === item.id).map((lesson) => lessonCard(lesson, stats.done.has(lesson.id))).join("");
    return fmt("<section class='level-section level-{tone}'><div class='level-heading'><div class='level-mark'><span>{id}</span></div><div><p class='eyebrow'>LEVEL {id}</p><h3>{name}</h3><p>{subtitle}</p></div><div class='level-count'><strong>{done}/{total}</strong><span>lessons done</span></div></div><div class='lesson-grid'>{cards}</div></section>", {
      tone: item.tone, id: item.id, name: item.name, subtitle: item.subtitle,
      done, total, cards: raw(cards || "<p class='empty-state'>No lessons match this search at this level.</p>")
    });
  }).join("");
  const chips = ["all", "A1", "A2", "B1"].map((item) => fmt("<button class='filter-chip {active}' type='button' data-action='filter' data-level='{id}' aria-pressed='{pressed}'>{label}</button>", {
    active: levelFilter === item ? "is-active" : "",
    id: item,
    pressed: String(levelFilter === item),
    label: item === "all" ? "All levels" : item
  })).join("");
  view.innerHTML = fmt("<section class='hero'><div class='hero-copy'><p class='eyebrow'><span class='eyebrow-dot'></span> A steady path from A1 to B1</p><h1>Make English<br><em>part of your day.</em></h1><p class='hero-lede'>Build confidence with short stories, useful words, and practice you can use in real conversations.</p><div class='hero-actions'><a class='button button-primary' href='#lesson/{next}'>Continue learning <span aria-hidden='true'>↗</span></a><a class='text-link' href='#course'>Explore the course <span aria-hidden='true'>↓</span></a></div><div class='hero-proof'><span><strong>24</strong> original lessons</span><span><strong>3</strong> CEFR stages</span><span><strong>1</strong> step at a time</span></div></div><div class='hero-art'><div class='orbit orbit-one'></div><div class='orbit orbit-two'></div><div class='art-sticker sticker-top'>SAY IT<br><b>YOUR WAY</b></div><div class='conversation-card'><div class='conversation-top'><span class='avatar avatar-coral'>L</span><span><b>Leila</b><small>at the café</small></span><span class='online-dot'></span></div><p class='conversation-prompt'>Could I have a table<br>by the window, please?</p><div class='conversation-footer'><span>POLITE REQUEST</span><button class='audio-button' type='button' data-action='speak' data-speech='Could I have a table by the window, please?' aria-label='Listen to the example'>▶</button></div></div><div class='art-note'><span class='note-check'>✓</span><span><b>One useful phrase</b><small>ready for the real world</small></span></div><div class='art-sticker sticker-bottom'>little<br><b>by little</b></div></div></section><section class='scope-note'><span class='scope-icon' aria-hidden='true'>i</span><p><strong>What this course is:</strong> original English practice for CEFR A1–B1. The framework guides the learning goals; this site is not an Egyptian Ministry textbook or exam specification. <a href='./SOURCE_NOTES.md'>Read the source note</a>.</p></section><section class='progress-banner' aria-label='Your learning progress'><div class='progress-copy'><span class='progress-kicker'>YOUR PACE</span><strong>{done} <span>of {total} lessons</span></strong><small>{message}</small></div><div class='progress-track' role='progressbar' aria-label='Course progress' aria-valuenow='{percent}' aria-valuemin='0' aria-valuemax='100'><span style='width:{percent}%'></span></div><a href='#progress' class='progress-link'>Open notebook <span aria-hidden='true'>→</span></a></section><section class='course-section' id='course'><div class='section-heading'><div><p class='eyebrow'>THE LEARNING PATH</p><h2>Pick up where you are.</h2><p>Every lesson moves from a useful situation to a small, clear practice.</p></div><a href='#practice' class='text-link'>Try a quick review <span aria-hidden='true'>↗</span></a></div><div class='course-tools'><label class='search-box'><span class='search-icon' aria-hidden='true'>⌕</span><span class='sr-only'>Search lessons and vocabulary</span><input id='lesson-search' type='search' placeholder='Search a lesson or word…' value='{query}' autocomplete='off'><kbd>Ctrl K</kbd></label><div class='filter-group' role='group' aria-label='Filter by level'>{chips}</div></div><div class='level-list'>{groups}</div></section><section class='practice-callout'><div class='callout-symbol' aria-hidden='true'>Aa</div><div><p class='eyebrow'>A FIVE-MINUTE RESET</p><h2>Remember more by using it.</h2><p>Mix a few questions from across the course and notice what already feels familiar.</p></div><a class='button button-light' href='#practice'>Start a quick review <span aria-hidden='true'>↗</span></a></section><section class='framework-row'><div class='framework-stamp'>A1<br><span>→</span><br>B1</div><div><p class='eyebrow'>A USEFUL FRAMEWORK, CLEARLY USED</p><h2>Learning goals, not copied lessons.</h2><p>The course is organised around practical communication tasks and CEFR bands. The lesson texts, examples, and questions are written for Pace English.</p></div><a href='./CURRICULUM.md' class='text-link'>See the course map <span aria-hidden='true'>↗</span></a></section>", {
    next: nextLesson().id, chips: raw(chips), groups: raw(groups), query,
    done: stats.count, total: lessons.length, percent: stats.percent,
    message: stats.count ? "A good habit is built one session at a time." : "Your notebook is ready when you are."
  });
}

function wordCard(item, index) {
  return fmt("<button class='word-card' type='button' data-action='flip-word' aria-expanded='false'><span class='word-index'>0{index}</span><span class='word-face'><b>{word}</b><small>{kind}</small></span><span class='word-back'><span>{meaning}</span><small>{example}</small></span><span class='flip-hint'>Tap to reveal ↗</span></button>", {
    index: index + 1, word: item.word, kind: item.kind, meaning: item.meaning, example: item.example
  });
}

function questionMarkup(question, index, mode = "lesson") {
  const practice = mode === "practice";
  const options = question.options.map((option, optionIndex) => fmt("<button type='button' class='answer-option' data-action='{action}' data-question='{q}' data-option='{o}' aria-pressed='false'>{option}</button>", {
    action: mode === "listening" ? "listening-answer" : practice ? "practice-answer" : "lesson-answer", q: index, o: optionIndex, option
  })).join("");
  return fmt("<fieldset class='{className}' data-question-group='{index}'><legend><span class='question-number'>0{number}</span><span>{prompt}</span></legend>{meta}<div class='answer-list'>{options}</div><p class='answer-feedback' aria-live='polite'></p></fieldset>", {
    className: practice ? "practice-question" : mode === "listening" ? "listening-question" : "quiz-item", index, number: index + 1, prompt: question.prompt,
    meta: practice ? "<div class='practice-meta'><span class='level-pill level-pill-" + question.level.toLowerCase() + "'>" + esc(question.level) + "</span><span>From " + esc(question.lessonTitle) + "</span></div>" : "",
    options: raw(options)
  });
}

function renderLesson(id) {
  const lesson = getLesson(id);
  if (!lesson) {
    view.innerHTML = "<section class='not-found'><p class='eyebrow'>LESSON NOT FOUND</p><h1>Let's find another way.</h1><a class='button button-primary' href='#learn'>Back to the course</a></section>";
    return;
  }
  correctNow = new Set();
  lessonAttempted = new Set();
  lessonFirstTry = new Set();
  listeningCorrect = new Set();
  listeningAttempted = new Set();
  listeningFirstTry = new Set();
  const listening = getListening(id);
  const index = lessons.findIndex((item) => item.id === id);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const done = state.completed.includes(id);
  const words = lesson.words.map(wordCard).join("");
  const questions = lesson.questions.map((question, qIndex) => questionMarkup(question, qIndex)).join("");
  const listeningQuestions = listening.questions.map((question, qIndex) => questionMarkup(question, qIndex, "listening")).join("");
  const previousLink = previous ? fmt("<a href='#lesson/{id}'><span>← Previous</span><b>{title}</b></a>", previous) : "<span></span>";
  const nextLink = next ? fmt("<a class='next-lesson' href='#lesson/{id}'><span>Next lesson →</span><b>{title}</b></a>", next) : "<a class='next-lesson' href='#progress'><span>Course complete →</span><b>View your notebook</b></a>";
  const writingGuide = lesson.level === "A1" ? "Aim for a few clear sentences." : lesson.level === "A2" ? "Aim for several connected sentences." : "Use the format and detail requested in the task.";
  const template = [
    "<section class='lesson-view'>",
    "<a class='back-link' href='#learn'><span aria-hidden='true'>←</span> All lessons</a>",
    "<div class='lesson-hero'><div><p class='eyebrow'>LEVEL {level} <span class='eyebrow-separator'>/</span> UNIT {unit} · {theme}</p><h1>{title}</h1><p class='lesson-outcome-large'>{outcome}</p></div><div class='lesson-meta'><span>{time}</span><span class='meta-dot'></span><span>{status}</span></div></div>",
    "<div class='scene-strip'><span class='scene-label'>THE MOMENT</span><p>{scene}</p><span class='scene-star' aria-hidden='true'>✳</span></div>",
    "<div class='lesson-columns'><div class='lesson-main-column'>",
    "<section class='lesson-panel vocabulary-panel'><div class='panel-heading'><div><p class='eyebrow'>WORDS TO CARRY WITH YOU</p><h2>A small, useful set.</h2></div><span class='panel-count'>{wordCount} words</span></div><p class='panel-instruction'>Choose a card to see what it means and how it works in a sentence.</p><div class='word-grid'>{words}</div></section>",
    "<section class='language-card'><div class='language-card-top'><span class='language-icon' aria-hidden='true'>Aa</span><span class='eyebrow'>LANGUAGE FOCUS</span></div><h2>{focusLabel}</h2><p>{focusRule}</p><div class='example-line'><span>TRY THIS</span><b>{focusExample}</b></div><p class='tip-line'><span aria-hidden='true'>✦</span> {focusTip}</p></section>",
    "<section class='reading-card'><div class='reading-card-head'><div><p class='eyebrow'>READ IT IN CONTEXT</p><h2>A little story, a real situation.</h2></div><button class='audio-button audio-button-large' type='button' data-action='speak-reading'>▶ <span>Listen</span></button></div><p class='reading-copy'>{reading}</p><div class='reading-source'>Original learning text · Pace English</div></section>",
    "<section class='listening-card'><div class='panel-heading'><div><p class='eyebrow'>LISTEN FOR THE DETAILS</p><h2>Listen first. Read after.</h2></div><span class='panel-count'>2 questions</span></div>",
    "<p class='panel-instruction'>Your browser reads a new passage aloud. Listen before opening the transcript, then answer both questions.</p>",
    "<div class='listening-controls'><button class='button button-dark' type='button' data-action='play-listening'>▶ Listen to the passage</button><button class='text-button' type='button' data-action='toggle-listening-transcript' aria-expanded='false'>Show transcript</button></div>",
    "<p class='listening-note'>The voice is generated by your browser; available voices vary by device.</p>",
    "<div class='listening-transcript' id='listening-transcript' hidden><span>TRANSCRIPT</span><p>{listeningScript}</p></div>",
    "<div class='listening-quiz'>{listeningQuestions}</div><div class='quiz-footer'><span id='listening-score' aria-live='polite'>Listen before you read the transcript.</span><button type='button' class='text-button' data-action='reset-listening'>Try listening again</button></div></section>",
    "<section class='quiz-panel'><div class='panel-heading'><div><p class='eyebrow'>CHECK WHAT YOU NOTICED</p><h2>Read, think, choose.</h2></div><span class='panel-count'>{questionCount} questions</span></div><p class='panel-instruction'>Answer each question. You can try again if you miss one.</p><div class='quiz-list'>{questions}</div><div class='quiz-footer'><span id='lesson-score' aria-live='polite'>Best score: {best}/{questionCount}</span><button type='button' class='text-button' data-action='reset-lesson-quiz'>Try again</button></div></section>",
    "</div><aside class='lesson-side-column'>",
    "<section class='side-card speak-card'><p class='eyebrow'>SAY IT OUT LOUD</p><h2>Make it yours.</h2><p>{speakPrompt}</p><button class='button button-dark' type='button' data-action='speak-prompt'>▶ Listen to the prompt</button>",
    "<div class='record-controls'><button class='button button-outline' id='record-start' type='button' data-action='start-recording'>Record my answer</button><button class='button button-outline' id='record-stop' type='button' data-action='stop-recording' disabled>Stop recording</button><audio id='spoken-response' controls hidden aria-label='Play your recorded speaking practice'></audio><button class='text-button' id='record-discard' type='button' data-action='discard-recording' hidden>Discard recording</button><p class='recording-status' id='recording-status' aria-live='polite'>Recording is optional. It stays in this page and is never uploaded.</p></div>",
    "<fieldset class='self-check'><legend>After you speak, check:</legend><label><input type='checkbox'> I answered the full prompt.</label><label><input type='checkbox'> I used {focusLabel} or its example.</label><label><input type='checkbox'> I spoke clearly enough to understand.</label></fieldset><p class='side-footnote'>A checklist supports self-review; it does not score pronunciation.</p></section>",
    "<section class='side-card writing-card'><p class='eyebrow'>WRITE A LITTLE</p><h2>Leave yourself a note.</h2><p>{writePrompt}</p><p class='writing-guide'>{writingGuide}</p><label class='sr-only' for='lesson-note'>Your writing draft</label><textarea id='lesson-note' rows='7' placeholder='Start with one sentence…'>{note}</textarea><p class='draft-status' id='draft-status' aria-live='polite'>0 words · Saved on this device</p>",
    "<fieldset class='self-check writing-check'><legend>Review your own draft:</legend><label><input type='checkbox'> I answered every part of the task.</label><label><input type='checkbox'> I checked {focusLabel} in my sentences.</label><label><input type='checkbox'> I reread for clear wording and punctuation.</label></fieldset><p class='side-footnote'>The checklist is for your review, not an automatic grade.</p></section>",
    "<section class='side-card finish-card'><span class='finish-check' aria-hidden='true'>{check}</span><p class='eyebrow'>YOUR NEXT SMALL STEP</p><h2>{finishTitle}</h2><p>{finishCopy}</p><button class='button button-primary button-wide' type='button' data-action='complete-lesson' data-lesson='{id}'>{finishButton}</button></section>",
    "</aside></div><nav class='lesson-pagination' aria-label='Lesson navigation'>{previousLink}{nextLink}</nav></section>"
  ].join("");
  view.innerHTML = fmt(template, {
    id, level: lesson.level, unit: String(lesson.unit).padStart(2, "0"), theme: lesson.theme,
    title: lesson.title, outcome: lesson.outcome, status: done ? "Completed" : "Not started",
    time: lesson.time, scene: lesson.scene, wordCount: lesson.words.length,
    words: raw(words), focusLabel: lesson.focus.label, focusRule: lesson.focus.rule,
    focusExample: lesson.focus.example, focusTip: lesson.focus.tip, reading: lesson.reading,
    listeningScript: listening.script, listeningQuestions: raw(listeningQuestions),
    questionCount: lesson.questions.length, questions: raw(questions), best: state.best[id] || 0,
    speakPrompt: lesson.speak, writePrompt: lesson.write, writingGuide, note: state.notes[id] || "",
    check: done ? "✓" : "✳", finishTitle: done ? "You came back to it." : "Mark this lesson complete.",
    finishCopy: done ? "This lesson is in your notebook." : "Your progress stays on this device, so your learning stays yours.",
    finishButton: done ? "Lesson completed ✓" : "Mark as complete",
    previousLink: raw(previousLink), nextLink: raw(nextLink)
  });
  updateDraftStatus(state.notes[id] || "");
}
function allQuestions() {
  return lessons.flatMap((lesson) => lesson.questions.map((question, index) => Object.assign({}, question, {
    level: lesson.level, lessonTitle: lesson.title, source: lesson.id + "-" + index
  })));
}
function makePracticeSet() {
  const pool = allQuestions();
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  practiceSet = pool.slice(0, 5);
  practiceAttempted = new Set();
  practiceFirstTry = new Set();
}
function renderPractice() {
  if (!practiceSet.length) makePracticeSet();
  correctNow = new Set();
  const questions = practiceSet.map((question, index) => questionMarkup(question, index, true)).join("");
  view.innerHTML = fmt("<section class='practice-page'><a class='back-link' href='#learn'><span aria-hidden='true'>←</span> Course library</a><div class='practice-intro'><div><p class='eyebrow'>A QUICK MIXED REVIEW</p><h1>Give your memory<br><em>a little workout.</em></h1><p>Five questions from different parts of the path. Think about meaning as well as form.</p></div><div class='review-badge'><span>05</span><small>questions</small></div></div><div class='review-note'><span aria-hidden='true'>✦</span> Your answers are checked in this browser. Nothing is sent to a server.</div><div class='practice-list'>{questions}</div><div class='practice-result'><span id='practice-score'>{best}</span><button type='button' class='button button-primary' data-action='new-practice'>Another set <span aria-hidden='true'>↻</span></button></div></section>", {
    questions: raw(questions), best: state.practiceBest ? "Best mixed-review score: " + state.practiceBest + "/5" : "Your score will appear here."
  });
}

function renderProgress() {
  const stats = summary();
  const notes = Object.values(state.notes).filter((note) => String(note).trim()).length;
  const scores = Object.values(state.best).filter(Number.isFinite);
  const average = scores.length ? (scores.reduce((sum, value) => sum + value, 0) / scores.length).toFixed(1) : "—";
  const levelMarkup = levels.map((item) => {
    const items = lessons.filter((lesson) => lesson.level === item.id);
    const done = items.filter((lesson) => stats.done.has(lesson.id)).length;
    const percent = Math.round(done / items.length * 100);
    const rows = items.map((lesson) => fmt("<a href='#lesson/{id}' class='notebook-lesson {doneClass}'><span class='notebook-status'>{mark}</span><span>{title}</span><small>{score}</small></a>", {
      id: lesson.id, doneClass: stats.done.has(lesson.id) ? "is-done" : "",
      mark: stats.done.has(lesson.id) ? "✓" : "·", title: lesson.title,
      score: state.best[lesson.id] ? "Best " + state.best[lesson.id] + "/3" : "Open lesson"
    })).join("");
    return fmt("<section class='notebook-level'><div class='notebook-level-head'><div><span class='level-pill level-pill-{idLower}'>{id}</span><h2>{name}</h2></div><b>{done}/{total}</b></div><div class='progress-track'><span style='width:{percent}%'></span></div><div class='notebook-lesson-list'>{rows}</div></section>", {
      idLower: item.id.toLowerCase(), id: item.id, name: item.name, done, total: items.length, percent, rows: raw(rows)
    });
  }).join("");
  view.innerHTML = fmt("<section class='notebook-page'><p class='eyebrow'>YOUR PERSONAL LEARNING LOG</p><h1>Small steps<br><em>add up.</em></h1><p class='notebook-lede'>Your course progress and saved writing live in this browser, just for you.</p><div class='notebook-stats'><article><span class='stat-symbol'>↗</span><strong>{done}<small>/{total}</small></strong><p>lessons completed</p></article><article><span class='stat-symbol'>✓</span><strong>{average}<small>{averageScale}</small></strong><p>best quiz average</p></article><article><span class='stat-symbol'>✎</span><strong>{notes}</strong><p>saved writing notes</p></article></div><div class='notebook-levels'>{levels}</div><div class='notebook-bottom'><p><strong>Your words stay yours.</strong> Pace saves progress and writing notes only in this browser.</p><button class='text-button text-button-muted' type='button' data-action='clear-progress'>Clear my local progress</button></div></section>", {
    done: stats.count, total: lessons.length, average, averageScale: average === "—" ? "" : "/3", notes, levels: raw(levelMarkup)
  });
}

function render() {
  const page = route();
  activateNav(page);
  if (page.startsWith("lesson/")) renderLesson(page.split("/")[1]);
  else if (page === "practice") renderPractice();
  else if (page === "progress") renderProgress();
  else renderHome();
  document.body.dataset.theme = state.theme;
  document.querySelector(".theme-label").textContent = state.theme === "dark" ? "Light mode" : "Dark mode";
}

function speak(text) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    toast("Text-to-speech is not available here. The written example is ready to read.");
    return;
  }
  window.speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.lang = "en-US";
  line.rate = 0.92;
  window.speechSynthesis.speak(line);
}

function updateDraftStatus(text) {
  const status = document.querySelector("#draft-status");
  if (!status) return;
  const words = String(text).trim().split(/\s+/).filter(Boolean).length;
  status.textContent = words + (words === 1 ? " word" : " words") + " · Saved on this device";
}

function answerListening(button) {
  const index = Number(button.dataset.question);
  const option = Number(button.dataset.option);
  const question = getListening(route().split("/")[1])?.questions[index];
  const group = button.closest("[data-question-group]");
  if (!question || group.querySelector(".is-correct")) return;
  const firstTry = !listeningAttempted.has(index);
  listeningAttempted.add(index);
  group.querySelectorAll(".answer-option").forEach((item) => item.setAttribute("aria-pressed", "false"));
  button.setAttribute("aria-pressed", "true");
  const feedback = group.querySelector(".answer-feedback");
  if (option === question.answer) {
    button.classList.add("is-correct");
    group.querySelectorAll(".answer-option").forEach((item) => { if (item !== button) item.disabled = true; });
    listeningCorrect.add(index);
    if (firstTry) listeningFirstTry.add(index);
    feedback.textContent = "That's right. " + question.explain;
  } else {
    button.classList.add("is-wrong");
    feedback.textContent = "Not quite. " + question.explain;
    window.setTimeout(() => button.classList.remove("is-wrong"), 800);
  }
  const score = document.querySelector("#listening-score");
  if (listeningCorrect.size === questionCountForListening()) {
    score.textContent = "Listening check complete · First-try score: " + listeningFirstTry.size + "/2";
  } else {
    score.textContent = "Solved: " + listeningCorrect.size + "/2 · Keep listening for the details.";
  }
}

function questionCountForListening() {
  return getListening(route().split("/")[1])?.questions.length ?? 0;
}

async function startRecording() {
  const status = document.querySelector("#recording-status");
  const start = document.querySelector("#record-start");
  const stop = document.querySelector("#record-stop");
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    status.textContent = "Audio recording is not available in this browser. Use the speaking checklist instead.";
    return;
  }
  try {
    activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "";
    activeRecorder = new MediaRecorder(activeStream, type ? { mimeType: type } : undefined);
    recordingChunks = [];
    activeRecorder.ondataavailable = (event) => { if (event.data.size) recordingChunks.push(event.data); };
    activeRecorder.onstop = () => {
      activeStream?.getTracks().forEach((track) => track.stop());
      activeStream = null;
      if (activeRecorder !== recorderForThisTake) return;
      activeRecorder = null;
      const blob = new Blob(recordingChunks, { type: recorderForThisTake.mimeType || "audio/webm" });
      recordingChunks = [];
      if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      recordingUrl = URL.createObjectURL(blob);
      const audio = document.querySelector("#spoken-response");
      if (audio) { audio.src = recordingUrl; audio.hidden = false; }
      const discard = document.querySelector("#record-discard");
      if (discard) discard.hidden = false;
      if (start) start.disabled = false;
      if (stop) stop.disabled = true;
      if (status) status.textContent = "Recording ready to replay. It remains in this page memory and is never uploaded.";
    };
    const recorderForThisTake = activeRecorder;
    activeRecorder.start();
    start.disabled = true;
    stop.disabled = false;
    status.textContent = "Recording… Press Stop when you have finished.";
  } catch (error) {
    activeStream?.getTracks().forEach((track) => track.stop());
    activeStream = null;
    activeRecorder = null;
    if (start) start.disabled = false;
    if (stop) stop.disabled = true;
    status.textContent = error?.name === "NotAllowedError"
      ? "Microphone access was not allowed. You can still practise aloud without recording."
      : "Could not start a recording here. You can still practise aloud without recording.";
  }
}

function stopRecording() {
  if (activeRecorder?.state === "recording") activeRecorder.stop();
}

function clearRecording() {
  const recorder = activeRecorder;
  activeRecorder = null;
  if (recorder) {
    recorder.ondataavailable = null;
    recorder.onstop = null;
    if (recorder.state !== "inactive") recorder.stop();
  }
  activeStream?.getTracks().forEach((track) => track.stop());
  activeStream = null;
  recordingChunks = [];
  if (recordingUrl) URL.revokeObjectURL(recordingUrl);
  recordingUrl = null;
}

function discardRecording() {
  clearRecording();
  const audio = document.querySelector("#spoken-response");
  if (audio) { audio.pause(); audio.removeAttribute("src"); audio.hidden = true; }
  const discard = document.querySelector("#record-discard");
  if (discard) discard.hidden = true;
  const start = document.querySelector("#record-start");
  if (start) start.disabled = false;
  const status = document.querySelector("#recording-status");
  if (status) status.textContent = "Recording removed from this page. Nothing was uploaded.";
}

function answer(button, practice) {
  const index = Number(button.dataset.question);
  const option = Number(button.dataset.option);
  const question = practice ? practiceSet[index] : getLesson(route().split("/")[1])?.questions[index];
  const group = button.closest("[data-question-group]");
  if (!question || group.querySelector(".is-correct")) return;
  const attempted = practice ? practiceAttempted : lessonAttempted;
  const firstTry = !attempted.has(index);
  attempted.add(index);
  group.querySelectorAll(".answer-option").forEach((item) => item.setAttribute("aria-pressed", "false"));
  button.setAttribute("aria-pressed", "true");
  const feedback = group.querySelector(".answer-feedback");
  if (option === question.answer) {
    button.classList.add("is-correct");
    group.querySelectorAll(".answer-option").forEach((item) => { if (item !== button) item.disabled = true; });
    feedback.textContent = "That's right. " + question.explain;
    correctNow.add(index);
    if (firstTry) (practice ? practiceFirstTry : lessonFirstTry).add(index);
  } else {
    button.classList.add("is-wrong");
    feedback.textContent = "Not quite. " + question.explain;
    window.setTimeout(() => button.classList.remove("is-wrong"), 800);
  }
  if (practice) {
    const scoreLabel = document.querySelector("#practice-score");
    if (correctNow.size === practiceSet.length) {
      state.practiceBest = Math.max(state.practiceBest, practiceFirstTry.size);
      save();
      scoreLabel.textContent = "First-try score: " + practiceFirstTry.size + "/5 · Best: " + state.practiceBest + "/5";
    } else {
      scoreLabel.textContent = correctNow.size + " of 5 solved · First-try score so far: " + practiceFirstTry.size + "/5";
    }
  } else {
    const lesson = getLesson(route().split("/")[1]);
    const scoreLabel = document.querySelector("#lesson-score");
    if (correctNow.size === lesson.questions.length) {
      state.best[lesson.id] = Math.max(state.best[lesson.id] || 0, lessonFirstTry.size);
      save();
      scoreLabel.textContent = "First-try score: " + lessonFirstTry.size + "/" + lesson.questions.length + " · Best: " + state.best[lesson.id] + "/" + lesson.questions.length;
    } else {
      scoreLabel.textContent = "Solved: " + correctNow.size + "/" + lesson.questions.length + " · First-try score so far: " + lessonFirstTry.size + "/" + lesson.questions.length;
    }
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "filter") {
    levelFilter = button.dataset.level;
    renderHome();
  } else if (action === "flip-word") {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    button.classList.toggle("is-flipped", !open);
    button.querySelector(".flip-hint").textContent = open ? "Tap to reveal ↗" : "Tap to turn back ↙";
  } else if (action === "lesson-answer") answer(button, false);
  else if (action === "practice-answer") answer(button, true);
  else if (action === "listening-answer") answerListening(button);
  else if (action === "speak") speak(button.dataset.speech);
  else if (action === "speak-reading" || action === "speak-prompt") {
    const lesson = getLesson(route().split("/")[1]);
    if (lesson) speak(action === "speak-reading" ? lesson.reading : lesson.speak);
  } else if (action === "play-listening") {
    const listening = getListening(route().split("/")[1]);
    if (listening) speak(listening.script);
  } else if (action === "toggle-listening-transcript") {
    const transcript = document.querySelector("#listening-transcript");
    const toggle = document.querySelector("[data-action='toggle-listening-transcript']");
    transcript.hidden = !transcript.hidden;
    toggle.setAttribute("aria-expanded", String(!transcript.hidden));
    toggle.textContent = transcript.hidden ? "Show transcript" : "Hide transcript";
  } else if (action === "reset-listening") {
    listeningCorrect = new Set();
    listeningAttempted = new Set();
    listeningFirstTry = new Set();
    document.querySelectorAll(".listening-question").forEach((item) => {
      item.querySelectorAll(".answer-option").forEach((choice) => { choice.disabled = false; choice.classList.remove("is-correct", "is-wrong"); choice.setAttribute("aria-pressed", "false"); });
      item.querySelector(".answer-feedback").textContent = "";
    });
    document.querySelector("#listening-score").textContent = "Listen before you read the transcript.";
    document.querySelector("#listening-transcript").hidden = true;
    const toggle = document.querySelector("[data-action='toggle-listening-transcript']");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Show transcript";
  } else if (action === "start-recording") {
    startRecording();
  } else if (action === "stop-recording") {
    stopRecording();
  } else if (action === "discard-recording") {
    discardRecording();
  } else if (action === "complete-lesson") {
    if (!state.completed.includes(button.dataset.lesson)) state.completed.push(button.dataset.lesson);
    save();
    clearRecording();
    toast("Lesson added to your notebook.");
    render();
  } else if (action === "reset-lesson-quiz") {
    correctNow = new Set();
    lessonAttempted = new Set();
    lessonFirstTry = new Set();
    document.querySelectorAll(".quiz-item").forEach((item) => {
      item.querySelectorAll(".answer-option").forEach((choice) => { choice.disabled = false; choice.classList.remove("is-correct", "is-wrong"); choice.setAttribute("aria-pressed", "false"); });
      item.querySelector(".answer-feedback").textContent = "";
    });
    const lesson = getLesson(route().split("/")[1]);
    document.querySelector("#lesson-score").textContent = "Best first-try score: " + (state.best[lesson.id] || 0) + "/3";
  } else if (action === "new-practice") {
    makePracticeSet();
    renderPractice();
  } else if (action === "clear-progress" && window.confirm("Clear all lesson progress, quiz scores, and saved writing notes from this browser?")) {
    state.completed = [];
    state.best = {};
    state.notes = {};
    state.practiceBest = 0;
    save();
    toast("Local progress cleared.");
    renderProgress();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "lesson-search") {
    query = event.target.value;
    renderHome();
    const input = document.querySelector("#lesson-search");
    input.focus();
    input.setSelectionRange(query.length, query.length);
  } else if (event.target.id === "lesson-note") {
    const text = event.target.value;
    state.notes[route().split("/")[1]] = text;
    save();
    updateDraftStatus(text);
  }
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  save();
  document.body.dataset.theme = state.theme;
  document.querySelector(".theme-label").textContent = state.theme === "dark" ? "Light mode" : "Dark mode";
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    location.hash = "#learn";
    window.setTimeout(() => document.querySelector("#lesson-search")?.focus(), 0);
  }
});

window.addEventListener("hashchange", () => {
  clearRecording();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
});

render();

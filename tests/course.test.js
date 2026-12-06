import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { getLesson, getScore, lessons, levels, searchLessons } from "../src/content.js";
import { getListening, listeningByLesson } from "../src/listening.js";
import { balanceQuestionPositions } from "../src/question-order.js";
import { resolvePublicPath } from "../scripts/serve.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("course coverage has eight distinct lessons at each declared level", () => {
  assert.equal(lessons.length, 24);
  assert.deepEqual(levels.map(({ id }) => lessons.filter((lesson) => lesson.level === id).length), [8, 8, 8]);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, 24);
});

test("each lesson connects its objective, vocabulary, language focus, reading, and three explained checks", () => {
  for (const lesson of lessons) {
    assert.ok(lesson.outcome && lesson.scene && lesson.focus.rule && lesson.focus.example && lesson.speak && lesson.write);
    assert.equal(lesson.words.length, 4);
    assert.ok(lesson.reading.length > 80);
    assert.equal(lesson.questions.length, 3);
    for (const question of lesson.questions) {
      assert.equal(question.options.length, 3);
      assert.ok(question.options[question.answer]);
      assert.ok(question.explain);
    }
  }
});

test("answer balancing preserves correct choice text and avoids a position bias", () => {
  const source = lessons.map((lesson) => ({ id: lesson.id, questions: lesson.questions }));
  const balanced = balanceQuestionPositions(source, 31037);
  const positions = [0, 0, 0];
  for (let lessonIndex = 0; lessonIndex < source.length; lessonIndex += 1) {
    for (let questionIndex = 0; questionIndex < source[lessonIndex].questions.length; questionIndex += 1) {
      const original = source[lessonIndex].questions[questionIndex];
      const changed = balanced[lessonIndex].questions[questionIndex];
      assert.equal(changed.options[changed.answer], original.options[original.answer]);
      positions[changed.answer] += 1;
    }
  }
  assert.deepEqual(positions, [24, 24, 24]);
  assert.deepEqual(balanceQuestionPositions(source, 31037), balanced);
});

test("listening passages are distinct from readings and have two explained comprehension questions", () => {
  assert.equal(Object.keys(listeningByLesson).length, 24);
  for (const lesson of lessons) {
    const task = getListening(lesson.id);
    assert.ok(task.script.length >= 100);
    assert.notEqual(task.script, lesson.reading);
    assert.equal(task.questions.length, 2);
    for (const question of task.questions) {
      assert.equal(question.options.length, 3);
      assert.ok(question.options[question.answer]);
      assert.ok(question.explain);
    }
  }
});

test("search and formative scoring use lesson data and level filters", () => {
  assert.equal(getLesson("a1-hello").title, "Hello, nice to meet you");
  assert.ok(searchLessons("cafe").some((lesson) => lesson.id === "a1-cafe"));
  assert.ok(searchLessons("platform", "A2").some((lesson) => lesson.id === "a2-travel"));
  assert.equal(searchLessons("platform", "A1").length, 0);
  assert.equal(getScore([0, 1, 2], [{ answer: 0 }, { answer: 2 }, { answer: 2 }]), 2);
});

test("release documentation and local source note are present", () => {
  for (const file of ["README.md", "CURRICULUM.md", "SOURCE_NOTES.md", ".github/workflows/pages.yml"]) {
    assert.ok(existsSync(resolve(root, file)), `Missing ${file}`);
  }
});

test("development server resolves local paths and rejects traversal", () => {
  assert.equal(resolvePublicPath("/"), resolve(root, "index.html"));
  assert.equal(resolvePublicPath("/src/app.js"), resolve(root, "src/app.js"));
  assert.equal(resolvePublicPath("/%2e%2e/%2e%2e/Windows/win.ini"), null);
  assert.equal(resolvePublicPath("/%E0%A4%A"), null);
});

test("importing the development server does not keep a test process alive", () => {
  const result = spawnSync(process.execPath, [
    "--input-type=module",
    "-e",
    "await import('./scripts/serve.mjs'); console.log('import exited cleanly')"
  ], { cwd: root, encoding: "utf8", timeout: 10000 });

  assert.equal(result.error, undefined, result.error?.message);
  assert.equal(result.status, 0, result.stderr || "The import subprocess did not exit successfully.");
  assert.match(result.stdout, /import exited cleanly/);
  assert.doesNotMatch(result.stdout, /Pace English available at/);
});

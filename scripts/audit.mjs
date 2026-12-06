import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { lessons, levels } from "../src/content.js";
import { listeningByLesson } from "../src/listening.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const requiredFiles = ["index.html", "styles.css", "favicon.svg", "README.md", "CURRICULUM.md", "SOURCE_NOTES.md"];
for (const file of requiredFiles) assert.ok(existsSync(resolve(root, file)), `Missing required local file: ${file}`);

assert.equal(lessons.length, 24, "The course must contain 24 lessons.");
assert.deepEqual(levels.map(({ id }) => id), ["A1", "A2", "B1"]);
assert.deepEqual(levels.map(({ id }) => lessons.filter((lesson) => lesson.level === id).length), [8, 8, 8]);
assert.equal(new Set(lessons.map(({ id }) => id)).size, lessons.length, "Lesson ids must be unique.");
assert.deepEqual(Object.keys(listeningByLesson).sort(), lessons.map(({ id }) => id).sort(), "Every lesson needs its own listening task.");

const answerPositions = [0, 0, 0];
const listeningPositions = [0, 0, 0];
for (const lesson of lessons) {
  assert.ok(lesson.title && lesson.theme && lesson.scene && lesson.outcome, `${lesson.id}: missing lesson framing`);
  assert.ok(lesson.focus?.label && lesson.focus?.rule && lesson.focus?.example, `${lesson.id}: missing language focus`);
  assert.equal(lesson.words.length, 4, `${lesson.id}: expected four vocabulary entries`);
  assert.ok(lesson.reading.length >= 80 && lesson.speak.length >= 12 && lesson.write.length >= 12, `${lesson.id}: incomplete skill task`);
  assert.equal(lesson.questions.length, 3, `${lesson.id}: expected three lesson questions`);
  for (const question of lesson.questions) {
    assertQuestion(question, `${lesson.id} quiz`);
    answerPositions[question.answer] += 1;
  }
  const listening = listeningByLesson[lesson.id];
  assert.ok(listening.script.length >= 100, `${lesson.id}: listening passage is too short`);
  assert.equal(listening.questions.length, 2, `${lesson.id}: expected two listening questions`);
  for (const question of listening.questions) {
    assertQuestion(question, `${lesson.id} listening`);
    listeningPositions[question.answer] += 1;
  }
}
assert.deepEqual(answerPositions, [24, 24, 24], "Lesson quiz answer positions should be evenly distributed.");
assert.deepEqual(listeningPositions, [16, 16, 16], "Listening answer positions should be evenly distributed.");

const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "styles.css"), "utf8");
assert.ok(html.includes("./src/app.js") && html.includes("./styles.css"), "Runtime assets must use relative paths.");
assert.ok(!/<script[^>]+src=["']https?:\/\//i.test(html), "Runtime scripts must not depend on a CDN.");
assert.ok(!/@import\s+url\s*\(\s*["']?https?:/i.test(css), "Runtime styles must not depend on a remote import.");
console.log(`Course audit passed: ${lessons.length} lessons, 48 listening questions, balanced 3-option answer keys, local runtime assets.`);

function assertQuestion(question, context) {
  assert.ok(question.prompt && question.explain, `${context}: question needs prompt and explanation`);
  assert.equal(question.options.length, 3, `${context}: each question needs three options`);
  assert.equal(new Set(question.options).size, 3, `${context}: choices must be distinct`);
  assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `${context}: answer index is invalid`);
}

import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { getLesson, getScore, lessons, levels, searchLessons } from "../src/content.js";
import { getListening, listeningByLesson } from "../src/listening.js";
import { balanceQuestionPositions } from "../src/question-order.js";
import { contentTypeForPath, resolvePublicPath } from "../scripts/serve.mjs";
import { auditCourse } from "../scripts/audit.mjs";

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

test("secondary and foundation entry pages keep their own relative runtime assets", () => {
  const secondary = readFileSync(resolve(root, "index.html"), "utf8");
  const foundation = readFileSync(resolve(root, "foundation.html"), "utf8");
  assert.match(secondary, /lang="ar"\s+dir="rtl"/);
  for (const reference of ["./src/secondary-app.js", "./secondary.css", "./foundation.html"]) assert.ok(secondary.includes(reference));
  for (const reference of ["./src/app.js", "./styles.css"]) assert.ok(foundation.includes(reference));
  assert.doesNotMatch(foundation, /src="\.\/src\/secondary-app\.js"/);
  assert.doesNotMatch(secondary + foundation, /<script[^>]+src=["']https?:\/\//i);
});

test("secondary audit connects full source coverage, practice keys, grammar and local assets", () => {
  const summary = auditCourse();
  assert.equal(summary.foundationLessons, 24);
  assert.equal(summary.units, 12);
  assert.equal(summary.lessons, 60);
  assert.equal(summary.storyChapters, 12);
  assert.equal(summary.reviews, 4);
  assert.ok(summary.sections >= 180 && summary.lessonQuestions >= 300);
  assert.ok(summary.runtimeFiles.includes("src/assets/fonts/Tajawal-Regular.ttf"));
  assert.ok(summary.runtimeFiles.includes("src/assets/fonts/Tajawal-Bold.ttf"));
});

test("development server resolves local paths and rejects traversal", () => {
  assert.equal(resolvePublicPath("/"), resolve(root, "index.html"));
  assert.equal(resolvePublicPath("/src/app.js"), resolve(root, "src/app.js"));
  assert.equal(resolvePublicPath("/%2e%2e/%2e%2e/Windows/win.ini"), null);
  assert.equal(resolvePublicPath("/%E0%A4%A"), null);
  assert.equal(contentTypeForPath("font.ttf"), "font/ttf");
  assert.equal(contentTypeForPath("FONT.TTF"), "font/ttf");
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

test("release build excludes private files, verifies hashes and preserves dist when audit fails", { timeout: 60000 }, () => {
  const fixture = mkdtempSync(resolve(tmpdir(), "pace-release-test-"));
  const run = () => spawnSync(process.execPath, ["scripts/build.mjs"], { cwd: fixture, encoding: "utf8", timeout: 30000 });
  try {
    for (const file of ["index.html", "foundation.html", "styles.css", "secondary.css", "favicon.svg", "README.md", "CURRICULUM.md", "SOURCE_NOTES.md", "package.json"]) {
      cpSync(resolve(root, file), resolve(fixture, file));
    }
    for (const directory of ["src", "scripts"]) cpSync(resolve(root, directory), resolve(fixture, directory), { recursive: true });
    for (const file of ["tmp/private-source.pdf", "tests/private.test.js", "src/tests/private.js", "src/private.test.js", "src/private-source.pdf", "src/assets/fonts/unrelated.json"]) {
      mkdirSync(dirname(resolve(fixture, file)), { recursive: true });
      writeFileSync(resolve(fixture, file), "private sentinel");
    }
    const first = run();
    assert.equal(first.error, undefined, first.error?.message);
    assert.equal(first.status, 0, first.stderr);
    const output = resolve(fixture, "dist");
    const manifestText = readFileSync(resolve(output, "release.json"), "utf8");
    const release = JSON.parse(manifestText);
    assert.equal(release.schemaVersion, 1);
    assert.equal(release.course.lessons, 60);
    assert.equal(release.course.foundationLessons, 24);
    const actual = [];
    const walk = (directory = "") => {
      for (const entry of readdirSync(resolve(output, directory), { withFileTypes: true })) {
        const path = directory ? `${directory}/${entry.name}` : entry.name;
        if (entry.isDirectory()) walk(path); else actual.push(path);
      }
    };
    walk();
    assert.deepEqual(actual.sort(), [...release.files.map((file) => file.path), "release.json"].sort());
    for (const file of release.files) {
      const data = readFileSync(resolve(output, file.path));
      assert.equal(file.bytes, data.length, file.path);
      assert.equal(file.sha256, createHash("sha256").update(data).digest("hex"), file.path);
      assert.doesNotMatch(file.path, /(?:^|\/)(?:tmp|tests)(?:\/|$)|\.pdf$/i);
      assert.doesNotMatch(file.path, /\.(?:test|spec)\.js$/i);
    }
    for (const expected of ["foundation.html", "secondary.css", ".nojekyll", "src/secondary-app.js", "src/assets/fonts/OFL.txt", "src/assets/fonts/Tajawal-Regular.ttf", "src/assets/fonts/Tajawal-Bold.ttf"]) {
      assert.ok(release.files.some((file) => file.path === expected), `Missing release file ${expected}`);
    }
    assert.ok(!existsSync(resolve(output, "src/assets/fonts/unrelated.json")));

    // Simulate a missing required font only in the isolated fixture.
    writeFileSync(resolve(output, "previous-release.marker"), "keep this release");
    rmSync(resolve(fixture, "src/assets/fonts/Tajawal-Regular.ttf"));
    const rejected = run();
    assert.notEqual(rejected.status, 0);
    assert.match(rejected.stderr, /Missing or invalid local file/);
    assert.equal(readFileSync(resolve(output, "previous-release.marker"), "utf8"), "keep this release");
    assert.equal(readFileSync(resolve(output, "release.json"), "utf8"), manifestText);
  } finally {
    assert.equal(dirname(fixture), resolve(tmpdir()), "Refusing to remove a fixture outside the system temporary directory.");
    rmSync(fixture, { recursive: true, force: true });
  }
});

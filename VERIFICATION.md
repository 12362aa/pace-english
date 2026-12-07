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

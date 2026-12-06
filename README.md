# Pace English

Pace English is a standalone, original English-learning site for practical communication at CEFR A1, A2, and B1. It has 24 lessons, eight at each level. The Council of Europe framework informs the course goals; this is not an Egyptian Ministry textbook, an official school syllabus, or a CEFR certification exam.

## Run locally

Use Node.js 22 or later. The project has no runtime packages and does not need a build-time network connection.

```powershell
npm test
npm run check
npm run build
npm start
```

Open <http://localhost:4177/>. To choose another port, run `node scripts/serve.mjs --port 4181`. The development server binds to loopback only. `npm run build` creates a Pages-ready static site in `dist/`.

## What a lesson includes

Each lesson has a practical goal, a short original reading, four useful words, a focused language point, three questions with explanations, a separate listening passage with a hidden transcript and two comprehension questions, a spoken task, and a writing task with a local draft and self-review checklist. The browser can read passages aloud. Microphone recording is optional; a recording exists only in the current page memory and is not uploaded or stored after the page closes. Written drafts and course progress stay in this browser's local storage.

The site works without a service account, server database, tracking service, CDN, or external runtime library. Color theme, search, level filters, course notebook, keyboard navigation, reduced-motion preferences, and narrow-screen layout are built in.

## Curriculum and sources

See [the course map](CURRICULUM.md) and [source and scope notes](SOURCE_NOTES.md). Lessons and practice items are newly written for Pace English. The official CEFR references describe proficiency bands and communicative skills; they do not prescribe this site's lesson sequence.

## Checks

- `npm test` runs the content, answer-key, search, privacy-boundary, and course-structure tests.
- `npm run check` audits all lesson fields, curriculum balance, answer distribution, and required local source files.
- `npm run build` produces the explicitly allowlisted static files for GitHub Pages.

GitHub Pages deployment is configured in `.github/workflows/pages.yml`.

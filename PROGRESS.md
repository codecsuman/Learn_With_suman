# PROGRESS — Learn With Suman (Personal MERN LMS)

## Start Here guides completed

Filled and published the three empty guides with a 35-chapter progress reference, study workflow and MERN priorities/next learning path. Kept the roadmap, permanent IDs and course numbering. All 67 JavaScript lessons are published; zero pending; preparation 100%. No push/deployment.

## Part 8 project guide completion

Added fictional sample JSON, implementation steps, acceptance examples, completion checklists and extension exercises to all 24 existing project lessons. Removed introductory pasted controls where safe and temporary image-reference links. Existing code examples and IDs retained. This completes the project learning guides, not the project applications. Three unrelated Start Here guides remain pending.

## JavaScript Parts 1-7 audit

Compared every supplied numbered chapter section and fenced code/output block against Parts 1-7: none missing. Chapter order 1-32 is correct; practice follows chapters, with Part 7/8 shared exercises in the final wrap-up. Cleaned residual reset labels and misleading zero-completion counters outside code. Three guides and further static-widget presentation cleanup remain outstanding. See `docs/javascript-parts-1-7-audit.md`.

## JavaScript Parts 4-8 import

Imported four supplied uploads into Chapters 14-35, including Part 8 present in the Part 7 upload. Added three source-backed part-level practice modules for Parts 4-6; filled all 24 existing project placeholders and the final wrap-up. Preserved 724 supplied fenced code/output blocks. Pasted widget sections are static lesson snapshots. Existing IDs retained. All 35 chapters now have supplied material; three guide lessons remain pending. No push/deployment. Validation: 1638 entities, zero errors. Current checks follow below; earlier checkpoints remain historical.

Durable phase log. A new session should read this file first, then compare it with the actual code.
No passwords, tokens or personal learning content belong in this file.

## Continuation checkpoint - 2027-01-01 JavaScript Parts 2 and 3 supplied answers published

- **Scope/verdict:** published the supplied Chapters 6-13 and their two project/practice lessons. **Automated verification passed**, including the full server regression run. Changes are local and uncommitted; no push or deployment.
- **Content:** filled five existing Part 2 chapter files and three existing Part 3 chapter files. Added source-backed project/practice modules at Part 2 order 6 (`11-project-and-practice`, product-management/cart lesson) and Part 3 order 4 (`14-project-and-practice`, modern-course-management lesson), both emerald. Preserved all **640 supplied fenced code/output blocks** (Part 2 **366**, Part 3 **274**), including intentional error examples. Included all **57 Part 2 exercises** and **37 Part 3 exercises**, best practices, MERN priorities and source progress snapshots. Converted pasted widget controls to readable static tables/snapshots, normalized JSX labels and logical-OR table escaping, and formatted the supplied folder listings. The expanded Chapter 11/12 body headings retain their existing scaffold metadata titles and permanent IDs.
- **Publication boundary:** Parts 1-3 are public with **17 published lessons** (roadmap + Chapters 1-13 + three part-level project/practice lessons); **47 lessons remain pending** (including three Start Here guides and all Parts 4-8 material). JavaScript inventory: **8 parts / 40 modules / 64 lessons / 38 public entities**. Preparation is **17/64 = 26.56%**; Part 1 remains **70%** because three guides are pending; Parts 2-3 are **100%**; chapter coverage is **13/35 = 37.1%**. Existing Part 1/Java/HTML/CSS source files and application runtime logic were preserved.
- **Files:** `server/content/courses/javascript/02-part-2-javascript-programming-concepts/`, `03-part-3-modern-javascript-es6/`, `server/tests/javascriptCourse.test.js`, `client/e2e/javascript-course.spec.js`, JavaScript structure/content schema/architecture/authoring/testing docs, `docs/adding-learning-answers.md`, `docs/api.md`, `docs/agents.md` and this log.
- **Checks run:**
  - `npm.cmd --prefix server run content:validate` - **1632 entities, 0 errors** (186 JSON containers + 1446 Markdown files: 1287 published learning articles, 112 Java references, 47 pending JavaScript lessons).
  - `node --test server/tests/javascriptCourse.test.js` - **4/4 passed**. Verifies publication boundaries, all existing chapter/project identities, exact tracker counts, another **109 numbered chapter sections**, all exercises, safe rendering and runnable supplied projects. The Part 2 code is executed in a bounded context to check totals, search/sorting, stock caps, independent closures and defensive copies. Part 3's actual five ESM files plus package.json are extracted to a temporary folder, executed with Node, and checked for expected output, duplicate IDs, progress validation, immutable snapshots, category/search results, removal and generator pagination.
  - `npm.cmd --prefix server test` - **287/287 tests passed, 58 suites, 0 failures** against guarded `lms_test` (363.1 s).
  - `npm.cmd --prefix client test` - **70/70 passed**.
  - `npm.cmd run lint` - passed.
  - `npm.cmd --prefix client run test:browser -- e2e/javascript-course.spec.js` - **2/2 Chromium tests passed** (40.3 s), using isolated `lms_browser_test` and a fresh successful Vite production build. Checked published Parts 1-3, hidden Chapter 14, Part 1 project -> Chapter 6, Chapter 10 -> Part 2 project -> Chapter 11, Chapter 12 -> Chapter 13 -> Part 3 project, end-of-published-course navigation, TOC links, highlighting, exact original code copying and no page overflow at 1366 px/light and 390 px/dark. Vite/Chrome ran outside the filesystem sandbox; no dependency or environment-file changes.
  - `git diff --check` - passed (existing Windows LF/CRLF notices only).
- **Browser path:** open `/courses/file%3Ajavascript`, then use the syllabus or Next topic links through Parts 1-3. Each new practice lesson follows its part's last chapter. The Part 3 project is the final public lesson; Chapter 14 returns 404 until its answer is supplied.
- **Unverified:** full Playwright suite, Firefox/WebKit, physical devices, screen readers, desktop export viewers and deployment. No manual/device QA is claimed.
- **Next action:** ingest supplied Part 4 answers (Chapters 14-18) into existing files; remaining guide answers can be supplied separately. Suggested commit message: `feat(content): publish JavaScript programming concepts and modern ES6 lessons`.


## Continuation checkpoint - 2027-01-01 JavaScript Part 1 supplied answers published

- **Scope/verdict:** JavaScript Foundations Chapters 1-5, the supplied eight-part roadmap and Part 1 practical project/practice material are published locally. **Automated verification passed**; no push or deployment.
- **Content:** filled the five existing chapter `complete-notes.md` files, preserving permanent IDs/slugs/order and all **253 supplied fenced code/output blocks**, including deliberately invalid debugging examples. Published the existing roadmap from the request. Added source-backed module `javascript-part-1-foundations-project-and-practice` (order 7, emerald) and article `shopping-cart-project-and-practice`: complete Shopping Cart Price Calculator, expected output, all **33** numbered exercises, best-practice table, 5/35 chapter coverage and next-part guidance. Pasted interactive-widget controls are formatted as static examples/tables; logical OR table escaping and JSX language labels are normalized.
- **Publication boundary:** the course, Part 1 and its seven modules are public. Seven lessons are public (roadmap + five chapters + Part 1 practice); the other three Start Here guides and Parts 2-8 remain empty/pending. JavaScript is **8 parts / 38 modules / 62 lessons**, **7 published / 55 pending**, **16 public entities**. Registry-derived preparation is **11.29%** overall and **70%** for Part 1; chapter coverage is **5/35 = 14.3%**. Guide preparation and chapter coverage are separate metrics. Java/HTML/CSS files, application runtime logic and learner study state were preserved.
- **Files:** `server/content/courses/javascript/`, `server/tests/javascriptCourse.test.js`, new `client/e2e/javascript-course.spec.js`, `docs/javascript-course-structure.md`, content schema/architecture/authoring/testing docs, `docs/adding-learning-answers.md`, `docs/api.md`, `docs/agents.md` and this checkpoint. Existing uncommitted topic/schema/navigation work was retained.
- **Checks run:**
  - `npm.cmd --prefix server run content:validate` - **1628 entities, 0 errors** (184 JSON containers + 1444 Markdown files: 1277 published learning articles, 112 Java references, 55 pending JavaScript lessons).
  - `npm.cmd --prefix server test` - **286/286 passed, 58 suites, 0 failures** against guarded `lms_test` (402.4 s), including all **3/3 JavaScript course tests**.
  - `node --test --test-name-pattern='supplied JavaScript foundations' server/tests/javascriptCourse.test.js` - **1/1 passed** after fixing the test parser to inspect nested fenced code. Verifies 57 numbered sections, safe rendering, logical OR table cells, 33 exercises and executes the supplied calculator to confirm final price **45900**.
  - `npm.cmd --prefix client test` - **70/70 passed**.
  - `npm.cmd run lint` - passed.
  - `npm.cmd --prefix client run test:browser -- e2e/javascript-course.spec.js` - **2/2 Chromium tests passed** (35.8 s), using only isolated `lms_browser_test`; fresh Vite production build in the test harness passed. Verified public/hidden boundaries, Chapter 4 -> Chapter 5 -> Part 1 project navigation, end-of-published-course navigation, syntax highlighting, original code copy and no page overflow at 1366 px/light and 390 px/dark. Vite/Chrome ran outside the filesystem sandbox; no dependencies or environment files changed.
  - `git diff --check` - passed (existing Windows LF/CRLF notices only).
- **Browser path:** open `/courses/file%3Ajavascript`, start with the roadmap and Chapters 1-5, then open **Part 1: Shopping Cart Price Calculator, Practice & Best Practices**. The next-part notes are readable but Chapter 6 remains unavailable publicly until supplied.
- **Unverified:** full Playwright suite, Firefox/WebKit, physical devices, screen readers and deployment. Chromium checks above are automated; no manual device/viewer QA is claimed.
- **Next action:** ingest the user's supplied Part 2 answers (Chapters 6-10) into existing permanent lesson files; remaining guide answers can be supplied separately. Suggested commit message: `feat(content): publish supplied JavaScript foundations and practice`.


## Continuation checkpoint — 2027-01-01 CSS course previous/next topic navigation

- **Scope:** CSS lessons had no Previous/Next topic cards in the reader because navigation only compared same-parent siblings and most CSS modules contain one lesson. `GET /api/content/:id` and `/api/content/owner/:id` now compute `previousId` / `nextId` for learning articles in whole-course syllabus order, continuing across modules and parts like the Java placement/DSA course; "Previous topic" acts as the button back to the prior lesson (ArticleReader already renders both cards, no client component change needed).
- **Server:** `server/src/services/unifiedContentService.js` adds `courseRootOf` and `courseReadingOrder` helpers: learning articles (`kind: 'article'`, `role !== 'reference'`) are ordered by walking the course tree (skill → parts → modules → groups → articles) in `sortContent` order. Unpublished file articles and source references stay out of the chain; owner previews of pending/draft articles still return null navigation. Containers and source references keep same-parent sibling navigation.
- **Tests:** added `learning article navigation follows the whole course reading order across modules` in `server/tests/unifiedContentRead.test.js` (fixture with two modules under a part; verifies cross-module `previousId`/`nextId`, pending preview null navigation and reference exclusion).
- **Docs:** updated `docs/api.md` and `docs/content-schema.md` to describe whole-course reading navigation.
- **Exact checks run:**
  - `npm.cmd --prefix server test` — **283/283 tests, 58 suites passed, 0 failed** (~309 s).
  - `npm.cmd --prefix client test` — **70/70 passed**.
  - `npm.cmd run lint` — passed.
  - `npm.cmd --prefix server run content:validate` — **1519 entities, 0 errors**.
  - Browser smoke against live dev API (5000, auto-reloaded) and Vite (5173): CSS Chapter 3 showed Previous topic → Chapter 2 and Next topic → Chapter 4; clicking Next opened Chapter 4 and clicking Previous returned to Chapter 3. Live API returned `previousId=...ways-to-add-css...`, `nextId=...colors-and-units...` for Chapter 3.
- **Unverified:** full Playwright suite was not rerun; Firefox/WebKit, physical devices and screen readers remain unverified. Changes are uncommitted; not pushed.
- **Next action:** review and commit. Suggested commit message: `feat(content): continue previous/next topic navigation across CSS modules`.

## Continuation checkpoint — 2027-01-01 content loading, cache, compression and layout-stability audit

- **Scope:** full-site audit of code-authored courses (`server/content/courses`) from server to frontend, API route parity, post-load speed, payload weight, maintainability and all-device responsiveness. Changes are **uncommitted** on top of `9e2328d`; no push or deploy was performed.
- **Server (content delivery):**
  - Added `compression` (`threshold: 1024`, brotli/gzip) in `server/src/app.js`; SSE stays uncompressed via existing `Cache-Control: no-transform`.
  - `server/src/routes/content.js`: public `/api/content`, `/api/content/:id` and search responses send `Cache-Control: public, max-age=0, must-revalidate`; owner endpoints (`/owner*`, `/report`) send `Cache-Control: no-store`. ETag/conditional GET returns `304` on matching `If-None-Match`.
  - `server/src/content/contentRegistry.js`: lazy fallback refresh TTL raised 2 s → 30 s (`CONTENT_REFRESH_TTL_MS` override); filesystem watcher still refreshes immediately.
  - `server/src/index.js`: startup registry prewarm with logging; HTTP starts immediately and early reads await the in-flight scan (cold scan ~5.5–7 s for 1519 entities; warm `/api/content` ~904 KB raw / ~72 KB brotli, ~40–60 ms).
- **Client (shared content loading):**
  - New `client/src/utilities/contentStore.js` (pure, tested) and `client/src/context/ContentContext.jsx`: prefetch `/api/content` on app mount independent of auth/route, dedupe in-flight requests, cache list + public articles (bounded 50, cleared on list refresh), revalidate on stale/focus/visibility.
  - `HomePage`, `CoursesPage`, `SearchPage`, `RevisionPage` now share the public list; public articles use the shared cache while owner reads bypass it via owner endpoints. `CoursesPage` renders prefetched public courses while auth resolves, then overlays the owner list and preserves owner error/retry behavior.
  - `client/src/App.jsx` wires the provider; `client/tests/contentStore.test.js` adds unit coverage.
- **Layout stability (CLS):** reserved the mobile account-trigger slot (signed-out Sign in shortcut) in `AppShell.jsx`/`AdminShell.jsx`/`shell.css`; `.app-main min-height: 100dvh` keeps the footer below the fold during async loading; `CourseSyllabus.jsx` expands deep-link ancestors before first paint without redundant state updates. Debug CLS dropped to ~0.0007–0.038 across routes at 390/1366 (article route was 0.168).
- **API parity and docs:** all client calls in `client/src/api/*` verified against `server/src/routes/*`; loopback-only server defaults preserved with explicit LAN/phone opt-in documented in `README.md`. Updated `docs/api.md` (cache/compression/prewarm contract) and `docs/architecture.md` (registry/cache/client content sharing).
- **Exact checks run:**
  - `npm.cmd --prefix server test` — **282/282 tests, 58 suites passed, 0 failed** (~309 s; includes new cache/304 assertions in `server/tests/contentPublishing.test.js`).
  - `npm.cmd --prefix client test` — **70/70 passed**.
  - `npm.cmd run lint` — passed.
  - `npm.cmd --prefix server run content:validate` — **1519 entities, 0 errors**.
  - `npm.cmd --prefix client run build` — passed, **1872 modules**; main JS 328.47 kB / gzip 105.41 kB, CSS 134.31 kB / gzip 23.84 kB, lazy editor 437.06 kB / gzip 138.40 kB.
  - `npm.cmd --prefix client run test:browser -- e2e/performance.spec.js` — **2/2 passed**.
  - `npm.cmd --prefix client run test:browser -- e2e/workflows.spec.js e2e/account-settings.spec.js e2e/layout-overlap.spec.js` — **25/25 passed**.
  - `npm.cmd --prefix client run test:browser -- e2e/responsive.spec.js` — **38/38 passed** (15.5 min; 320–3840 px, light/dark, drawers/focus, overflow, accessibility).
  - Runtime smoke test on fresh alternate ports (5061–5063): confirmed `Content-Encoding: br`, `Vary: Origin, Accept-Encoding`, public/owner cache headers, raw-HTTP `304`, uncompressed SSE `no-cache, no-transform`, and startup preload log.
  - `git diff --check` — passed (Windows LF→CRLF warnings only).
- **Unverified:** physical touch/pen devices, Firefox/WebKit, screen readers, deployment target; the full Playwright suite was not rerun in one clean run (targeted specs above cover performance, workflows, account settings, layout overlap and responsive/accessibility).
- **Next action:** review and commit the verified tree when ready; restart any already-running local server/Vite processes on 5000/5173 to pick up server changes. Suggested commit message: `perf(content): prewarm, compress and share course content loads with stable layouts`.

## Continuation checkpoint — 2027-01-01 CSS Phases 5–8 published; complete CSS course

- **Scope:** completed the supplied CSS Phases 5–8 material — Chapters 17–29, five practical projects and the phase-level assessment material (35 interview questions with answers, 23 practical exercises, 39-day schedule and 100% / 8-of-8 syllabus coverage). Published the remaining CSS branches without altering existing Java/HTML content or permanent lesson IDs. No content was invented beyond the supplied material; project extensions and backend/image-asset work remain explicit learner tasks.
- **Content:**
  - Authored and published 13 chapter `complete-notes` lessons (Chapters 17–29) across Phases 5–7: Phase 5 Transitions, Transforms, Animations, Advanced Visual Effects; Phase 6 Specificity & Cascade, CSS Variables, Advanced CSS Functions, Modern CSS Features, CSS Architecture & Organization; Phase 7 Accessibility, Performance & Optimization, Sass/SCSS Preprocessors, CSS Frameworks. Each includes supplied numbered material/examples/output explanations plus Key Points, Common Mistakes, Practice Tasks, answered Interview Questions, Quick Revision Checklist and a mini project.
  - Authored and published five Phase 8 practical project guides (Personal Portfolio, Login/Registration UI, E-commerce Product Page, Admin Dashboard, Food Delivery UI) with objective, skills, required features, folder structure, HTML/CSS starters, responsive/accessibility/validation checklists, deliverables and extension challenges.
  - Added final published wrap-up module `css-phase-8-projects-project-and-practice` (`Phase 5–8: Interview Questions, Exercises & Course Wrap-Up`, emerald, order 2, folder `08-phase-8-css-practical-projects/31-course-wrapup-practice/`) and article `Phase 5–8: Interview Questions, Exercises & Complete Course Wrap-Up` (`course-wrapup-and-practice`) containing all 35 answered Phase 5–8 questions, all 23 practical exercises grouped by phase with self-check tips, the supplied 39-day schedule, 100% / 8-of-8 coverage table, final checklist, next-study guidance and common mistakes.
  - Published Phases 5–8 part/module containers (`published: true`) and all remaining CSS lessons (`contentStatus: "published"`, `published: true`). Corrected the Phase 6 article permanent IDs for Chapters 23–25 to match their module IDs and aligned the Chapter 20/28 article titles with their module titles.
  - CSS inventory is now **8 parts / 34 modules / 40 published articles** (3 Start Here lessons, 29 chapter lessons, Phase 1 wrap-up, Phase 2–4 wrap-up, 5 practical projects, final Phase 5–8 wrap-up) with **0 pending**: **40/40 = 100%** tracker and 100% scope for every phase. Public CSS reads expose **83 entities** (1 skill + 8 parts + 34 modules + 40 articles). The 30-item tracker still maps to 29 chapters + practical projects; guide and wrap-up lessons stay outside it.
- **Tests:** updated `server/tests/cssCourse.test.js` for the complete 8/34/40 inventory, 83 public CSS entities, all phases public, tracker 40/40 and per-phase 100%, final wrap-up metadata, preserved chapter IDs/titles, and sanitized rendering/no executable markup for all 19 newly published lessons plus existing tables/code checks.
- **Docs:** added/updated `docs/css-course-structure.md` for the complete course; refreshed CSS counts, public visibility and current verification snapshots across `docs/adding-learning-answers.md`, `docs/agents.md`, `docs/api.md`, `docs/architecture.md`, `docs/authentication-and-security.md`, `docs/content-architecture.md`, `docs/content-authoring.md`, `docs/content-schema.md`, `docs/content-testing.md`, `docs/database.md`, `docs/feature-development.md`, `docs/html-course-structure.md` and current-status sections in related guides.
- **Exact checks run:**
  - `npm.cmd --prefix server run content:validate` — **1519 entities, 0 errors** (137 JSON containers + 1382 Markdown files: 1270 published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons).
  - `npm.cmd --prefix server test` — **282/282 tests, 58 suites passed, 0 failed** against `lms_test` (including 3/3 `cssCourse.test.js`).
  - `npm.cmd --prefix client test` — **67/67 tests passed, 0 failed**.
  - `npm.cmd run lint` — passed.
  - `npm.cmd --prefix client run build` — passed, **1870 modules transformed** (CSS 133.84 kB / gzip 23.74 kB; main JS 324.51 kB / gzip 104.21 kB; lazy editor 437.06 kB / gzip 138.41 kB).
  - Registry render inspection of all 40 published CSS articles — each has non-empty sanitized HTML grounded in the supplied notes; the 19 newly published articles are 905–2857 words (5–15 reading minutes), render tables and code fences (the final wrap-up renders its tables; projects render both `language-html` and `language-css`) with no raw `<script>`/`<style>`/`<iframe>` markup or unpublished status leakage.
  - `git diff --check` — passed (Windows LF→CRLF warnings only; no whitespace errors).
- **Unverified:** Playwright Chromium browser/visual/theme/keyboard/screen-reader QA was not re-run for the CSS/HTML content additions (last recorded full clean run remains 83/83 in 22.0 min before those changes; manual browser spot-check remains pending). Firefox/WebKit, physical devices and screen readers remain unverified. Project lessons intentionally require backend/auth/cart/chart/image assets as extension work.
- **Next action:** commit and push this verified tree to `origin/main` as explicitly requested by the user. Suggested commit message: `feat(content): publish complete CSS Phases 1–8 and standalone HTML course`.

## Continuation checkpoint — 2027-01-01 CSS Phases 2–4 published from detailed notes

- **Scope:** ingested the user's detailed Phase 2–4 CSS material — Chapters 6–16, the Complete Responsive Course Dashboard project, 19 practice exercises grouped by phase and 30 interview questions grouped across Phases 2–4. Published Phase 1, Java and HTML content/IDs were preserved; Phases 5–8 remain unpublished scaffolds with pending articles (no invented content). No commit, push or deploy was performed.
- **Content:**
  - Published 11 chapter `complete-notes` lessons (Chapters 6–16) across Phases 2–4, each covering its supplied numbered sections, tables, HTML/CSS examples and output descriptions plus Key Points, Common Mistakes, Practice Tasks, Interview Questions, Quick Revision Checklist and a chapter mini project:
    - Phase 2 (Styling & Typography): Chapter 6 Text & Typography, Chapter 7 CSS Box Model, Chapter 8 Display & Visibility, Chapter 9 Borders & Shadows.
    - Phase 3 (Layout Mastery): Chapter 10 Positioning, Chapter 11 Flexbox Layout, Chapter 12 CSS Grid, Chapter 13 Float & Clear.
    - Phase 4 (Responsive Design): Chapter 14 Media Queries, Chapter 15 Responsive Components, Chapter 16 Modern Responsive CSS.
  - Added module `css-phase-4-responsive-design-project-and-practice` (`Phase 2–4: Course Dashboard Project & Practice`, emerald, order 4, folder `04-phase-4-responsive-web-design/17-project-and-practice`) and published article `Phase 2–4: Complete Responsive Course Dashboard & Practice` (`dashboard-project-and-practice`) with: full Responsive Course Dashboard HTML/CSS; explanation of reset/typography/sticky header/Grid layout/sidebar/stats/course grids/focus/breakpoints plus responsive behavior and accessibility notes; 19 Phase 2–4 practice exercises with self-check tips; 30 answered interview questions; and the progress table showing Phases 1–4 covered, 16 of 30 learning sections (53.3%) and Phase 5 next.
  - Published Phase 2, 3 and 4 parts and all their chapter/wrap-up modules (`published: true`), and marked all 11 chapter articles `contentStatus: published` / `published: true`.
  - CSS inventory is now 8 parts / 33 modules / 39 planned articles: **21 published** (3 guide + 16 chapter lessons + Phase 1 wrap-up + Phase 2–4 wrap-up) and **18 pending** (Chapters 17–29 + 5 project lessons; empty bodies under unpublished Phases 5–8). Public CSS reads return 45 entities (skill + 4 parts + 19 modules + 21 articles); Phases 5–8 remain owner-only/hidden. Tracker: **53.85%** overall (21/39), with Phases 1–4 scopes each 100% (Phase 1 9/9; Phases 2–4 each 4/4).
- **Tests:** updated `server/tests/cssCourse.test.js` (now 3 tests) for the 33-module / 39-article inventory, published Phases 1–4 boundaries, 45 public CSS entities, hidden Phases 5–8, new wrap-up module/article metadata, updated tracker totals/scope percentages, chapter stage boundary at Chapter 16 and sanitized rendering of Phase 2–4 tables/code/key topics.
- **Docs:** updated `docs/css-course-structure.md`, `docs/agents.md`, `docs/content-testing.md`, `docs/adding-learning-answers.md`, `docs/api.md`, `docs/architecture.md`, `docs/authentication-and-security.md`, `docs/content-architecture.md`, `docs/content-authoring.md`, `docs/content-schema.md`, `docs/database.md`, `docs/feature-development.md` and `docs/html-course-structure.md` for the Phase 2–4 inventory, counts and verification state.
- **Exact checks run:**
  - `npm.cmd --prefix server run content:validate` — **1517 entities, 0 errors** (136 JSON containers + 1381 Markdown files: 1251 published learning articles = 1204 Java + 26 HTML + 21 CSS; 112 Java references; 18 pending CSS lessons).
  - `npm.cmd --prefix server test` — **282/282 tests, 58 suites passed, 0 failed** against `lms_test` (including 3/3 `cssCourse.test.js`).
  - `npm.cmd --prefix client test` — **67/67 tests passed, 0 failed**.
  - `npm.cmd run lint` — passed.
  - `npm.cmd --prefix client run build` — passed, **1870 modules transformed** (CSS 133.84 kB / gzip 23.74 kB; main JS 324.51 kB / gzip 104.21 kB; lazy editor 437.06 kB / gzip 138.41 kB).
  - `git diff --check` — passed (LF→CRLF warnings only; no whitespace errors).
  - Registry render inspection of all 21 published CSS articles — each has non-empty sanitized HTML, rendered tables and fenced code blocks; the new Phase 2–4 articles are 1604–3882 words (8–14 reading minutes) and the wrap-up renders both `language-html` and `language-css` fences with no raw `<script>`/`<style>`.
- **Unverified:** Playwright Chromium browser/visual/theme/keyboard/screen-reader QA was not run for the CSS Phase 2–4 reader or lessons (last recorded full clean run remains 83/83 before HTML/CSS changes; manual browser spot-check remains pending). Firefox/WebKit and physical devices remain unverified.
- **Next action:** when the user supplies Phase 5 (CSS Effects & Animations) detailed chapter answers, fill and publish Chapters 17–20 and any phase wrap-up following `docs/css-course-structure.md`; keep Phases 6–8 pending until supplied. Optional manual spot-check: `/courses` → CSS → Phases 2–4 and the Phase 2–4 dashboard wrap-up in light/dark modes. Suggested commit message: `feat(css): publish CSS Phases 2–4 and responsive dashboard workshop`.

## Continuation checkpoint — 2027-01-01 CSS Phase 1 published from detailed notes

- **Scope:** ingested the user's detailed Phase 1 CSS answer (Chapters 1–5 plus the Modern Profile Card mini project, 15 interview questions, 10 practice exercises and progress table). Existing Java and HTML course files/IDs remain untouched; CSS Phases 2–8 stay as pending templates for later detailed answers.
- **Content:** Phase 1 is now published and public:
  - 3 published Start Here guide lessons (`CSS Course Roadmap & 39-Day Study Plan`, `CSS Progress Tracker (30 Chapters)`, `How to Study Each CSS Chapter`).
  - Chapters 1–5 `complete-notes` lessons published with the supplied numbered sections, tables, HTML/CSS examples and output descriptions, plus Key Points, Common Mistakes, Practice Tasks, Interview Questions, Quick Revision Checklist and a chapter mini project.
  - New module `css-phase-1-fundamentals-project-and-practice` (`Phase 1: Mini Project & Practice`, emerald, order 7) with published article `Phase 1: Mini Project, Interview Questions & Practice Exercises` containing the full Modern Profile Card HTML/CSS, accessibility/extension guidance, all 15 Q&A answers, 10 exercises with self-check tips and the supplied progress table.
  - CSS inventory is now 8 parts / 32 modules / 38 planned articles: **9 published** (3 guide + 5 chapter lessons + 1 Phase 1 wrap-up) and **29 pending** (Chapters 6–29 + 5 project lessons; empty bodies). Public CSS reads return 18 entities (skill + Phase 1 part + 7 modules + 9 articles); Phases 2–8 remain owner-only and hidden. Tracker: **23.68%** overall (9/38), Phase 1 scope **100%** (9/9).
- **Topic/theme support (earlier CSS template scaffold):** `css` in `TOPIC_VALUES`; CSS topic config (`Palette` icon, indigo family), `--topic-css*` token aliases, `[data-topic='css']` learning mapping and client README topic row. No client source changed for this Phase 1 content publication.
- **Tests:** updated `server/tests/cssCourse.test.js` to assert Phase 1 publication, public/hidden boundaries, published vs pending stage counts, Phase 1 module/article IDs, tracker totals and later-phase hiding.
- **Docs:** added/updated `docs/css-course-structure.md` and refreshed content/API/database/architecture/authoring/testing/security/feature/HTML-course docs plus `docs/agents.md` for the Phase 1 state.
- **Exact checks run:**
  - `npm.cmd --prefix server run content:validate` — **1515 entities, 0 errors** (135 JSON containers + 1380 Markdown files: 1239 published learning articles = 1204 Java + 26 HTML + 9 CSS; 112 Java references; 29 pending CSS lessons).
  - `npm.cmd --prefix server test` — **281/281 tests, 58 suites passed, 0 failed** against `lms_test` (final full rerun after the earlier Mongo-interrupted attempt).
  - `npm.cmd --prefix client test` — **67/67 tests passed, 0 failed**.
  - `npm.cmd run lint` — passed.
  - `npm.cmd --prefix client run build` — passed, **1870 modules transformed** (index JS 324.51 kB / gzip 104.21 kB; CSS 133.84 kB / gzip 23.74 kB).
  - `git diff --check` — passed (LF→CRLF warnings only; no whitespace errors).
  - Registry render inspection of all 9 published CSS articles — each has non-empty sanitized HTML, fenced `language-css`/`language-html`/`language-text` code blocks and rendered tables (150–1860 words; 2–10 reading minutes).
- **Unverified:** Playwright Chromium suite was not re-run for this content-only CSS Phase 1 addition (last recorded full clean run remains 83/83 before HTML/CSS changes); manual visual/theme/keyboard/screen-reader QA of the new CSS course reader and Phase 1 articles remains pending. Physical devices and Firefox/WebKit remain unverified as before.
- **Next action:** when the user supplies Phase 2 details (Chapters 6–9 and any phase wrap-up), fill/publish them using the workflow in `docs/css-course-structure.md`; meanwhile manually spot-check `/courses` → CSS → Phase 1 in the browser. Suggested commit message: `feat(css): publish Phase 1 CSS fundamentals from detailed notes`.

## Continuation checkpoint — 2026-12-31 HTML course added

- **Scope:** added a new standalone file-backed HTML course from the user's complete supplied notes; the existing Java course files and IDs were left untouched. The course is `file:html` (“Complete HTML: Beginner to Advanced”, slug `html`, order 2, topic `html`, published).
- **Content:** `server/content/courses/html/` now has 5 phase parts, 20 modules and 26 published lessons (0 pending): 3 Start Here guide/extras lessons (course roadmap + 20-day study plan, recommended resources, post-HTML roadmap), 18 chapter modules with one `complete-notes` article each covering every supplied numbered topic plus key points/common mistakes/practice tasks/interview questions/checklist, and one practical-projects module with 5 guided project articles (portfolio, student registration form, employee management, restaurant, e-commerce). Modules cycle the 12-colour palette; all HTML chapters/projects include fenced code examples, tables and outputs converted by the existing sanitizer/highlighter.
- **Topic/theme support:** added `html` to `TOPIC_VALUES` in `server/src/content/contentSchema.js`; added HTML topic config (`FileCode2` icon, sky family) in `client/src/config/topics.js`; added `--topic-html*` aliases in `client/src/styles/tokens.css` and the `[data-topic='html']` mapping in `client/src/styles/learning/topics.css`. The frozen light snapshot remains unchanged.
- **Tests:** added `server/tests/htmlCourse.test.js` (2 tests: 5/20/26 structure, IDs/order/status/tracker, sanitized tables and `language-html/css/javascript` code blocks, key content). Scoped existing Java course-count assertions to `courses/java/` in `javaSkeleton.test.js`, `javaMaterialImport.test.js` and `javaAuthoredCompletion.test.js`, preserving the Java-only expectations.
- **Docs:** added `docs/html-course-structure.md`; updated content/API/database/architecture/authoring/testing docs, `docs/agents.md`, `docs/adding-learning-answers.md`, `docs/java-content-tracker.md` and the `client/README.md` topic table.
- **Exact checks run:**
  - `npm.cmd --prefix server run content:validate` — **1436 entities, 0 errors** (94 JSON containers + 1342 Markdown files: 1230 published learning articles, 112 Java references; 1204 Java + 26 HTML learning articles; 0 pending).
  - `npm.cmd --prefix server test` — **279/279 tests, 58 suites passed, 0 failed** against `lms_test` (5.5 min).
  - `npm.cmd --prefix client test` — **67/67 tests passed, 0 failed**.
  - `npm.cmd run lint` — passed.
  - `npm.cmd --prefix client run build` — passed, **1870 modules transformed**.
  - `git diff --check` — passed; only LF→CRLF warnings for existing touched files, no whitespace errors.
- **Unverified:** Chromium Playwright browser suite was not re-run for this content-only addition (last recorded run remains 83/83 before this change); manual visual/screen-reader QA of the new HTML course reader/theme colors remains pending. Real devices and Firefox/WebKit remain unverified as before.
- **Next action:** open `/` and `/courses` in the browser, confirm the HTML course card/theme colours and reader navigation for a few HTML articles, then continue with any next feature requested. Suggested commit message: `feat: add standalone HTML course with 5 phases and 26 lessons`.

## Continuation checkpoint — 2026-12-27 workspace colors and custom backgrounds

- **Scope:** resumed the existing uncommitted color-studio/custom-background work and verified it without changing application behavior. Corrected `docs/account-settings-and-backgrounds.md` to describe all eight palettes, ten section-color fields, and the in-dialog Section colors tab.
- **Client:** `npm.cmd --prefix client test` — **62/62 passed**, including custom-background validation/tints and workspace-color validation/contrast.
- **Server:** `npm.cmd --prefix server test` — **261/261 tests, 54 suites passed** on guarded `lms_test` (4.0 min).
- **Lint:** `npm.cmd run lint` — passed.
- **Content:** `npm.cmd --prefix server run content:validate` — **1384 entities, 0 errors**.
- **Browser:** `npm.cmd --prefix client run test:browser -- e2e/workspace-colors.spec.js e2e/custom-page-backgrounds.spec.js e2e/settings-navigation.spec.js` — **8/8 passed** in Chromium (1.6 min). Covers learner/admin workspace separation, theme separation, persistence, resets, section colors, custom gradients, and every settings section at phone/desktop widths in both themes. The fixture rebuilt the production client before testing and used only `lms_browser_test` on port 4175.
- **Environment:** the sandboxed standalone build hit the known esbuild parent-directory access restriction; the browser fixture's production build succeeded with approved execution outside the sandbox.
- **Patch check:** `git diff --check` passed (line-ending warnings only).
- **Limits:** this targeted browser run does not replace the historical full-suite result below. Physical devices, Firefox/WebKit, screen readers and deployment remain unverified.
- **Next action:** review the verified color changes; complete outstanding device/manual QA when available.
- **Suggested commit message:** `feat(appearance): add workspace section colors and custom page backgrounds`.

## Previous full verification (2026-12-26 account-settings/background pass)

- **Server**: **255 tests / 54 suites** passed on `lms_test` (full `node --test` runner; includes `accountSettings.test.js`)
- **Client**: **56 tests** passed (theme/pages, background palette, preferences, highlighting, storage, request-pool suites)
- **Content validation**: **1384 entities / 0 errors** (`npm --prefix server run content:validate`)
- **Lint**: `npm run lint` passed
- **Client production build**: passed (**1862 modules**; main JS 321.67 kB / gzip 102.08 kB, lazy editor 436.86 kB / gzip 138.28 kB, CSS 123.38 kB / gzip 22.58 kB)
- **Playwright + axe**: **83/83 passed** in one clean Chromium run (22.0 min; local Chrome, disposable `lms_browser_test`, port 4175) — 12 layout-overlap, 3 resizable syllabus/index, 38 responsive/accessibility, 3 sidebar, 7 study-checkbox, 6 topic-note, 4 workflow, 9 account-settings and 1 rendered background-contrast test. Physical devices, Firefox/WebKit, screen readers and older B19–B49 walkthroughs remain **unverified**.
- **Automated CI** (`.github/workflows/ci.yml`): runs content validation + server tests + client tests + client build.

> **Historical entries note**: older statements such as "client has no automated tests", "181 tests", "1,821 modules", the earlier 73-test Playwright baseline or pending-topic counts are superseded by the current entries at the top, the account-settings/background checkpoint below and the current code.

## Account profile, settings, preferences and page backgrounds — 2026-12-26

**Verdict: automated verification passed**; physical devices, Firefox/WebKit, screen readers and an actual deployment target remain manual/unverified QA.

### Implementation summary

- **Routes/screens:** private `/profile`, `/settings/:section?`, `/admin/profile` and `/admin/settings/:section?` share `ProfilePage.jsx` / `SettingsPage.jsx` inside `AppShell` or `AdminShell`; `RequireAccount` protects learner routes and `RequireOwner` remains authoritative for admin. Settings sections: `account`, `appearance`, `backgrounds`, `learning` (learner) or `dashboard` (owner), `security`, `accessibility`, `notifications` (honest no-delivery notice) and `privacy`. Profile supports allow-listed fields, URL/length validation, private raster avatar upload/remove with preview and unsaved-change guards, real study stats/recent activity and personal JSON download. Security requires the current password for password change/session revoke.
- **Server/account contract:** `requireAccount` + session-version check + `X-LWS-Account` binding (`409 ACCOUNT_CHANGED`) + `Cache-Control: private, no-store`; profile/preferences/password/session-revoke/avatar/stats/export routes; shared-validated preference documents with compare-and-swap `revision` (`409 PREFERENCE_CONFLICT`); private `accountpreferences` / `accountavatars` collections; additive `users`/`owners` profile/sessionVersion/avatar metadata defaults with no bulk migration. Notifications, email/push delivery, device inventory and account deletion are deliberately not enabled.
- **Theme/backgrounds:** `lms-theme` supports `light`/`dark`/`system` (live OS listener, shared pre-paint contract); 25 page identities add `profile`, `settings`, `admin-profile`, `admin-settings` using existing frozen light roles and dark families/foundation; independent background layer (`themes/background-palette.css`, `pages/background-presets.css`, `pages/background-defaults.css`, `layouts/background-effects.css`, identifiers/defaults in `shared/backgrounds.js`) owns only backdrop variables and presets/effects/legacy aliases across themes/pages; preview/apply/cancel/reset and confirmed workspace actions never clear progress/notes/profile or the other theme's choices. Account/device preference caches (`lws-preferences:v1:*`), per-tab drafts, cross-tab sync/account-switch isolation and root preference attributes for sizing/density/motion/decorations; `prefers-reduced-motion` always wins.
- **Account menus/layout:** `AccountMenu` (desktop `<details>` popover, compact/mobile modal), `PageColorPicker`, `ThemeToggle`, `ProfileAvatar`; quick picker and Settings share preference state.
- **Files/surfaces:** shared `shared/preferences.js`, `shared/backgrounds.js`; server account routes/controllers/models/middleware/tests (`accountSettings.test.js`); `client/src/pages/{ProfilePage,SettingsPage}.jsx`, `client/src/components/{AccountMenu,PageColorPicker,Modal,RequireAccount}.jsx`, `client/src/components/profile/ProfileAvatar.jsx`, `client/src/context/{PreferencesContext,ThemeContext,AuthContext,StudyContext}.jsx`, `client/src/utilities/{preferencesStorage,usePageBackground,useUnsavedChanges,themeStorage,requestPool}.js`, background/settings CSS sheets, `client/tests/{backgroundPalette,preferences}.test.js`, `client/e2e/{account-settings,background-contrast}.spec.js`; docs updated across root/docs/client guides.

### Verification record

- `npm.cmd run lint` — passed.
- `npm.cmd --prefix client test` — **56/56 passed**.
- `npm.cmd --prefix server test` — **255/255 tests, 54 suites passed** against guarded `lms_test` (includes `accountSettings.test.js`).
- `npm.cmd --prefix server run content:validate` — **1384 entities, 0 errors**.
- `npm.cmd --prefix client run build` — passed, **1862 modules**; main JS 321.67 kB / gzip 102.08 kB, lazy editor 436.86 kB / gzip 138.28 kB, CSS 123.38 kB / gzip 22.58 kB.
- `npm.cmd --prefix client run test:browser` — full clean Chromium run after the layout fix: **83/83 passed** (22.0 min; all suites, including `layout-overlap.spec.js` 12/12, `account-settings.spec.js` 9/9 and `background-contrast.spec.js` 1/1).
- Targeted after the CSS fix: `npm.cmd --prefix client run test:browser -- e2e/layout-overlap.spec.js` — **12/12 passed** (1.9 min) against rebuilt `client/dist`.
- Browser fixture: isolated disposable `lms_browser_test` on port 4175; unrelated dev processes on 5000/5173 were left untouched (port 4175 released after the run).
- Documentation validation: **1398 Markdown files** checked, **0 missing relative link targets** (fixed the stale `docs/responsive-performance-audit.md` link to `../artifacts/responsive/before/baseline.json`); `git diff --check` exited 0 (Windows LF→CRLF warnings only).

### Regression found and fixed

The first clean full run on the pre-fix build passed **77/83** and failed only the six desktop `layout-overlap.spec.js` cases (laptop, large monitor and ultrawide, both themes) with `Overlapping controls` for closed account-menu links (`My Profile`, `Page background`, `Settings`, `Switch to light theme`). Cause: `.account-menu-panel { display: grid; }` overrode the browser's closed `<details>` hiding in `client/src/styles/components/settings.css`, so closed desktop account panels leaked layout boxes into `.sidebar-content`. Fix: explicitly hide `.account-menu:not([open]) > .account-menu-panel { display: none; }`, hide summary markers, and position open panels as a bottom-anchored overlay with bounded width. Rebuilt and verified by 12/12 layout-overlap tests; the full 83-test clean rerun is recorded above.

### New browser coverage

`account-settings.spec.js` (9): login-required private routes + profile/photo persistence; System mode OS changes + preference reload; background preview/apply/reload/theme independence/page reset; synchronization failure draft retention + explicit conflict resolution; preference/account isolation + learner blocked from owner settings; profile/settings widths/themes + accessibility scans; password change + safe personal export; collapsed/mobile account menus keyboard focus; two-tab drafts + stale write rejection after account switch.
`background-contrast.spec.js` (1): all presets preserve semantic colours and readable text contrast over rendered gradients at maximum intensity.

### Remaining / manual QA

- Physical touch/pen devices, mobile keyboards/safe areas, Firefox/WebKit, screen readers and an actual deployment target remain unverified.
- Manual UI review of `/profile`, `/settings`, `/admin/profile`, `/admin/settings`, real avatar picks/crops, desktop viewers of downloaded personal export and the older B19–B49 walkthroughs remain pending.
- Do not claim notifications, email/push delivery, device inventory or account deletion exist; they are intentionally absent.
- **Next action:** manual/device QA and commit when ready.
- **Suggested commit message:** `feat(account): add profile settings, System mode and page backgrounds`

## Resizable syllabus/index panel — 2026-12-26

### Final review follow-up — 2026-12-26

- **Fix:** `client/src/components/ResizableSplit.jsx` now tracks the initiating pointer, focuses the separator on drag, and releases drag listeners/restores the previous text-selection setting on cancellation, window blur, mobile stacking or unmount. Other pointers cannot resize or terminate the active drag.
- **Regression coverage:** `client/e2e/resizable-syllabus.spec.js` verifies unrelated-pointer handling, cancellation, and client-side navigation during an active drag, including unchanged saved width after unmount.
- **Commands verified:** `npm.cmd run lint` passed; `npm.cmd --prefix client test` passed 47/47; `npm.cmd --prefix client run build` passed (1849 modules); `npm.cmd --prefix client run test:browser -- resizable-syllabus.spec.js` passed 3/3 in Chromium; `git diff --check` passed. `npm.cmd --prefix client run test:browser` passed 73/73 in Chromium (15.6 minutes), including accessibility scans and the new drag cleanup regression. Server unit tests and content validation were not rerun for this client-only follow-up; their counts above are the previously recorded results.
- **Environment:** PowerShell blocks the `npm.ps1` launcher, so commands use `npm.cmd`. Vite builds and browser checks require execution outside the filesystem sandbox because esbuild cannot read parent directories inside it. Browser fixtures use only `lms_browser_test`; no application environment settings changed.
- **Browser path:** Courses → open a course → drag the separator → reload (width retained) → use ArrowLeft/ArrowRight, Home/End and double-click → open a module → start dragging, then navigate Home (text selection restored). Below 640px the panels stack and the separator hides.
- **Remaining:** physical touch/pen hardware, Firefox/WebKit and screen readers remain unverified. Next action: commit when ready. Suggested commit message remains `fix(reader): make syllabus split visibly resizable across learner pages`.

**Verdict: passed** (lint, 47 client tests, production build, focused resize tests 3/3, full Playwright suite 73/73). Browser checks used Chromium and the isolated `lms_browser_test` database.

- **Behaviour:** one visible sticky separator resizes the left syllabus/index pane on course overview, article reader and module question index pages. Pointer dragging supports mouse/touch/pen and follows pointer direction; it remains at the top of the viewport while scrolling. ArrowLeft/ArrowRight adjusts by 24px and Home/End chooses 260/480px; double-click restores 272px. The shared saved width is `lws-split-width`, validated on read/write and retained across reloads. Below 640px, the separator hides and panels stack.
- **Reader tools:** “On this page” and the compact “Notes” panel stay in a sticky right rail when the article pane is at least 44rem wide; below that they stack after article content. The separate sticky-note section inside the article is unchanged. Overview topic lists use one column; syllabus titles wrap at word boundaries; code blocks/tables scroll locally. Light and dark theme tokens are unchanged.
- **Files:** `client/src/components/ResizableSplit.jsx`, `client/src/utilities/resizableLayout.js`, `client/src/styles/learning/reader.css`, `client/src/pages/CoursesPage.jsx`, `server/scripts/browser-test-server.js`, `client/e2e/resizable-syllabus.spec.js`; project and feature/testing guides updated.
- **Screenshots:** `client/test-results/syllabus-min.png`, `syllabus-default.png`, and `syllabus-max.png`.
- **Known limits:** Chromium pointer emulation passed; physical touch/pen devices, Firefox/WebKit and screen-reader testing were not run.
- **Next action:** commit when ready.
- **Suggested commit message:** `fix(reader): make syllabus split visibly resizable across learner pages`

## Phase Status Matrix

| # | Feature | Status |
|---|---|---|
| 1 | Backend verification, MongoDB, read API, React read UI | ✅ |
| 2 | Owner login + admin dashboard | ✅ |
| 3 | Content management + paste editor | ✅ |
| 4 | Learner experience + search | ✅ |
| 5 | PDF / Word / PowerPoint export | ✅ (UI checks unverified) |
| 6 | Five module types | ✅ (UI checks unverified) |
| 7 | Backup and restore | ✅ (UI checks unverified) |
| 8 | Progress | ✅ (UI checks unverified) |
| 9 | Favorites | ✅ (UI checks unverified) |
| 10 | My notes | ✅ (UI checks unverified) |
| 11 | Revision mode | ✅ (UI checks unverified) |
| 12 | Bulk import | ✅ (UI checks unverified) |
| 13 | Prompt library | ✅ (UI checks unverified) |
| 14 | Release checks and handoff | ✅ (automated; browser checks unverified) |
| 15–25 | Hybrid DB + file courses, Java import/Module 1, reader + file study state | 🟡 core reader/study done; mixed-source CRUD/assets/watcher/manual QA pending |

### Post-14 extensions (all ✅ implemented; automated Chromium + unit/API coverage current; manual/device QA pending)

| Area | Status | Evidence |
|---|---|---|
| Hybrid file-course registry | ✅ | Java course: 6 parts, 61 modules, 1316 Markdown files (1204 published + 112 references); 0 pending topics; unified `/api/content` reads, owner-only draft detail/report, Content Manager, syllabus/article reader and generated course-structure docs. |
| Hybrid content study | ✅ | `ContentStudyState` for permanent `file:<id>` content IDs; merged progress/favorites/revision/search with database questions; optional `contentStudyStates` in backup export/validate/restore. |
| Code syntax highlighting | ✅ | Lazy `highlight.js` pipeline with dark code palette; client `highlightCode.test.js` (4 tests). |
| Admin system status | ✅ | `/api/admin/system` + `/admin/api` status screen; `adminSystem.test.js` (2 tests). |
| Resizable syllabus/index split panel | ✅ | Shared `ResizableSplit` + validated `lws-split-width` (260–480 px, default 272 px), pointer/keyboard/reset, sticky handle, mobile stack; 3 browser tests. |
| Charcoal dark theme redesign + System mode | ✅ automated | Five-layer token system, light mode frozen by snapshot, centralized `--dc-*`/`--dk-*` primitives, 16-token dark `--pg*` blocks, distinct learner charcoal families, shared admin foundation, dark code palette, luminance hierarchy, blue-channel safeguard, computed WCAG contrast and background-palette ownership tests. **56 client tests** pass; Playwright + axe cover Chromium in both themes at 320–3840 px. |
| Owner credentials / display name | ✅ | Ignored env files and owner documents updated to the configured username and `OWNER_DISPLAY_NAME` (`Suman Jhanp`); `owner:create` stays generic and no-op when the same normalized username already exists. |
| Optional learner accounts + account profile/settings/backgrounds | ✅ automated; manual/device QA pending | Public `/login` sign-in/sign-up, owner/user tokens + `sessionVersion`, `X-LWS-Account` binding, `NoteBoard` and private study routes, owner learner review; `/profile`, `/settings/:section?`, `/admin/profile`, `/admin/settings/:section?`; private profile/avatar/preferences/security/export APIs; preference conflicts/drafts/caches; 25 page identities; independent background renderer; account/mobile menus. Covered by `accountSettings.test.js` (server **255/54**), `backgroundPalette`/`preferences` etc (**56 client tests**) and 9 account-settings + 1 background-contrast E2E tests. Notifications/email/push/device inventory/account deletion intentionally disabled. |
| Deployment + CI | ✅ | CI validates content, runs tests + build. Docker/PM2 scripts and GitHub CI in place. |
| Responsive/performance extension | ✅ | Lighthouse 100/100/100, CLS 0.000 (earlier lab run); responsive matrix (38 tests), layout-overlap (12), workflow (4), sidebar (3), study-checkbox (7), topic-note (6), resizable (3), account-settings (9) and background-contrast (1) now form the 83-test Chromium suite. |

## Recent Checkpoints (chronological)

See `docs/feature-agent.md` for the detailed agent tracking log with phase verdicts, file changes, commands and actual test results per phase.

## Backup and note-board backup — 2026-12-27

- **Scope:** added sticky/side note-board inclusion to owner backup export/restore, with owner-only restore preserving other accounts' private state. Updated `server/src/services/noteBoardService.js`, `backupService.js`, `noteBoardController.js`, and client `AdminBackupPage.jsx` UI. Updated server controllers and added `backup.phase7.test.js` regression tests covering export, validation, restore, and cascade. Added `client/tests/validation.test.js` duplicate-key client mirror. Updated `docs/api.md`, `docs/architecture.md`, `docs/authentication-and-security.md`, `docs/database.md`, `docs/feature-development.md`, `docs/project-implementation.md`, `docs/deployment.md`, `docs/integration.md`, `docs/content-schema.md`, `docs/project-logic.md`, `PROJECT_STRUCTURE.md`, `README.md` and `PROJECT_LOGIC.md` to reflect new optional `data.noteBoards`/`counts.noteBoards` fields, owner-scoped restore semantics, and UI copy changes.
- **Commands verified:**
  - `npm run lint` — passed
  - `npm --prefix server test` — **265/265 tests, 54 suites passed** on guarded `lms_test`
  - `npm --prefix client test` — **67/67 tests passed**
  - `npm --prefix client run build` — passed, **1870 modules**; production build clean
  - `npm --prefix server run content:validate` — **1384 entities, 0 errors**
  - `git diff --check` — passed (line-ending warnings only)
  - Targeted Playwright e2e suite run earlier (10/10 in 1.4m) and full suite 83/83 passed previously
- **Checks run:** server `npm test`, client `npm test`, client production build, root lint, content validation, git diff --check
- **Verdict:** automated verification passed; physical devices, Firefox/WebKit, screen readers and deployment remain manual/unverified QA.
- **Next action:** commit and push all task changes to `origin/main`; flag the NoteBoard backup help-text mismatch as a known limitation if preferred, but code changes are complete and verified.

## Commands

## Commands (root directory, PowerShell)

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"

npm --prefix server install
npm --prefix client install
npm --prefix server run dev          # API on 127.0.0.1:5000
npm --prefix client run dev          # UI on 127.0.0.1:5173
npm --prefix server test             # 255 tests / 54 suites, against lms_test
npm --prefix client test             # 56 theme/page/background/preference tests
npm --prefix client run test:browser  # 83 Playwright Chromium tests (lms_browser_test, port 4175)
npm --prefix server run content:validate   # 1384 entities, 0 errors expected
npm --prefix client run build        # production build check (1862 modules currently)
npm run lint                         # repository lint check
npm run prod:check                   # validate + server tests + client tests + build
npm --prefix server run seed:sample  # idempotent demo data (never deletes)
npm --prefix server run owner:create         # bootstrap/refresh env owner if absent
npm --prefix server run owner:create -- --force   # reset the same normalised username only, after backup
```

## Data safety protocol

Before any script that writes or removes records:

```powershell
# 1. logical backup
mongodump --uri="mongodb://127.0.0.1:27017/lms" --out="server\backups\dump-$(Get-Date -Format yyyyMMdd-HHmmss)"

# 2. verify the dump folder is non-empty
Get-ChildItem "server\backups" -Recurse | Measure-Object

# 3. rollback (only if needed)
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="lms.*" --nsTo="lms_restore.*" "server\backups\dump-YYYYMMDD-HHMMSS\lms"
```

Restore into `lms_restore` first and compare counts before switching anything.

## Repository state

- No real credentials in any tracked files or documentation; example `.env` files hold placeholders only
- `.gitignore` covers `.env`, `.env.production`, `server/backups/`, `dist/`, logs and caches
- Real `.env` / `.env.production` files are local-only and git-ignored
- No secrets or personal learning data in Git or tracked docs
- `server/backups/` is git-ignored; owner JSON backups written there are the owner's responsibility

## Next steps / outstanding manual QA

- Physical devices, Firefox/WebKit, screen readers and the older B19–B49 browser walkthroughs remain unverified
- Manual UI pass for `/profile`, `/settings`, `/admin/profile`, `/admin/settings`, real avatar picks, desktop opening of personal export, and rendered background contrast on real displays
- Browser verification of theme/System mode, mobile navigation, account switching/409 conflicts and exported files by hand
- Review and commit when ready; no commit/push/deploy performed in this pass

JavaScript import checks: content validation 1638/0 errors; targeted course test 1/1 passed; client tests 70/70 passed; lint passed. Full server suite, browser checks and production build were not rerun for this batch. Remaining browser/widget formatting QA is unverified.

# Project Requirements Document — Personal MERN LMS

> Working name: **Learn With Suman** (folder `Learn_With_Suman`)
> Owner/operator: a single person who is both admin and learner.
> Status: **all 14 phases implemented**, plus post-14 hybrid file courses/content study, code syntax
> highlighting, Content Manager/API status, registered learner accounts, resizable syllabus/index split,
> private profile/settings/preferences/backgrounds, production deployment (Vercel + Render + Atlas/Docker/PM2)
> and the charcoal dark-theme redesign with frozen light mode and System mode. The standalone HTML course
> (5 parts / 20 modules / 26 lessons) and complete CSS course (8 parts / 34 modules / 40 lessons) are now
> published. Current automated verification: **282 server tests / 58 suites**, **67 client tests**,
> **1519 content entities / 0 validation errors** (1270 published learning articles: 1204 Java + 26 HTML
> + 40 CSS; 112 Java references; 0 pending CSS lessons), lint passed and a passing client production
> build (**1870 modules**). Playwright + axe cover Chromium in both themes at 320–3840 px (**83 tests**,
> **83/83 passed** in the last clean run, 22.0 min before the HTML/CSS content additions; see
> `../PROGRESS.md`); physical devices, Firefox/WebKit, screen readers and the older B19–B49 walkthroughs
> remain unverified. See `../PROGRESS.md` and `testing-and-qa-debugging.md`.

## 1. Problem statement

I use AI chat sessions to produce study answers. Those answers disappear when the session ends, are hard to
search, and cannot be downloaded in a study-friendly format. I need a personal library that:

1. Stores answers permanently in **my own MongoDB**, independent of any AI session or token limit.
2. Organises them as **Skill → Module → Question (answer)**.
3. Lets me paste formatted answers (tables, code) from a chat into a rich editor.
4. Lets me read, search, favourite, note, track and revise them later.
5. Exports a question, module or skill to **PDF, Word and PowerPoint**.
6. Runs entirely on my Windows 10 machine with **no API keys, no paid services, no external accounts**.

## 2. Scope

### In scope
- Local Express API (`127.0.0.1:5000`) and local Vite React app (`127.0.0.1:5173`).
- One MongoDB database (local or MongoDB Atlas in production) plus the file-backed Markdown/JSON course
  registry under `server/content/courses/`.
- One owner account for all write operations; public read access for published content (local or hosted).
- The 14 phases listed in `feature-development.md`, plus the post-14 extensions: hybrid courses/content
  study, syntax highlighting, admin API status, charcoal dark theme with frozen light mode, and
  production deployment scripts/CI (Vercel + Render + Atlas, Docker Compose, nginx, PM2, GitHub Actions).

### Out of scope (deliberate)
- Multi-user registration, roles, classrooms, notifications, email.
- Paid AI integrations or AI-generated answers, third-party auth providers.
- Real-time collaboration or social/sharing features.

## 3. Actors

| Actor | Capabilities |
| --- | --- |
| Guest (anyone who can reach the app) | Read published database library and file courses, search, prompts, export, and tick study progress checkboxes saved to an anonymous browser-scoped guest session without creating an account; never sees pending/draft content, notes, favourites, revision results, admin data or another browser's progress |
| Owner (single account) | Everything a guest can do, plus admin CRUD, ordering, import, Content Manager/report, admin API status, backup/restore, private study data (progress, favourites, notes, revision) for both database and file-course content, and review/reset anonymous guest checkbox progress |
| Owner in learner mode | Same session, learner UI; no sign-out required |

## 4. Core user journeys

### J1 — Save an answer (the acceptance journey)
Admin → Java → Module 1 `Java Fundamentals` → **Add Question** → title `What is Java?` → paste a formatted
answer → **Save** → **View as learner**. The answer survives refresh, server restart and browser restart.

### J2 — Study
Home → skill card → module → question sidebar → read answer → copy a code block → mark done → next question.

### J3 — Export
Question / module / skill → **Download** → PDF, Word or PowerPoint → file opens with headings, lists, tables,
code blocks and correct order, and **without** private notes.

### J4 — Protect data
Admin → Backup → Download JSON. Restore validates the file, previews counts, requires confirmation, and
never silently overwrites existing content.

## 5. Functional requirements

| ID | Requirement | Phase |
| --- | --- | --- |
| FR-1 | Health endpoint reports API + MongoDB state | 1 |
| FR-2 | Read APIs for skills, modules, questions with parent filters and detail reads | 1 |
| FR-3 | React app consumes real API data with loading / empty / error / retry states | 1 |
| FR-4 | Owner login with hashed password, expiring JWT in HttpOnly cookie, origin checks | 2 |
| FR-5 | Protected admin dashboard with real counts | 2 |
| FR-6 | Full admin CRUD + ordering for skills, modules, questions | 3 |
| FR-7 | Rich text paste editor with preview and server-side sanitisation | 3 |
| FR-8 | Learner routes, breadcrumbs, prev/next, code copy, search | 4 |
| FR-9 | PDF / DOCX / PPTX export at three scopes | 5 |
| FR-10 | Five module types rendered differently from one content model | 6 |
| FR-11 | JSON backup and validated restore | 7 |
| FR-12 | Per-question done state with aggregate percentages | 8 |
| FR-13 | Favourites list with search | 9 |
| FR-14 | Autosaved private notes | 10 |
| FR-15 | Revision mode with persisted results | 11 |
| FR-16 | Bulk import from JSON / Markdown / pasted text | 12 |
| FR-17 | Prompt library rendering and copy | 13 |
| FR-18 | Release checks, accessibility, docs, handoff | 14 |
| FR-19 | Hybrid file-backed Java/DSA course registry, unified content reads, owner-only drafts/reports, course reader and Content Manager | post-14 |
| FR-20 | Owner study state for file articles (done/favourite/notes/revision), merged search/progress/favourites/revision, and optional backup/restore of content study states | post-14 |
| FR-21 | Syntax highlighting for fenced code blocks via lazy highlight.js with sanitised output, dark code palette and Copy preserving original text | post-14 |
| FR-22 | Owner-only admin system status endpoint/screen, five-layer theme tokens with frozen light mode and validated charcoal dark page palettes/contrast | post-14 |

## 6. Non-functional requirements

- **Durability:** a login expiry, closed browser or ended AI session must never delete content. Only an
  explicit owner delete (with confirmation) removes a record.
- **Data safety:** no drop/reset/reseed of the real database. Tests use a separate `lms_test` database.
  Backups before destructive admin operations.
- **Validation:** server-side validation is authoritative; the client mirrors it for UX only.
- **Security:** secrets only in ignored env files or the deployment host's environment store (example
  files hold placeholders only); cookies `HttpOnly`, `SameSite=Lax`, `Secure` in production HTTPS; writes
  checked for allowed origin; HTML sanitised before storage and again before render; if a credential is
  ever exposed, rotate it.
- **Accessibility:** keyboard navigable, visible focus rings, labelled controls, 4.5:1 text contrast
  (7:1 for body/lesson text, 3:1 for large text/icons/UI boundaries, verified from actual RGB tokens in
  tests), `prefers-reduced-motion` respected. Manual browser/screen-reader verification is still required.
- **Visual discipline:** light mode tokens are frozen by a snapshot test; dark mode uses centralized
  `--dc-*`/`--dk-*` primitives, 16-token per-page `--pg*` blocks, distinct learner charcoal families, a
  shared admin foundation, a dark code palette, luminance hierarchy and a blue-channel safeguard. No
  hardcoded colour literals in JS/JSX and no new `!important`; Tailwind `<alpha-value>` is preserved and
  the `lms-theme` pre-paint contract is kept.
- **Performance:** question list under 200 ms locally; debounced search; no N+1 queries on list endpoints
  (counts via aggregation); code highlighting languages are lazy-loaded; the admin TipTap editor is a
  lazy chunk.
- **Portability:** Windows 10 + PowerShell for local development, Node 20+, local MongoDB 6+; production
  supports Vercel + Render + Atlas or Docker/nginx/PM2.

## 7. Data model summary

`Owner` ← `StudyState` (ownerId + questionId, unique) → `Question` (moduleId) → `Module` (skillId) →
`Skill`, plus `ContentStudyState` (ownerId + permanent file contentId, unique) for file-course articles.
A question's skill is derived through its module. Ordering is `order` then `_id`. File courses use the
registry hierarchy course → part → module → article/reference with globally unique `file:<id>` IDs.
See `database.md` and `content-schema.md`.

## 8. Acceptance criteria for Phase 1

1. `GET /api/health` returns `200` with `db.state === "connected"`.
2. `GET /api/skills` returns skills ordered by `order`, `_id`.
3. `GET /api/modules?skillId=<id>` returns only that skill's modules.
4. `GET /api/questions?moduleId=<id>` returns only that module's questions.
5. Detail reads by ID return `404` with a clear error for unknown IDs.
6. React app shows real data, an empty state when the collection is empty, and a Retry button that
   recovers after the API becomes reachable again.
7. No write endpoint is exposed without authentication.

## 8b. Acceptance criteria for Phase 3 (implemented)

1. The owner can create, edit, reorder and delete skills, modules and questions from the admin UI; every
   write requires the owner cookie and returns `401` without it.
2. Duplicate skill names and duplicate module titles inside one skill return `409 DUPLICATE`; the same module
   title in another skill is allowed.
3. Deleting a skill with modules or a module with questions returns `409 HAS_CHILDREN` and deletes nothing;
   deleting a question also removes its `studystates` rows.
4. A pasted answer is sanitised on the server: scripts, event handlers, iframes, `javascript:` URLs and
   unknown attributes/tags do not reach MongoDB; code whitespace and tables survive.
5. A blank or script-only answer is rejected with `400 VALIDATION_ERROR`; an answer over 300 000 characters
   is rejected before storage.
6. Preview in the editor matches the learner rendering, including Copy buttons on code blocks.
7. Unsaved edits prompt on reload/close and on Cancel; the delete dialog for a question stays disabled until
   the exact title is typed.
8. A refresh keeps the selected skill/module filters and the reordered lists.

## 8c. Acceptance criteria for Phase 4 (implemented)

1. `/search` is reachable from the sidebar, the mobile header and the Home page.
2. Typing a word that appears only inside the answer (for example `metaspace`) finds the question; the
   snippet is plain text, so no HTML tags or scripts are rendered.
3. HTML tag/attribute names (`strong`, `h2`, `code`) never match; every whitespace-separated query term is
   required; regex characters such as `c++` are handled literally.
4. Results show skill and module names, a highlighted snippet, tags and the updated date, and open the
   question route.
5. The skill filter narrows results and survives a refresh through the URL; with more than 50 matches the
   page reports the real total.
6. Empty, loading, error+Retry and no-match states are present; search requires no owner session.

## 8d. Acceptance criteria for post-14 extensions (implemented, browser QA pending)

1. `npm --prefix server run content:validate` reports 1519 entities and 0 errors; the Java course has
   6 parts, 61 modules, 1316 Markdown files (1204 published learning articles, 112 source references) and
   0 pending topics; HTML adds 5 parts / 20 modules / 26 lessons and CSS adds 8 parts / 34 modules / 40
   published lessons (all public, 0 pending).
2. Public content reads expose published content only; unpublished detail/report endpoints require the
   owner session and never leak pending/draft bodies.
3. Owner content study state is isolated per owner and field; merging with database question study
   state/search/progress excludes references and pending/draft articles; backup export/validate/restore
   accepts optional `contentStudyStates` while older backups remain valid.
4. Fenced code blocks highlight expected languages through the lazy highlighter, escape HTML, fall back
   safely for unknown/plaintext languages and keep Copy output unchanged; dark code tokens stay
   independent of page identity and light code styling is unchanged.
5. Client theme tests pass: frozen light snapshot, no hardcoded JS/JSX colour literals, no new
   `!important`, exact dark primitives, 16-token dark page blocks, distinct learner palettes, shared admin
   foundation, luminance hierarchy, blue-channel safeguard, WCAG contrast and `lms-theme` persistence.
6. The automated server/client suites, content validation and production build pass. Real-browser visual
   QA remains an explicit manual acceptance item until performed.

## 9. Definition of done (per phase)

- Code compiles and runs; automated checks executed and reported honestly.
- Manual browser path documented with expected results.
- `PROGRESS.md` updated with files, commands, results, remaining issues, next action and a suggested
  commit message.
- No secrets or personal learning content added to Git.

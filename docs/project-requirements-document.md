# Project Requirements Document — Personal MERN LMS

> Working name: **Learn With Suman** (folder `Learn_With_Suman`)
> Owner/operator: a single person who is both admin and learner.
> Status: Phases 1–2 implemented (read-only API, React read UI, owner sign-in, protected admin dashboard).
> See `../PROGRESS.md`.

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
- One MongoDB database as the single source of truth.
- One owner account for all write operations; public read access on the local machine.
- 14 phases listed in `feature-development.md`.

### Out of scope (deliberate)
- Multi-user registration, roles, classrooms, notifications, email.
- Cloud hosting, CI/CD, containerisation, paid AI integrations.
- Real-time collaboration.

## 3. Actors

| Actor | Capabilities |
| --- | --- |
| Guest (anyone who can reach `localhost`) | Read skills, modules, questions, search, export, read-only learner UI |
| Owner (single account) | Everything a guest can do, plus admin CRUD, ordering, import, backup/restore, private study data (progress, favourites, notes, revision) |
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

## 6. Non-functional requirements

- **Durability:** a login expiry, closed browser or ended AI session must never delete content. Only an
  explicit owner delete (with confirmation) removes a record.
- **Data safety:** no drop/reset/reseed of the real database. Tests use a separate `lms_test` database.
  Backups before destructive admin operations.
- **Validation:** server-side validation is authoritative; the client mirrors it for UX only.
- **Security:** secrets only in `server/.env`; cookies `HttpOnly`, `SameSite=Lax`; writes checked for
  allowed origin; HTML sanitised before storage and again before render.
- **Accessibility:** keyboard navigable, visible focus rings, labelled controls, 4.5:1 text contrast,
  `prefers-reduced-motion` respected.
- **Performance:** question list under 200 ms locally; debounced search; no N+1 queries on list endpoints
  (counts via aggregation).
- **Portability:** Windows 10 + PowerShell, Node 20+, local MongoDB 6+.

## 7. Data model summary

`Skill` → `Module` (skillId) → `Question` (moduleId) → `StudyState` (ownerId + questionId, unique).
A question's skill is derived through its module. Ordering is `order` then `_id`. See `database.md`.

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

## 9. Definition of done (per phase)

- Code compiles and runs; automated checks executed and reported honestly.
- Manual browser path documented with expected results.
- `PROGRESS.md` updated with files, commands, results, remaining issues, next action and a suggested
  commit message.
- No secrets or personal learning content added to Git.

# Learn With Suman — Personal MERN LMS

A local-first learning management system for saved study answers. One owner, one MongoDB database, no AI
API keys and no paid services. Paste a formatted answer from a chat, organise it by skill and module, read
it later, and download it as a document.

**Current status: Phases 0–14 complete** (all 14 feature phases implemented; 143 automated API tests and
the production build pass). The app covers reading, search, owner sign-in, content editing, PDF/Word/
PowerPoint export, five module types, JSON backup/restore, progress, favourites, private notes, revision
mode, bulk import, the prompt library and release checks. Browser UI checks B19–B49 still need a manual
pass because no desktop browser was connected during development. See [`PROGRESS.md`](./PROGRESS.md).

---

## 1. What works today

| Area | State |
| --- | --- |
| Express API on `127.0.0.1:5000` with MongoDB | ✅ |
| Read endpoints for skills, modules, questions (+ detail reads) | ✅ |
| React app: Home, Skill, Module, Question, 404 | ✅ |
| Loading, empty, error and Retry states | ✅ |
| Light / dark theme with remembered choice | ✅ |
| Mobile drawer, breadcrumbs, keyboard focus, skip link | ✅ |
| Code blocks with Copy, tables, sanitised HTML rendering | ✅ |
| Owner login (bcrypt + 12 h HttpOnly cookie session) | ✅ |
| Protected `/admin` dashboard with real MongoDB counts | ✅ |
| Login rate limiting, origin checks, session expiry handling | ✅ |
| Owner-only create/edit/delete + reorder for skills, modules, questions | ✅ |
| TipTap answer editor: toolbar, Paste Markdown, Preview, unsaved guard | ✅ |
| Server-side answer sanitisation with a strict allow-list | ✅ |
| Delete guards (`HAS_CHILDREN`) and title-typed question deletion | ✅ |
| Global search over titles, tags and answer text | ✅ |
| Export to PDF / Word (.docx) / PowerPoint (.pptx) from question, module and skill pages | ✅ |
| Five module types: Q&A, Notes, Cheat sheet, Roadmap, Prompt library (distinct readers) | ✅ |
| Owner-only JSON backup: download, dry-run validate, `REPLACE`-confirmed restore with safety snapshot | ✅ |
| Progress tracking (done toggle, real counts and bars on Home/skill/module, sidebar markers) | ✅ |
| Favourites (star toggles, `/favorites` with search) | ✅ |
| Private notes per question (800 ms debounced autosave, retry, clear, unload guard) | ✅ |
| Revision mode (`/revision`: flip, Got it / Review again, prev/next, shuffle, summary, repeat missed) | ✅ |
| Bulk import (JSON / Markdown / plain text) with preview, duplicate skipping and report | ✅ |
| Prompt library (`/prompts`): cross-module cards, title search, tag filter chips, expand, exact Copy prompt | ✅ |
| Automated API tests (143) on a separate `lms_test` database | ✅ |
| Release checks: syntax check, full suite, production build, clean-DB workflow, backup round trip, live read-only check | ✅ |

## 2. Prerequisites

- Windows 10 with PowerShell
- Node.js 20+ (tested on 24.18.0) and npm 10+ (tested on 12.2.0)
- MongoDB Community Server 6+ running locally on port 27017
- `mongosh` for inspection
- For PDF export: a locally installed Chrome or Edge (auto-detected at the standard Windows paths; override
  with `CHROME_PATH`). Without one, PDFs fall back to a simpler built-in PDFKit renderer.
- Optional: `mongodump`/`mongorestore` for binary dumps (not required — the app has JSON backup/restore)

Check:

```powershell
node -v; npm -v
Get-Service MongoDB
Test-NetConnection 127.0.0.1 -Port 27017 -InformationLevel Quiet
```

## 3. Quick start

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"

npm --prefix server install
npm --prefix client install

Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Generate a session secret and create the owner account (one time):

```powershell
# paste the output into JWT_SECRET= in server/.env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

# set OWNER_USERNAME / OWNER_PASSWORD in server/.env, then:
npm --prefix server run owner:create
```

Terminal A — API:

```powershell
npm --prefix server run dev
```

Terminal B — UI:

```powershell
npm --prefix client run dev
```

Open <http://127.0.0.1:5173>.

Optional demo content (idempotent, never deletes):

```powershell
npm --prefix server run seed:sample
```

Then: Home → **Java** → **Java Fundamentals** → **What is Java?**

## 4. Environment variables

`server/.env` (git-ignored; placeholders in `server/.env.example`)

| Name | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | environment |
| `HOST` | `127.0.0.1` | loopback binding |
| `PORT` | `5000` | API port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/lms` | the real database |
| `MONGODB_URI_TEST` | `mongodb://127.0.0.1:27017/lms_test` | tests only |
| `ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | CORS allow-list |
| `JWT_SECRET` | empty | session signing — must be 32+ chars, `owner:create` and sign-in need it |
| `SESSION_TTL_HOURS` | `12` | session lifetime |
| `OWNER_USERNAME` / `OWNER_PASSWORD` | empty | used only by `npm --prefix server run owner:create` |
| `BACKUP_DIR` | `backups` (relative to `server/`) | where pre-restore safety snapshots are written; git-ignored |
| `CHROME_PATH` | auto-detected | optional path to Chrome/Edge for PDF export |

`client/.env`

| Name | Default | Purpose |
| --- | --- | --- |
| `VITE_API_URL` | `http://127.0.0.1:5000/api` | API base URL (the only client variable) |

Never put secrets in `VITE_*` variables — they are bundled into the browser.

## 5. Project structure

```
Learn_With_Suman/
├─ docs/                     # requirements, design, architecture, API, QA, agent rules
├─ server/
│  ├─ src/
│  │  ├─ config/             # env + MongoDB connection
│  │  ├─ controllers/        # content, auth, admin, search, prompts, export, backup, study, import
│  │  ├─ middleware/         # asyncHandler, errors, requestId, requireOwner, origin + rate limit
│  │  ├─ models/             # Owner, Skill, Module, Question, StudyState
│  │  ├─ routes/             # health, skills, modules, questions, search, prompts, exports, backup, study, import, auth, admin
│  │  ├─ services/           # auth, sanitisation, search, prompt text/plain-text copy, export/*, backup, import
│  │  ├─ utils/              # serializers, counts, normalisation, errors, logger
│  │  ├─ app.js              # express app
│  │  └─ index.js            # boot: db + listen(loopback)
│  ├─ scripts/               # seed-sample.js, create-owner.js
│  └─ tests/                 # node:test + supertest against lms_test
├─ client/
│  └─ src/
│     ├─ api/                # axios client + endpoint functions
│     ├─ components/         # UI building blocks (readers, editor, note editor, export menu, study controls…)
│     ├─ context/            # theme, shared skill list, owner session, study state
│     ├─ layouts/            # AppShell (learner) + AdminShell
│     ├─ pages/              # Home, Skill, Module, Question, Search, Prompts, Favorites, Revision, NotFound, admin/*
│     ├─ routes/             # route table (editor route is lazy-loaded)
│     ├─ styles/             # Tailwind entry + answer/editor typography
│     └─ utilities/          # useApiResource, formatting, code-block enhancement, module types
├─ docs/                     # full documentation set (start at docs/readme.md)
├─ PROGRESS.md               # durable phase log
└─ package.json              # convenience scripts
```

## 6. API (Phases 1–13)

Base URL `http://127.0.0.1:5000/api`

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/health` | `503` when MongoDB is disconnected |
| GET | `/api/skills` | ordered, with real module/question counts |
| GET | `/api/skills/:id` | skill + its modules |
| GET | `/api/modules?skillId=` | optional filter |
| GET | `/api/modules/:id` | module + skill + question list (no answers) |
| GET | `/api/questions?moduleId=` | optional filter, no answers |
| GET | `/api/questions/:id` | answer + module + skill + prev/next |
| GET | `/api/search?q=&skillId=&moduleId=` | public substring search; plain-text snippets, no answer HTML |
| GET | `/api/prompts?q=&tag=` | public; all items in `prompt` modules with module/skill context, tag counts and exact `plainText` for Copy; `q` searches titles, `tag` filters one tag |
| GET | `/api/modules/:id/content` | public; ordered module content with sanitised answers plus `plainText` for prompt cards (non-Q&A readers) |
| GET | `/api/exports/:scope/:id?format=pdf\|docx\|pptx` | public download; `scope` is `question\|module\|skill`; never includes notes/study state |
| GET | `/api/backup/export` | owner only; versioned JSON backup (content + study state, no secrets) |
| POST | `/api/backup/validate` | owner only; dry-run validation + destination counts |
| POST | `/api/backup/restore` | owner only; requires `confirm: "REPLACE"`, writes a safety snapshot first |
| GET | `/api/study/progress` | owner only; real overall/skill/module counts + done/favourite ids |
| GET | `/api/study/favorites?q=` | owner only; favourites with context and plain-text snippets |
| GET | `/api/study/revision?scope=review\|all&skillId=&moduleId=` | owner only; revision deck (default only `review` cards) |
| GET | `/api/study/:questionId` | owner only; the owner's state or an honest default |
| PUT | `/api/study/:questionId/progress` | owner only; `{ done }` — touches only `done` |
| PUT | `/api/study/:questionId/favorite` | owner only; `{ favorite }` — touches only `favorite` |
| PUT | `/api/study/:questionId/note` | owner only; `{ note }` ≤ 20 000 chars — touches only `note` |
| PUT | `/api/study/:questionId/revision` | owner only; `{ revisionResult: ""\|"got-it"\|"review" }` |
| POST | `/api/import/preview` | owner only; dry-run JSON/Markdown/text import preview |
| POST | `/api/import/commit` | owner only; `confirm: true`; skips duplicates, returns report |
| POST | `/api/auth/login` | sets the HttpOnly `lms_session` cookie |
| GET | `/api/auth/me` | current owner, `401` without a session |
| POST | `/api/auth/logout` | clears the cookie, `204` |
| GET | `/api/admin/stats` | owner only: real counts + 5 recent items |
| POST | `/api/skills`, `/api/modules`, `/api/questions` | owner only, creates a record |
| PATCH | `/api/skills/:id`, `/api/modules/:id`, `/api/questions/:id` | owner only, partial update |
| DELETE | `/api/skills/:id`, `/api/modules/:id`, `/api/questions/:id` | owner only; children block skill/module deletes |
| PATCH | `/api/skills/reorder`, `/api/modules/reorder`, `/api/questions/reorder` | owner only, full-list reorder |

Success: `{ "data": ... }` (exports return the file bytes with download headers). Error:
`{ "error": { "code", "message", "requestId" } }`. Every content write, backup route and study route
requires the `lms_session` cookie and returns `401` without it. Answers are sanitised on the server before
they are stored; a blank answer is rejected. Full shapes are in [`docs/api.md`](./docs/api.md).

## 6b. Owner sign-in

- Open <http://127.0.0.1:5173/admin/login>.
- One account only. Reset the password by editing `OWNER_PASSWORD` in `server/.env` and running
  `npm --prefix server run owner:create -- --force`.
- The session lasts `SESSION_TTL_HOURS` (12 by default). After it expires, admin calls return `401` and the
  UI sends you to the sign-in page. **No content is deleted when a session expires**; unsaved editor text is
  lost, so save regularly.
- Sign-in is rate limited to 10 attempts per 15 minutes per IP (in-memory; restarting the API clears it).
- After signing in, the admin menu has **Dashboard, Skills, Modules, Questions, Import, Backup**. The
  content path is Skills → Modules → Questions → editor. Study features (done, stars, notes, revision)
  and protected pages unlock in the learner UI once signed in; public reading stays open.

## 7. Verify it works

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
Invoke-RestMethod http://127.0.0.1:5000/api/skills | ConvertTo-Json -Depth 5
```

Browser path:

1. Home shows skill cards with real counts.
2. Click a skill → modules in order.
3. Click a module → question list + formatted answer (table, code with Copy).
4. Refresh on a question URL → same lesson.
5. Stop the API, click Retry → error state, then content returns after restart.
6. Toggle the theme → survives a reload.
7. Resize to 360 px → drawer navigation, no page-level horizontal scroll.
8. Open `/admin` → redirected to `/admin/login` → sign in → dashboard shows the same counts the API returns.
9. Refresh `/admin` → still signed in (cookie). Click **Log out** → `/admin/login` again.
10. Visit `/admin` with the API stopped → the dashboard shows an error with Retry, not fake numbers.
11. Admin → **Skills** → create a test skill; confirm it appears on the learner Home page, then edit and
    delete it (delete is refused while it has modules, with the reason shown).
12. Admin → **Modules** → pick the skill → create a module; change its type; try deleting it while it has a
    question.
13. Admin → **Questions** → **New question** → paste HTML from a chat, or use **Paste Markdown** → check
    **Preview** → **Save** → **View as learner**; the lesson renders with the Copy buttons.
14. Edit the question, type in the title, reload the tab → the browser warns about unsaved changes. Delete
    the question → the confirm button stays disabled until the exact title is typed.
15. Open **Search** in the sidebar (or the magnifier in the mobile header), type `bytecode` or a tag name →
    a result appears with skill/module context and a highlighted snippet. Open it, then use the skill filter
    and refresh → the same search is reproduced.
16. Sign in, open a question/module/skill and use **Export** → download PDF, Word and PowerPoint files; in
    the PPTX check the cover, question slides and any `(continued n/m)` slides. Notes never appear.
17. Create modules of each type (`notes`, `cheatsheet`, `roadmap`, `prompt`) and open them → each has its
    own reader; a prompt card's **Copy** button copies its full plain text.
18. Signed in: mark a lesson done → progress bars on Home/skill/module and the sidebar marker update.
19. Star a question → it appears on **Favourites** (`/favorites`) with context and search; unstar → it
    disappears.
20. Write a note on a question → the chip goes saving → saved after ~800 ms; Retry and Clear work; the note
    stays private.
21. Open **Revision** (`/revision`) → start a session, Show answer, Got it / Review again, Previous / Next,
    summary, Repeat missed; missed count updates on return.
22. Admin → **Import**: paste a JSON/Markdown/text batch → **Preview** (duplicates/errors shown, nothing
    written) → **Import** → report shows created/skipped/failed; importing the same batch again skips all.
23. Admin → **Backup**: Download the JSON backup, validate a file (counts/errors, no write), then restore
    only after typing `REPLACE`; confirm the safety snapshot path in the report.
24. Open **Prompts** (`/prompts`) → cards from every prompt module appear with tags, module/skill context
    and a preview; type part of a title → results narrow; choose a tag chip → only that tag remains; clear
    filters → every prompt returns. Expand a card, then **Copy prompt** → paste it somewhere and confirm
    `{{placeholders}}`, line breaks and code-block indentation are copied exactly, with no viewer labels.

## 7b. Bulk import examples

All import formats are previewed first (nothing is written) and committed only with `confirm: true`.
The destination skill and module must already exist. Existing and in-file duplicate titles are skipped.
Limits: 500 rows and 500,000 characters per request.

**JSON** (`format: "json"`) — top-level array or `{ "questions": [...] }`; `answer` may contain Markdown
(it is rendered to HTML and sanitised):

```json
[
  {
    "title": "What is a closure?",
    "answer": "A closure is a **function** that keeps access to its outer scope.",
    "tags": ["javascript", "functions"]
  },
  {
    "title": "Explain `this` in JavaScript",
    "answer": "`this` depends on how the function is called.\n\n```js\nconst o = { m() { return this; } };\n```",
    "tags": ["javascript"]
  }
]
```

**Markdown** (`format: "markdown"`) — each `##` heading **outside fenced code** starts a new item; deeper
headings stay in the answer. Code fences may contain `##` without splitting:

````markdown
## What is a HashMap?

Stores key/value pairs. Average lookup is O(1).

```java
// ## this is a comment, not a heading
Map<String, Integer> map = new HashMap<>();
```

## What is a JVM?

The JVM runs Java bytecode.
````

**Plain text** (`format: "text"`) — separate items with a line containing only `---`; the first line is the
title and the remaining line breaks are kept:

```text
What is Java?
Java is a compiled, object-oriented language.

---

What is the JVM?
The JVM executes Java bytecode on any platform.
```

Import from **Admin → Import**, or via the API:

```powershell
$body = @{
  skillId  = "<skillId>"
  moduleId = "<moduleId>"
  format   = "markdown"
  content  = (Get-Content -Raw .\batch.md)
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/api/import/preview `
  -ContentType 'application/json' -WebSession $session -Body $body | ConvertTo-Json -Depth 8
```

## 7c. Export dependencies and backup recovery

- **PDF** uses `puppeteer-core` with a locally installed Chrome or Edge (auto-detected at the standard
  Windows paths; override with `CHROME_PATH` in `server/.env`). If no browser is found, PDFKit fallback
  renders a simpler but valid PDF. No cloud service is used.
- **Word (`.docx`)** and **PowerPoint (`.pptx`)** are generated locally with the `docx` and `pptxgenjs` npm
  packages. PPTX has a 16:9 cover, one item per slide, and labelled `(continued n/m)` slides for long
  answers.
- Exports at question/module/skill scope never read `studystates` or `owners`, so private notes and
  study history never appear.
- **Backup**: `GET /api/backup/export` (or Admin → Backup) downloads a complete versioned JSON file with
  skills, modules, questions and the owner's study state; no password hash or token is included.
- **Recovery**: validate the JSON file first (`valid`, errors and destination counts are reported without
  writing), then restore with the exact confirmation `REPLACE`. Before replacing anything the API writes a
  safety snapshot to `BACKUP_DIR` (default `server/backups/pre-restore-<timestamp>.json`, git-ignored). If
  a restore fails halfway, the previous snapshot is re-inserted best-effort. To roll back a completed
  restore, validate and restore that pre-restore file the same way.
- Keep a copy of the JSON backup off the machine. `mongodump`/`mongorestore` are optional and not
  installed here; the in-app JSON backup/restore is the supported backup path.

## 8. Tests

```powershell
npm --prefix server test        # node:test, uses lms_test only
npm --prefix client run build   # production build check
```

**143 tests** (18 Phase 1 reads + 14 Phase 2 auth + 21 Phase 3 writes/sanitisation + 18 Phase 4 search +
9 Phase 5 export + 5 Phase 6 module types + 10 Phase 7 backup + 7 Phase 8 progress + 7 Phase 9 favourites +
5 Phase 10 notes + 8 Phase 11 revision + 8 Phase 12 import + 9 Phase 13 prompt library + 4 Phase 14
release workflows), all passing against `lms_test`. The Phase 14 suite drives the J1 acceptance journey
and the main study, export, import, backup/restore and guard workflows end-to-end through the HTTP API on a
clean test database. The test helper refuses to run if the database name does not end with `_test`, and sets
a test-only `JWT_SECRET` so your local `.env` is never required. Browser UI checks B19–B49 are listed in
[`docs/testing-and-qa-debugging.md`](./docs/testing-and-qa-debugging.md) and are still unverified because no
desktop browser was connected during development.

## 9. Data safety

- The real database is `lms`. Tests use `lms_test`. Nothing in the test suite touches `lms`.
- `seed:sample` only inserts missing records and never deletes or overwrites.
- **In-app backup (implemented, Phase 7):** sign in → **Admin → Backup**. **Download backup** saves a
  versioned JSON file with all skills, modules, questions and the owner's study state (no password hash,
  token or `.env` value). Restoring validates the whole file, requires typing `REPLACE`, and writes a
  safety snapshot to `server/backups/pre-restore-<timestamp>.json` (git-ignored, `BACKUP_DIR` override)
  before replacing anything. Keep a copy of the JSON file off the machine.
- Optional binary backup (needs MongoDB Database Tools; `mongodump`/`mongorestore` are not installed on this
  machine):

```powershell
mongodump --uri="mongodb://127.0.0.1:27017/lms" --out="server\backups\dump-$(Get-Date -Format yyyyMMdd-HHmmss)"
```

- Restore rehearsal into a separate database:

```powershell
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="lms.*" --nsTo="lms_restore.*" "server\backups\dump-YYYYMMDD-HHMMSS\lms"
```

## 10. Roadmap

| Phase | Feature |
| --- | --- |
| 1 ✅ | Setup, MongoDB, read API, React read UI |
| 2 ✅ | Owner login + admin dashboard |
| 3 ✅ | Content management + paste editor |
| 4 ✅ | Learner experience + search |
| 5 ✅ | PDF / Word / PowerPoint export |
| 6 ✅ | Five module types |
| 7 ✅ | Backup and restore |
| 8 ✅ | Progress |
| 9 ✅ | Favorites |
| 10 ✅ | My notes |
| 11 ✅ | Revision mode |
| 12 ✅ | Bulk import |
| 13 ✅ | Prompt library (browsing, title search, tag filter, exact Copy) |
| 14 ✅ | Release checks and handoff |

All 14 feature phases are implemented and covered by automated tests; the manual browser checks B19–B49
are still pending because no desktop browser was connected.

Details: [`docs/feature-development.md`](./docs/feature-development.md).

## 11. Troubleshooting

| Symptom | Fix |
| --- | --- |
| `ECONNREFUSED 127.0.0.1:27017` / `/api/health` shows `db.state: "disconnected"` (503 `DB_UNAVAILABLE`) | MongoDB is not running or `MONGODB_URI` is wrong. `Get-Service MongoDB` → `Start-Service MongoDB` (or run `mongod --dbpath …`), check `Test-NetConnection 127.0.0.1 -Port 27017`, then restart the API. Never point tests at `lms`. |
| `EADDRINUSE :5000` | Another API instance is listening. `Get-NetTCPConnection -LocalPort 5000 -State Listen` → `Stop-Process -Id <OwningProcess>` (or set `PORT` in `server/.env` and update `VITE_API_URL`). |
| `EADDRINUSE :5173` | Vite already running, or start another port: `npm --prefix client run dev -- --port 5174` and add that origin to `ALLOWED_ORIGINS`. |
| `503 AUTH_NOT_CONFIGURED` on login | `JWT_SECRET` in `server/.env` is missing or shorter than 32 characters; generate one and restart the API. |
| "Could not reach the API" in the UI | Start the API (`npm --prefix server run dev`); check `client/.env` has `VITE_API_URL=http://127.0.0.1:5000/api`; click Retry. |
| CORS error / `403 FORBIDDEN_ORIGIN` | Add the exact browser origin to `ALLOWED_ORIGINS` in `server/.env` and restart the API. |
| Tests fail immediately with a database-name guard | Tests only run against a database ending in `_test` (`MONGODB_URI_TEST`); fix the URI — do not bypass the helper. |
| esbuild binary missing after `npm install` | `npm --prefix client install-scripts approve esbuild`, then reinstall client dependencies. |
| Theme flashes on load | Hard refresh (Ctrl+F5) after changing the theme script. |

## 12. Documentation

Start at [`docs/readme.md`](./docs/readme.md): requirements, design, architecture, database, API,
authentication/security, integration, setup, implementation plan, testing/QA, MCP tooling and agent rules.

# Learn With Suman — Personal MERN LMS

> **Java course content complete:** 6 parts, 61 modules, **1204 published learning
> topics**, and **112 source references** (111 published + 1 owner-only draft),
> across **1316 Markdown articles** and **1384 validated registry entities** total.
> Open `/courses/file%3Ajava` or the owner tracker at `/admin/content`. Every planned
> learning topic now has a supplied answer: Core Java Modules 1–12, DSA Part 2
> Modules 1–23 and the company-wise practice sets are complete. See
> [import audit](docs/java-material-import.md), [course mapping](docs/java-course-structure.md),
> and [answer integration](docs/adding-learning-answers.md).
> **Hybrid course reader and file study state are wired:** the course reader exposes Done, Favorite,
> private notes, revision controls, a generated table of contents and reading progress; Home, Sidebar,
> Search, Favorites, Revision, Progress and backups include published file content.

A local-first learning management system for saved study answers and code-based courses. One owner
(admin + learner), one local MongoDB database for website-created content, and a file-backed Markdown/JSON
course registry under `server/content/courses/`. No AI API keys, no external accounts and no paid services.
Paste a formatted answer from a chat, organise it by skill and module, author courses as files, study it
later, search it, export it, back it up and track your progress.

> **Current status: Phases 0–14 complete, plus hybrid content, Java material import and file study integration.**
> The full server suite (**181 tests in 19 files**, including file-content, Java skeleton, Java import and
> content-study tests) passes against `lms_test`; the production client build passes (1,821 modules);
> `content:validate` reports 1384 entities and zero errors; the API version is `0.15.0`.
> **Manual browser checks B19–B49 and the newer content/Java walkthroughs are still unverified** because
> no desktop browser was connected during development — see [Manual QA status](#manual-qa-status). See
> [`PROGRESS.md`](./PROGRESS.md) for the full durable log, including the remaining Phases 15–25 work.

---

## Table of contents

1. [What works today](#1-what-works-today)
2. [Tech stack](#2-tech-stack)
3. [How the system fits together](#3-how-the-system-fits-together)
4. [Prerequisites](#4-prerequisites)
5. [Quick start (step by step)](#5-quick-start-step-by-step)
6. [Environment variables](#6-environment-variables)
7. [Project structure](#7-project-structure)
8. [Using the app](#8-using-the-app)
9. [Prompt library](#9-prompt-library)
10. [API reference](#10-api-reference)
11. [Owner sign-in and security](#11-owner-sign-in-and-security)
12. [Bulk import](#12-bulk-import)
13. [Exports, backup and recovery](#13-exports-backup-and-recovery)
14. [Tests and verification](#14-tests-and-verification)
15. [Adding a new feature](#15-adding-a-new-feature)
16. [Data safety rules](#16-data-safety-rules)
17. [Roadmap](#17-roadmap)
18. [Troubleshooting](#18-troubleshooting)
19. [Manual QA status](#manual-qa-status)
20. [Documentation](#20-documentation)
21. [Hybrid file-based courses and Java content](#21-hybrid-file-based-courses-and-java-content)
22. [Production deployment](#22-production-deployment)

---

## 1. What works today

### Learning and reading

| Feature | Details | Status |
| --- | --- | --- |
| Skill → Module → Question hierarchy | Skills hold ordered modules; modules hold ordered items; breadcrumbs and prev/next navigation everywhere | ✅ |
| Five module types | `qa`, `notes`, `cheatsheet`, `roadmap`, `prompt` — each renders with its own reader from one content model | ✅ |
| Rich answer rendering | Sanitised HTML with headings, lists, tables, links, images and fenced code blocks (with per-block Copy) | ✅ |
| Global search | `/search` searches database titles/tags/plain-text answers **and published file articles**; skill filter; highlighted snippets; `source` badge; URL-synced | ✅ |
| Prompt library | `/prompts` lists every prompt across prompt-type modules with title search, tag filter chips, expand/collapse and exact Copy prompt | ✅ |
| Loading / empty / error states | Every fetch has honest loading, empty, error + Retry; no placeholder data or fake counts | ✅ |
| Theme and mobile | Light/dark theme remembered across reloads; emerald/teal accent with subtle warm gradients; mobile drawer; 360 px layout; skip link and keyboard focus styles | ✅ |

### Hybrid courses and file content

| Feature | Details | Status |
| --- | --- | --- |
| Courses browser | `/courses`, `/courses/:courseId`, `/courses/:courseId/articles/:articleId` show database and file courses in one catalog | ✅ |
| File-backed registry | `server/content/courses/` with JSON/simple-YAML front matter, explicit permanent `file:` IDs, Markdown rendering and server sanitisation | ✅ |
| Java course | `file:java` — 6 parts, 61 modules, 1204 published learning topics, no pending topics, 112 source references (111 published + 1 draft; 1316 Markdown files) | ✅ |
| Course reader | GeeksforGeeks-style layout: sticky syllabus, generated TOC for `h2`/`h3`, article-scroll progress bar, breadcrumb, status/reference badges, exports, prev/next and signed-in study controls | ✅ |
| File study state | Done, Favorite, private notes and revision for published `file:` articles via `ContentStudyState`; merged into Progress, Favorites, Revision, Search, Home and Sidebar | ✅ |
| Pending / draft visibility | Owner sees pending and draft entries in `/admin/content` and owner preview; public reads and exports return published content only | ✅ |
| Content tracker | Owner `/admin/content` shows totals, preparation bar, validation errors, filters, paginated topics, copyable authoring commands and Copy File Path | ✅ |
| Authoring tools | `content:create-skill/part/module/article`, `content:validate`, `content:report`, `content:java-report`, `content:benchmark` | ✅ |
| Java source audit | Complete source, checksums, line/ID/hash manifest and import audit under `docs/sources/` and `docs/java-*.md` | ✅ |
| Mixed-source editing, local assets, push refresh | Still planned/partial items from Phases 15–25 (see `PROGRESS.md`) | ⏳ pending |

### Owner / admin

| Feature | Details | Status |
| --- | --- | --- |
| Owner login | Single account, bcrypt (cost 12), 12 h HS256 JWT in an HttpOnly `SameSite=Lax` cookie | ✅ |
| Protected admin area | `/admin` dashboard with real MongoDB counts and recent items | ✅ |
| Content management | Create / edit / delete / reorder skills, modules and questions; delete guards block non-empty parents | ✅ |
| Content Manager | `/admin/content` owner tracker for file courses, drafts, pending items, validation errors and preparation totals | ✅ |
| Paste editor | TipTap toolbar, Paste Markdown, Preview, unsaved-changes guard, server-side sanitisation | ✅ |
| Bulk import | JSON, Markdown and plain text; dry-run preview, duplicate skipping, idempotent commit report | ✅ |
| Prompt modules | Prompt cards with tags, preview, expand/collapse and Copy prompt | ✅ |
| Backup and restore | Versioned JSON export, dry-run validation, `REPLACE`-confirmed restore, pre-restore safety snapshot; includes optional `contentStudyStates` | ✅ |

### Study tools (owner session required)

| Feature | Details | Status |
| --- | --- | --- |
| Progress | Done toggle per question and per published course article; real database and content totals on Home, Sidebar, course reader and study pages | ✅ |
| Favourites | Star database questions and course articles; `/favorites` shows source badges, course context and search inside favourites | ✅ |
| Private notes | 800 ms debounced autosave per question or course article; saving/saved/error chip; Retry, Clear and unload guard; never exposed publicly | ✅ |
| Revision mode | `/revision`: database questions + published course articles; filters by database skill/module or code course/module; reveal, Got it / Review again, Previous/Next, shuffle, summary and Repeat missed | ✅ |

### Data, export and release

| Feature | Details | Status |
| --- | --- | --- |
| Exports | PDF, Word (`.docx`) and PowerPoint (`.pptx`) at question, module and skill scope, including published file IDs; never includes notes/study state | ✅ |
| Automated tests | 181 tests in 19 files against `lms_test` (153 legacy/Phase 1–16 + 6 Java skeleton + 4 Java import + 6 content study + 2 authored completion + 8 metadata/tracker/colour + 2 admin system); 181/181 pass | ✅ |
| Content validation | `npm --prefix server run content:validate` — 1384 entities, 0 errors | ✅ |
| Release checks | Server syntax check, full suite, production build, clean-DB end-to-end workflows, backup round trip, live read-only check, Java import checks | ✅ |
| Manual browser QA | B19–B49 in `docs/testing-and-qa-debugging.md` plus the content/Java walkthroughs | ⏳ pending (no browser connected) |

---

## 2. Tech stack

| Layer | Technology |
| --- | --- |
| Runtime | Node.js 24 (requires 20+), npm 10+ |
| API | Express 4, Mongoose 8, `helmet`, `cors`, `cookie-parser`, `jsonwebtoken`, `bcryptjs`, `dotenv` |
| Validation / text | `sanitize-html`, `node-html-parser`, `marked@^12` (Markdown to HTML in imports and file articles) |
| Exports | `puppeteer-core` (local Chrome/Edge) with `pdfkit` fallback, `docx`, `pptxgenjs` |
| Database | MongoDB Community Server (local, port 27017) for website-created content and study state |
| File content | JSON/YAML-front-matter course metadata + Markdown articles on disk under `server/content/courses/`; Node authoring scripts; one-off Python importer (`server/scripts/import-java-material.py`) |
| Front end | React 18, Vite 5, React Router 6, Axios, Tailwind CSS 3 |
| Editor / rendering | TipTap 2, DOMPurify, `marked@^12` (Paste Markdown), `lucide-react` icons |
| Tests | Node built-in `node:test`, `supertest`, `adm-zip` (dev dependencies) |

There is no ESLint configuration in either package; `node --check` + `vite build` + the test suite are the
lint-equivalent checks.

---

## 3. How the system fits together

```
                        ┌──────────────────────────────────────────────┐
                        │  server/content/courses/  (files on disk)    │
                        │  JSON metadata + Markdown articles           │
                        │  scanned by contentRegistry (read-only API)  │
                        └──────────────────────┬───────────────────────┘
                                               │
                                               ▼
┌────────────────────────────┐        HTTP (loopback only)        ┌─────────────────────────────┐
│  React + Vite client       │  ───────────────────────────────▶  │  Express API                │
│  127.0.0.1:5173            │  ◀───────────────────────────────  │  127.0.0.1:5000             │
│  - learner pages            │        JSON / file downloads       │  - public reads             │
│  - /courses browser         │                                    │  - owner-only writes        │
│  - admin pages (owner)      │                                    │  - /api/content unified API │
└────────────────────────────┘                                    └──────────────┬──────────────┘
                                                                                 │ Mongoose
                                                                                 ▼
                                                                  ┌─────────────────────────────┐
                                                                  │  MongoDB on 127.0.0.1:27017 │
                                                                  │  database: lms              │
                                                                  │  tests:    lms_test         │
                                                                  └─────────────────────────────┘
```

**Core principles**

- **One content model, five readers.** Every skill contains ordered modules; every item is a `Question`
  with sanitised HTML `answer`, `tags` and `order`. The module `type` only changes how the learner page
  renders those items.
- **Database and file content live side by side.** Website-created content stays in MongoDB and is edited
  through the admin pages. Code-based courses live under `server/content/courses/` with permanent `file:`
  IDs and read-only capabilities; file article bodies are never inserted into MongoDB. `/api/content`
  normalises both sources, and `/courses` presents both in one catalog and course reader.
- **Permanent IDs and explicit status.** File entities carry `schemaVersion: 1`, an explicit permanent ID,
  `order`, `published` and authoritative `contentStatus` (`pending`, `draft`, `published`). Titles,
  filenames and order can change without changing the ID; pending bodies must stay empty; published
  articles need meaningful sanitised content.
- **Server is the source of truth.** Writes are validated, sanitised and authorised on the server; the
  client never keeps a hidden optimistic copy — after a successful write it refetches the affected data.
- **Public reads, private writes and study state.** Reading skills, modules, questions, search, prompts,
  module content, published `/api/content` entities and exports needs no session. Every content write,
  import, backup route and study route requires the owner cookie and returns `401` without it. Pending and
  draft file entries are visible only to the owner.
- **Study state is isolated.** A single `StudyState` row exists per owner + question. Four independent
  writers (`done`, `favorite`, `note`, `revisionResult`) each update **only their own field** with a
  field-scoped upsert, so one action can never overwrite another. File articles have a parallel
  `ContentStudyState` collection keyed by owner + `contentId`; the course reader and merged study/search
  APIs use it, backups include it optionally, and legacy `StudyState` is untouched.
- **Local-only and honest.** No AI provider is called, no external account is required, no seed, demo data
  or learning answers are invented, and `lms` (the real database) is never touched by tests.
- **No secrets in the client.** The only client environment variable is `VITE_API_URL`.

See [`docs/architecture.md`](./docs/architecture.md) and [`docs/database.md`](./docs/database.md) for the
full pipelines and data model.

---

## 4. Prerequisites

| Requirement | Notes |
| --- | --- |
| Windows 10/11 with PowerShell | Commands in this README use PowerShell |
| Node.js 20+ and npm 10+ | Tested on Node 24.18.0 and npm 12.2.0 |
| MongoDB Community Server 6+ | Running locally on `127.0.0.1:27017` |
| `mongosh` | Optional, for inspecting the database |
| Chrome or Edge | Needed for full-quality PDF export; auto-detected, override with `CHROME_PATH` |
| MongoDB Database Tools | Optional; `mongodump`/`mongorestore` are **not** installed here — the JSON backup is the supported path |

Check the machine:

```powershell
node -v
npm -v
Get-Service MongoDB
Test-NetConnection 127.0.0.1 -Port 27017 -InformationLevel Quiet
```

If `Test-NetConnection` prints `True` and MongoDB is running, the database is ready.

---

## 5. Quick start (step by step)

All commands are run from the project root:

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
```

### Step 1 — Install dependencies

```powershell
npm --prefix server install
npm --prefix client install
```

(Or run `npm run install:all` from the root.)

### Step 2 — Create local environment files

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

Real `.env` files are git-ignored; `.env.example` files contain placeholders only.

### Step 3 — Generate a session secret

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Paste the output as `JWT_SECRET=` in `server/.env`. It must be at least 32 characters; sign-in and owner
creation will fail with `503 AUTH_NOT_CONFIGURED` until it is set.

### Step 4 — Create the owner account (one time)

Set `OWNER_USERNAME` and `OWNER_PASSWORD` in `server/.env` (plus optional `OWNER_DISPLAY_NAME`), then run:

```powershell
npm --prefix server run owner:create
```

- This hashes the password with bcrypt and stores the single owner in MongoDB.
- To reset the password later, update `OWNER_PASSWORD` in `server/.env` and run
  `npm --prefix server run owner:create -- --force`.
- The owner credentials are never stored in this repository.

### Step 5 — Start the API (Terminal A)

```powershell
npm --prefix server run dev      # node --watch src/index.js, 127.0.0.1:5000
```

Wait for the MongoDB-connected message. Verify:

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
```

Expect `data.status = "ok"`, `data.db.state = "connected"`, `data.db.name = "lms"` and `data.version = "0.15.0"`.

### Step 6 — Start the UI (Terminal B)

```powershell
npm --prefix client run dev      # Vite, http://127.0.0.1:5173
```

Open <http://127.0.0.1:5173>.

### Step 7 — Optional: seed sample content

```powershell
npm --prefix server run seed:sample
```

The sample seed is idempotent: it inserts only missing demo records and never deletes or overwrites
anything.

### Step 8 — Explore

1. Open **Courses** (`/courses`) → **Java + DSA + Placement Preparation** (`/courses/file%3Ajava`) to
   browse the 6 parts, 61 modules and imported articles/references.
2. Home → **Java** → **Java Fundamentals** → **What is Java?** shows the optional seeded sample database
   content, if you ran `seed:sample`.
3. Go to **Admin** (`/admin`), sign in with the owner account and add your own skills, modules and
   questions. **Content Manager** (`/admin/content`) shows the file-course tracker with preparation
   counts, pending topics and validation errors.
4. When you are finished, stop each terminal with `Ctrl+C`. Database content stays in MongoDB and file
   content stays under `server/content/courses/`.

### Run a production build locally

```powershell
npm --prefix client run build     # outputs client/dist
npm --prefix client run preview   # serves the built bundle locally
```

The production build expects the API at `VITE_API_URL` (default `http://127.0.0.1:5000/api`).

### Stop vs. delete

- **Stopping** the API or UI touches nothing in the database.
- **Deleting** skills/modules/questions is only possible in Admin and is guarded (`HAS_CHILDREN` while
  children exist). Questions also require typing the exact title in the delete dialog.
- Never run scripts against the real `lms` database without a backup — see
  [Data safety rules](#16-data-safety-rules).

---

## 6. Environment variables

### `server/.env`

| Name | Required | Default | Purpose |
| --- | --- | --- | --- |
| `NODE_ENV` | no | `development` | Environment label |
| `HOST` | no | `127.0.0.1` | Loopback address the API binds to |
| `PORT` | no | `5000` | API port |
| `MONGODB_URI` | yes | `mongodb://127.0.0.1:27017/lms` | The real database; never point this at `lms_test` |
| `MONGODB_URI_TEST` | tests | `mongodb://127.0.0.1:27017/lms_test` | Test database; the helper refuses names not ending in `_test` |
| `ALLOWED_ORIGINS` | yes | `http://localhost:5173,http://127.0.0.1:5173` | CORS allow-list for the browser origin |
| `JWT_SECRET` | yes | empty | Session signing key; 32+ characters; required for login and `owner:create` |
| `SESSION_TTL_HOURS` | no | `12` | Session cookie lifetime in hours |
| `OWNER_USERNAME` / `OWNER_PASSWORD` | owner:create only | empty | Read only by the owner bootstrap script |
| `OWNER_DISPLAY_NAME` | no | — | Display name stored for the owner |
| `BACKUP_DIR` | no | `backups` (relative to `server/`) | Where pre-restore safety snapshots are written; git-ignored |
| `CHROME_PATH` | no | auto-detected | Path to Chrome/Edge for PDF export; falls back to PDFKit if missing |
| `LOG_LEVEL` | no | `info` | Server log threshold (`debug`, `info`, `warn`, `error`, `silent`) |

### `client/.env`

| Name | Required | Default | Purpose |
| --- | --- | --- | --- |
| `VITE_API_URL` | no | `http://127.0.0.1:5000/api` | The only client variable: API base URL |

> Never put secrets or private data in `VITE_*` variables — Vite bundles them into the browser.

Vite reads `client/.env` at startup; restart the dev server after changing it. The API reads `server/.env` at
boot; restart it after changing server values.

---

## 7. Project structure

```text
Learn_With_Suman/
├─ README.md                      # this file
├─ PROGRESS.md                    # durable phase log: what is done, checks, next action
├─ LMS_Agent_Guide.md             # resume guide / working rules for future sessions
├─ package.json                   # root convenience scripts
├─ .gitignore                     # ignores .env, backups, dist, logs, node_modules
├─ docs/                          # full documentation set (start at docs/readme.md)
│  ├─ project-requirements-document.md
│  ├─ design.md
│  ├─ architecture.md
│  ├─ database.md
│  ├─ api.md
│  ├─ authentication-and-security.md
│  ├─ integration.md
│  ├─ setup.md
│  ├─ feature-development.md
│  ├─ project-implementation.md
│  ├─ testing-and-qa-debugging.md
│  ├─ content-architecture.md     # hybrid DB + file content architecture
│  ├─ content-authoring.md        # authoring guide + templates
│  ├─ content-authoring-rules.md  # content rules and boundaries
│  ├─ content-schema.md           # schema v1 + additive /api/content API
│  ├─ content-testing.md          # verification + benchmark results
│  ├─ java-material-import.md     # Java import audit and source gaps
│  ├─ java-course-structure.md    # generated IDs/paths/status mapping
│  ├─ java-content-tracker.md     # Java preparation tracker guide
│  ├─ java-skeleton-verification.md
│  ├─ adding-learning-answers.md  # how to publish a pending topic answer
│  ├─ syllabus-implementation.md
│  ├─ sources/                    # retained Java source, request prompt, manifests (large)
│  └─ ...
├─ server/
│  ├─ package.json                # dev, start, seed:sample, owner:create, test, content:* scripts
│  ├─ .env.example
│  ├─ content/                    # file-backed course registry (templates, categories, courses)
│  │  └─ courses/java/            # Java + DSA + Placement Preparation: 6 parts, 61 modules, 1316 .md files
│  ├─ scripts/
│  │  ├─ create-owner.js          # owner:create
│  │  ├─ seed-sample.js           # seed:sample (idempotent, never deletes)
│  │  ├─ content.js               # content:create-skill/part/module/article, validate, report
│  │  ├─ benchmark-content.js     # content:benchmark (temporary fixtures)
│  │  ├─ report-java-content.js   # content:java-report (live registry JSON/doc)
│  │  └─ import-java-material.py  # checksum-pinned Java source importer (preview/apply)
│  ├─ backups/                    # git-ignored pre-restore safety snapshots (created on demand)
│  ├─ src/
│  │  ├─ app.js                   # Express app: helmet, cors, json limit, request id, routes, errors
│  │  ├─ index.js                 # boot: connect MongoDB, probe port 5000, listen on HOST:PORT
│  │  ├─ config/
│  │  │  ├─ env.js                # env loading + API version (0.15.0)
│  │  │  └─ db.js                 # Mongoose connection
│  │  ├─ content/                 # contentRegistry.js + contentTracker.js (scan, cache, validate, status)
│  │  ├─ models/                  # Owner, Skill, Module, Question, StudyState, ContentStudyState
│  │  ├─ routes/                  # health, content, auth, admin, skills, modules, questions, search,
│  │  │                           #   prompts, exports, backup, study, import + index
│  │  ├─ controllers/             # request validation + response shaping per route group
│  │  ├─ services/                # auth, sanitisation, search, prompt text, export/*, backup, import,
│  │  │                           #   unifiedContentService, contentStudyService
│  │  ├─ middleware/              # asyncHandler, requireOwner, origin check, login rate limit, errors, request id
│  │  └─ utils/                   # serializers, counts, normalisation, HTTP errors, content helpers, logger
│  └─ tests/                      # node:test + supertest suites against lms_test, plus filesystem-fixture tests
│     ├─ helpers/testEnv.js       # test-only env (JWT_SECRET, test DB guard)
│     ├─ helpers/testDb.js        # connect / clear / disconnect lms_test
│     ├─ api.phase1.test.js       # 18 tests
│     ├─ auth.phase2.test.js      # 15 tests
│     ├─ crud.phase3.test.js      # 21 tests
│     ├─ search.phase4.test.js    # 18 tests
│     ├─ export.phase5.test.js    # 9 tests
│     ├─ moduleTypes.phase6.test.js # 5 tests
│     ├─ backup.phase7.test.js    # 10 tests
│     ├─ progress.phase8.test.js  # 7 tests
│     ├─ favorites.phase9.test.js # 7 tests
│     ├─ notes.phase10.test.js    # 5 tests
│     ├─ revision.phase11.test.js # 8 tests
│     ├─ import.phase12.test.js   # 8 tests
│     ├─ prompts.phase13.test.js  # 9 tests
│     ├─ release.phase14.test.js  # 4 end-to-end release workflows
│     ├─ content.phase16.test.js  # 9 file-backed content registry tests (Phase 16)
│     ├─ javaSkeleton.test.js     # 6 Java skeleton/status/privacy/navigation tests
│     └─ javaMaterialImport.test.js # 4 Java source import integrity tests
└─ client/
   ├─ package.json                # dev, build, preview
   ├─ .env.example
   ├─ index.html
   └─ src/
      ├─ main.jsx                 # app entry + providers + router
      ├─ api/
      │  ├─ client.js             # axios instance, base URL, error normalisation, 401 event
      │  ├─ lms.js                # learner/public endpoint functions
      │  ├─ content.js            # public + owner /api/content endpoint functions
      │  ├─ auth.js               # login, logout, current owner
      │  └─ admin.js              # owner content/admin/import/backup endpoint functions
      ├─ context/                 # Theme, SkillsContext, AuthContext, StudyContext
      ├─ layouts/                 # AppShell (learner) + AdminShell
      ├─ routes/AppRoutes.jsx     # all routes; editor page is lazy-loaded
      ├─ components/              # readers, PromptCard, AnswerRenderer, ExportMenu, editors, study controls,
      │                           #   learning/ContentStatusBadge…
      ├─ pages/                   # Home, Courses, Skill, Module, Question, Search, Prompts, Favorites,
      │                           #   Revision, NotFound + admin/* pages (including ContentManagerPage)
      ├─ utilities/               # useApiResource, format, enhanceAnswer, module types, apiMessages
      └─ styles/                  # Tailwind entry + answer/editor typography
```

---

## 8. Using the app

### 8.1 Learner view (public reads)

| Screen | Route | What it does |
| --- | --- | --- |
| Home | `/` | Skill cards with real module/question counts and study progress (if signed in) |
| Courses | `/courses` | Unified catalog of database and file-based courses; title search; Courses is linked from the sidebar |
| Course | `/courses/:courseId` | File/database course syllabus with expandable parts/modules, title/group/LC filter, owner preparation summary |
| Article | `/courses/:courseId/articles/:articleId` | Sanitised article reader with status badge, Export menu for published content and previous/next navigation |
| Skill | `/skills/:skillId` | Ordered modules for one skill |
| Module | `/modules/:moduleId` | Q&A: question sidebar + selected answer; other types: their own reader layout |
| Question | `/questions/:questionId` | Direct lesson URL with breadcrumbs, prev/next, study controls and Export |
| Search | `/search?q=&skillId=` | Debounced search over titles, tags and plain-text answers |
| Prompts | `/prompts?q=&tag=` | Cross-module prompt library with title search, tag chips, expand and exact Copy |
| Favorites | `/favorites` | Owner-only starred items with context and search |
| Revision | `/revision` | Owner-only revision deck: reveal, Got it / Review again, summary, repeat missed |
| Not found | any unknown learner route | Honest 404 panel with a link back |

### 8.2 Owner / admin view

Sign in at `/admin/login`, then use the admin menu:

| Screen | Route | Purpose |
| --- | --- | --- |
| Dashboard | `/admin` | Real counts (skills, modules, questions, done, favourites, notes) and recent questions |
| Content Manager | `/admin/content` | Owner tracker for file courses: preparation totals, pending/published/reference filters, validation errors, topic links, Copy File Path |
| Skills | `/admin/skills` | Create, edit, reorder and delete skills |
| Modules | `/admin/modules` | Create, edit (including type), reorder and delete modules |
| Questions | `/admin/questions` | Create, edit, reorder and delete questions |
| Editor | `/admin/questions/new`, `/admin/questions/:id/edit` | TipTap answer editor with Paste Markdown, Preview, unsaved guard |
| Import | `/admin/import` | JSON / Markdown / plain-text bulk import with preview and report |
| Backup | `/admin/backup` | Download JSON backup, validate a file, restore with `REPLACE` |

### 8.3 End-to-end browser walkthrough (24 checks)

Use this as a guided smoke test once the API and UI are running.

1. Home shows skill cards with real counts.
2. Click a skill → modules appear in order.
3. Click a module → question list + formatted answer (table, code block with Copy).
4. Refresh on a question URL → the same lesson loads.
5. Stop the API, click **Retry** → error state; restart the API, Retry → content returns.
6. Toggle the theme → the choice survives a reload.
7. Resize to 360 px → mobile drawer works, no page-level horizontal scroll.
8. Open `/admin` → redirected to `/admin/login` → sign in → dashboard shows the same counts the API returns.
9. Refresh `/admin` → still signed in (cookie). **Log out** → `/admin/login` again.
10. Visit `/admin` with the API stopped → error + Retry, not fake numbers.
11. Admin → **Skills** → create a test skill; confirm it appears on Home; edit it; try deleting it while it
    has modules (blocked with a reason).
12. Admin → **Modules** → pick the skill → create a module; change its type; try deleting it while it has a
    question.
13. Admin → **Questions** → **New question** → paste HTML from a chat, or use **Paste Markdown** → check
    **Preview** → **Save** → **View as learner** → the lesson renders with the Copy buttons.
14. Edit the question title, reload the tab → the browser warns about unsaved changes. Delete the question
    → the confirm button stays disabled until the exact title is typed.
15. Open **Search** in the sidebar (or the magnifier in the mobile header), type `bytecode` or a tag name →
    results show skill/module context and a highlighted snippet; open one; use the skill filter; refresh →
    the same search is reproduced.
16. Sign in, open a question/module/skill and use **Export** → download PDF, Word and PowerPoint files; in
    the PPTX check the cover, question slides and any `(continued n/m)` slides; private notes never appear.
17. Create modules of each type (`notes`, `cheatsheet`, `roadmap`, `prompt`) and open them → each has its
    own reader; a prompt card's **Copy prompt** copies its full plain text.
18. Signed in: mark a lesson done → progress bars on Home/skill/module and the sidebar marker update.
19. Star a question → it appears on **Favorites** (`/favorites`) with context and search; unstar → it
    disappears.
20. Write a note on a question → the chip goes saving → saved after ~800 ms; Retry and Clear work; the note
    stays private.
21. Open **Revision** (`/revision`) → start a session, Show answer, Got it / Review again, Previous / Next,
    summary, Repeat missed; the missed count updates on return.
22. Admin → **Import**: paste a JSON/Markdown/text batch → **Preview** (duplicates/errors shown, nothing
    written) → **Import** → report shows created/skipped/failed; importing the same batch again skips all.
23. Admin → **Backup**: download the JSON backup; validate a file (counts/errors, no write); restore only
    after typing `REPLACE`; confirm the safety snapshot path in the report.
24. Open **Prompts** (`/prompts`) → cards from every prompt module appear with tags, module/skill context
    and a preview; type part of a title → results narrow; choose a tag chip → only that tag remains; clear
    filters → every prompt returns. Expand a card, then **Copy prompt** → paste elsewhere and confirm
    `{{placeholders}}`, line breaks and code-block indentation are copied exactly, with no viewer labels.

### 8.4 Java course and content walkthrough (pending manual verification)

1. Open `/courses` → **Java + DSA + Placement Preparation** (`/courses/file%3Ajava`).
2. Confirm 6 expandable parts and 61 modules; filter the syllabus by title, topic group or LeetCode number
   (including Easy/Medium/Hard and DP subgroup labels).
3. Open a published learning article → formatted Java/SQL/Spring examples, tables, code Copy button,
   previous/next navigation and Export (PDF / Word / PowerPoint).
4. Confirm source references are grouped separately under **Source references and revision**, excluded
   from preparation counts and separated from lesson navigation.
5. Signed out, confirm pending topics and draft references are not readable as content; signed in, open
   `/admin/content` to see preparation totals (1204/1204 published learning topics), pending entries,
   source references, validation errors, filters, topic links and Copy File Path.
6. Confirm file changes are picked up after a page refresh or the owner's **Reload and validate** action
   (there is no filesystem watcher or push refresh yet).
7. Resize to 360 px and check light/dark themes and keyboard focus on the courses browser and tracker.

---

## 9. Prompt library

Phase 13 adds a cross-module prompt library on top of the five module types.

**What it does**

- `GET /api/prompts?q=&tag=` is a public read across every module whose type is `prompt`, across all
  skills, ordered by module order then item order.
- Each result includes `id`, `title`, `answer` (sanitised HTML), `plainText`, `tags`, `module` (`id`,
  `title`), `skill` (`id`, `name`) and `updatedAt`.
- `q` searches **titles only** — case-insensitive, every whitespace-separated term must appear, max 200
  characters. `tag` filters one normalised (trimmed, lower-case) tag, max 60 characters. Invalid, repeated
  or overlong values return `400 VALIDATION_ERROR`.
- The response also returns `tags: [{ tag, count }]` (the tag facet over the `q`-filtered set without the
  selected tag applied, so you can switch chips without clearing the search), `total`, `limit: 200` and
  `truncated`.
- Clearing `q` and `tag` restores all prompts. An empty library (or no prompt modules) returns an honest
  empty payload, not an error.

**Exact copy**

`plainText` is generated on the server by `services/promptService.js`:

- headings, paragraphs and blockquotes become blank-line-separated blocks;
- `<br>` becomes a newline, list items become `- item`, table rows become `cell | cell`, `<hr>` becomes
  `---`;
- HTML entities are decoded;
- `{{placeholders}}` are left untouched;
- `<pre><code>` content keeps its internal newlines, indentation and fences **byte-for-byte**.

`Copy prompt` copies `plainText` verbatim. The client never reads `innerText` from the rendered answer, so
viewer chrome (code-block Copy buttons, language labels) can never end up in the clipboard. The prompt's
original stored `answer` HTML is kept unchanged in the database and in backups.

**UI**

- `/prompts` (`PromptLibraryPage.jsx`) is linked from the sidebar **Prompts** entry.
- The URL is the source of truth (`?q=&tag=`, written with `replace`). Title search debounces 300 ms; tag
  chips apply immediately. **All**, clicking the active chip again, the input clear button and **Clear
  filters** restore the full library.
- Cards (`PromptCard.jsx`, shared with prompt-type module pages) show title, tag pills, skill/module links,
  a short preview, **Show full prompt / Collapse** (`aria-expanded`), **Copy prompt** with Copied / Copy
  failed feedback and an `aria-live` status, **Open**, and an Export menu.
- States: loading skeleton, error + Retry, honest empty library, no-match filters with a clear action, real
  count line with a truncation note.

---

## 10. API reference

Base URL: `http://127.0.0.1:5000/api`

**Conventions**

- Success envelope: `{ "data": ... }` (exports return file bytes with download headers instead).
- Error envelope: `{ "error": { "code", "message", "requestId", "details"? } }`.
- Database IDs are 24-character ObjectId strings; file-course IDs are permanent strings such as `file:java`
  (URL-encode the colon as `%3A` in browser routes). Dates are ISO 8601.
- `/api/content` returns unified metadata from both MongoDB and the file registry; legacy `/api/skills`,
  `/api/modules`, `/api/questions` and prompt endpoints keep their database-only contracts. Search and the
  progress/favorites/revision study endpoints stay backward-compatible and add published file results and
  rollups with `source`/`href` fields.
- Every response includes an `x-request-id` header.
- Unknown query parameters are ignored; unknown routes return `404 ROUTE_NOT_FOUND`.
- Common error codes: `VALIDATION_ERROR` (400), `INVALID_ID` (400), `INVALID_ORDER` (400),
  `UNAUTHORIZED` (401), `SESSION_EXPIRED` (401), `FORBIDDEN_ORIGIN` (403), `NOT_FOUND` (404),
  `ROUTE_NOT_FOUND` (404), `DUPLICATE` (409), `HAS_CHILDREN` (409), `PAYLOAD_TOO_LARGE` (413),
  `TOO_MANY_ATTEMPTS` (429), `AUTH_NOT_CONFIGURED` (503), `DB_UNAVAILABLE` (503).
- Full request/response shapes are in [`docs/api.md`](./docs/api.md).

### Public reads (no session)

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api` | API name, version and endpoint list |
| GET | `/api/health` | `503` with `DB_UNAVAILABLE` when MongoDB is disconnected |
| GET | `/api/content?q=` | Unified published metadata from MongoDB and `server/content/courses/`; `q` filters title/description/tags |
| GET | `/api/content/:id` | Published entity detail (database or `file:` ID), article HTML/plain text and sibling navigation; drafts/pending hidden |
| GET | `/api/skills` | Ordered skills with real `moduleCount` / `questionCount` |
| GET | `/api/skills/:id` | Skill + its ordered modules |
| GET | `/api/modules?skillId=` | Optional parent filter |
| GET | `/api/modules/:id` | Module + skill + question list (titles/tags/order only — **no answers**) |
| GET | `/api/modules/:id/content` | Ordered module content with sanitised answers and `plainText` (used by non-Q&A readers) |
| GET | `/api/questions?moduleId=` | Optional parent filter; no answers |
| GET | `/api/questions/:id` | Answer + module + skill + `navigation: { previousId, nextId }` |
| GET | `/api/search?q=&skillId=&moduleId=` | Plain-text substring search over database answers and published file articles; `source` + `href`; highlighted-snippet inputs; no answer HTML in results |
| GET | `/api/prompts?q=&tag=` | Prompt library list, tag counts, module/skill context and `plainText` |
| GET | `/api/exports/:scope/:id?format=pdf\|docx\|pptx` | File download; `scope` is `question\|module\|skill`; accepts published `file:` IDs; drafts/pending excluded; never reads study state |

### Owner authentication

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/api/auth/login` | Body `{ username, password }`; sets the HttpOnly `lms_session` cookie; 10 failed attempts / 15 min / IP, cleared on success (`429` + `Retry-After`) |
| GET | `/api/auth/me` | Current owner; `401` without a valid session |
| POST | `/api/auth/logout` | Clears the cookie; `204` |

### Owner content writes (session required)

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/admin/stats` | Real counts + 5 recent questions |
| GET | `/api/admin/system` | Owner-only read-only API/DB/content/auth status (no secrets) |
| GET | `/api/content/owner` | Unified metadata including unpublished file entries (owner-only view) |
| GET | `/api/content/owner/:id` | Owner-only detail/preview for pending or draft file entries |
| GET | `/api/content/report` | Forces a registry reload; returns file entities, validation errors and the preparation tracker |
| POST | `/api/skills`, `/api/modules`, `/api/questions` | Create a record |
| PATCH | `/api/skills/:id`, `/api/modules/:id`, `/api/questions/:id` | Partial update |
| DELETE | `/api/skills/:id`, `/api/modules/:id`, `/api/questions/:id` | Delete; non-empty skill/module → `409 HAS_CHILDREN`; deleting a question also removes its study states |
| PATCH | `/api/skills/reorder`, `/api/modules/reorder`, `/api/questions/reorder` | Full-list reorder (`orderedIds` must match the current sibling set exactly) |

All answers are sanitised on the server before storage with a strict allow-list; a blank answer after
sanitisation is rejected. Skills have unique normalised names; module titles are unique within a skill;
question titles are unique within a module.

### Study tools (session required)

| Method | Path | Body / query | Notes |
| --- | --- | --- | --- |
| GET | `/api/study/progress` | — | Existing `overall`, `doneQuestionIds`, `favoriteQuestionIds`, `skills` and `modules` plus additive `contentOverall`, `doneContentIds`, `favoriteContentIds`, `courses`, `parts` and `contentModules` (reference extracts excluded from totals) |
| GET | `/api/study/favorites?q=` | optional search | Database questions + published file articles with `source`, `href`, context and plain-text snippets (notes are never searched or returned) |
| GET | `/api/study/revision?scope=review\|all&skillId=&moduleId=` | default `scope=review` | Database questions + published file articles with context, answer and `source`/`href`; accepts code course/part/module IDs; `missedCount` |
| GET | `/api/study/:questionId` | — | Owner's database-question state or an honest default (not an error when no state exists yet) |
| PUT | `/api/study/:questionId/progress` | `{ done: boolean }` | `$set` only `done` |
| PUT | `/api/study/:questionId/favorite` | `{ favorite: boolean }` | `$set` only `favorite` |
| PUT | `/api/study/:questionId/note` | `{ note: string }` (≤ 20 000 chars; empty clears) | `$set` only `note` |
| PUT | `/api/study/:questionId/revision` | `{ revisionResult: "" \| "got-it" \| "review" }` | `$set` only revision fields + `lastReviewedAt` |
| GET | `/api/study/content/:contentId` | — | Owner's file-article state (`ContentStudyState`) or honest default; published `file:` articles only |
| PUT | `/api/study/content/:contentId/progress` | `{ done: boolean }` | File-article field-scoped write; only published `file:` articles |
| PUT | `/api/study/content/:contentId/favorite` | `{ favorite: boolean }` | File-article field-scoped write |
| PUT | `/api/study/content/:contentId/note` | `{ note: string }` (≤ 20 000 chars) | File-article field-scoped write |
| PUT | `/api/study/content/:contentId/revision` | `{ revisionResult: "" \| "got-it" \| "review" }` | File-article field-scoped write |

> The `contentId` path segment is URL-encoded (`file%3Ajava-...`) and Express decodes it to `file:...`.
> Pending/draft file IDs are rejected with `404`; malformed IDs return `400 INVALID_ID`. The dedicated
> content-study suite is `server/tests/contentStudy.phase17.test.js` (6 tests).

### Bulk import (session required)

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| POST | `/api/import/preview` | `{ skillId, moduleId, format, content }` | Dry run, never writes; returns destination, summary and rows with `status: new \| duplicate \| error` |
| POST | `/api/import/commit` | same + `confirm: true` | Revalidates, inserts only new rows, skips duplicates; returns created/skipped/failed report; retrying is idempotent |

### Backup and restore (session required)

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| GET | `/api/backup/export` | — | JSON attachment with `format: "learn-with-suman-backup"`, `schemaVersion: 1`, counts and content + study state + optional `contentStudyStates` (no owner/password/token) |
| POST | `/api/backup/validate` | `{ backup }` | Dry run; reports `valid`, all `errors`, `counts`, `destination` and `replaceRequired` |
| POST | `/api/backup/restore` | `{ backup, confirm: "REPLACE" }` | Validates, writes a pre-restore safety snapshot, then replaces content and study state preserving IDs; mid-restore error re-inserts the previous snapshot best-effort |

### Quick API examples (PowerShell)

Read-only checks (no session needed):

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
Invoke-RestMethod http://127.0.0.1:5000/api/skills | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/search?q=java" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/prompts?q=explain&tag=writing" | ConvertTo-Json -Depth 6
Invoke-RestMethod http://127.0.0.1:5000/api/content | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/content/file%3Ajava" | ConvertTo-Json -Depth 5
```

Owner session example (never commit your real password):

```powershell
$login = @{ username = 'owner'; password = '<your owner password>' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/api/auth/login `
  -ContentType 'application/json' -Body $login -SessionVariable session | Out-Null

Invoke-RestMethod -Uri http://127.0.0.1:5000/api/study/progress -WebSession $session | ConvertTo-Json -Depth 6
Invoke-RestMethod -Uri http://127.0.0.1:5000/api/backup/export -WebSession $session -OutFile .\lms-backup.json
```

---

## 11. Owner sign-in and security

- **One account only.** The owner is stored in MongoDB with a bcrypt hash (cost 12).
- **Session cookie.** A 12 h HS256 JWT lives in the HttpOnly `SameSite=Lax` cookie `lms_session`. The client
  never reads or stores the token in JavaScript.
- **Protected writes and owner views.** Every content write, `/api/admin/*`, `/api/content/owner*`,
  `/api/content/report`, `/api/backup/*`, `/api/import/*` and `/api/study/*` route runs `requireOwner` and
  returns `401 UNAUTHORIZED` without a valid session. Public `/api/content` responses omit drafts,
  descendants of drafts, pending bodies and source paths.
- **File content boundary.** File courses are read-only through the API; no generic file-write endpoint
  exists. File article bodies stay on disk and are never inserted into MongoDB.
- **Origin check.** State-changing requests with a browser `Origin` header must match `ALLOWED_ORIGINS`
  (`403 FORBIDDEN_ORIGIN` otherwise).
- **Rate limiting.** Failed logins are limited to 10 per 15 minutes per IP (in-memory; restarting the API
  clears it). Only `401` credential failures count, a successful sign-in clears the counter, and blocked
  requests return `429 TOO_MANY_ATTEMPTS` with `Retry-After`.
- **Session expiry.** Expired/invalid admin calls return `401`; the UI drops owner state and sends you to
  `/admin/login`. **No content is deleted when a session expires.** Unsaved editor text is lost, so save
  regularly.
- **No secrets in backups or exports.** Backups exclude the owner, password hash, JWT secret and `.env`
  values. Exports never read `StudyState`, so private notes and revision history cannot leak into documents.
- **Rendering defence in depth.** Answers are sanitised on write (`sanitize-html` allow-list) and again in
  the browser with DOMPurify before rendering through a controlled DOM pipeline.

Reset the owner password:

```powershell
# edit OWNER_PASSWORD in server/.env, then:
npm --prefix server run owner:create -- --force
```

---

## 12. Bulk import

Admin → **Import** (or `/admin/import`) appends items to an **existing** module. Skills and modules are
never created by an import, and existing items are never overwritten — duplicate titles are skipped.

**Workflow**

1. Choose the destination skill and module.
2. Choose the format (`json`, `markdown` or `text`), paste or upload content.
3. **Preview** — the server parses the batch and shows a table: each row's title, tags, snippet and status
   (`new`, `duplicate` or `error` with messages). Preview never writes.
4. **Import** — sends `confirm: true`; the server revalidates, inserts only `new` rows at the end of the
   module, and returns a created / skipped / failed report.
5. Re-running the same import is idempotent: everything already present is skipped as a duplicate.

**Limits:** 500 rows and 500,000 characters per request. Each answer is still capped by the 300,000-character
answer limit; an over-limit row fails with a row error.

### Format 1 — JSON (`format: "json"`)

A top-level array or `{ "questions": [...] }`. `title` and `answer` are required; `tags` is optional.
`answer` may contain Markdown — it is rendered with `marked` and then sanitised with the same allow-list as
editor content.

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

### Format 2 — Markdown (`format: "markdown"`)

Each `##` heading **outside fenced code** starts a new item. Deeper headings (`###`, etc.) stay inside the
current answer. `##` inside a fenced code block is treated as code, not a heading. Content without any `##`
heading produces a row error and imports nothing.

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

### Format 3 — Plain text (`format: "text"`)

Items are separated by a line containing only `---`. The first line of each item is the title; the remaining
line breaks are preserved in the answer.

```text
What is Java?
Java is a compiled, object-oriented language.

---

What is the JVM?
The JVM executes Java bytecode on any platform.
```

### Import via the API

```powershell
$login = @{ username = 'owner'; password = '<your owner password>' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/api/auth/login `
  -ContentType 'application/json' -Body $login -SessionVariable session | Out-Null

$body = @{
  skillId  = "<skillId>"
  moduleId = "<moduleId>"
  format   = "markdown"
  content  = (Get-Content -Raw .\batch.md)
} | ConvertTo-Json

# Dry run
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/api/import/preview `
  -ContentType 'application/json' -WebSession $session -Body $body | ConvertTo-Json -Depth 8

# Commit (add confirm = $true to $body)
```

---

## 13. Exports, backup and recovery

### 13.1 Exports (public read)

- **Formats:** `pdf`, `docx` (Word), `pptx` (PowerPoint).
- **Scopes:** `question`, `module`, `skill`.
- **URL:** `GET /api/exports/:scope/:id?format=pdf|docx|pptx` (or the **Export** menu on learner pages).
  Both database ObjectIds and published `file:` IDs are accepted; pending and draft file entries are
  excluded. Complete-part and mixed-source exports remain pending.
- **Content:** the ordered learner content only — exports never read study state, notes or owners.
  File exports reuse the same three renderers through the shared content loader.
- **PDF:** `puppeteer-core` drives a locally installed Chrome or Edge (auto-detected at standard Windows
  paths; override with `CHROME_PATH`). If no browser is found, PDFKit renders a simpler but valid PDF. No
  cloud service is involved.
- **Word:** generated with the `docx` package — headings, paragraphs, lists, tables and code blocks.
- **PowerPoint:** generated with `pptxgenjs` — 16:9 cover, one item per slide, and labelled
  `(continued n/m)` continuation slides for answers longer than about 1,050 characters or 14 lines.
- **Filenames:** `learn-with-suman-<scope>-<slug>-<yyyymmdd>.<ext>` with download headers and
  `Cache-Control: no-store`.

### 13.2 JSON backup (owner only)

- **Download:** Admin → **Backup** → **Download backup**, or `GET /api/backup/export`.
- **Format:** `learn-with-suman-backup` with `schemaVersion: 1`, `appVersion`, `exportedAt`, `counts` and
  `data: { skills, modules, questions, studyStates, contentStudyStates? }`. `contentStudyStates` is optional
  so older backups and tests keep the same shape; it appears when file-article study state exists.
- Includes every skill, module, question (with original answer HTML, tags and order), the owner's database
  study state (done, favourite, private notes, revision results) and, when present, file-article study
  state keyed by `contentId`.
- Excludes the owner record, password hash, JWT secret, tokens and `.env` values. File-course Markdown and
  JSON files are **not** in the JSON backup — they live on disk under `server/content/courses/`, so back up
  that folder separately.
- Keep a copy of the backup file off the machine.

### 13.3 Validate and restore

1. Sign in → Admin → **Backup** → choose a backup file.
2. **Validate** (`POST /api/backup/validate`) is a dry run: it reports validity, **all** errors (wrong
   format/version, missing arrays, invalid fields, duplicate IDs, broken references, orphan records),
   backup counts and current destination counts. Nothing is written.
3. **Restore** (`POST /api/backup/restore`) requires typing the exact confirmation `REPLACE`.
   - Invalid files return `400 INVALID_BACKUP` with the error list.
   - A missing/wrong confirmation returns `400 CONFIRMATION_REQUIRED` and writes nothing.
4. Before replacing anything, the API writes a **pre-restore safety snapshot** to `BACKUP_DIR`
   (`server/backups/pre-restore-<timestamp>.json` by default, git-ignored). If writing that snapshot fails,
   the restore aborts with `500 SAFETY_BACKUP_FAILED` and nothing is replaced.
5. Restore replaces skills, modules, questions, the owner's database study states and any
   `contentStudyStates` in the backup, preserving IDs and order and re-sanitising answers. If something
   fails midway, the previous snapshot is re-inserted best-effort. File-course files on disk are untouched
   by restore; a file ID with no matching file on disk stays a backup artefact until the files are restored.
6. **To undo a completed restore:** validate and restore the pre-restore snapshot file from
   `server/backups/` the same way.

### 13.4 Optional binary backup

`mongodump`/`mongorestore` are not installed on this machine, so the JSON backup is the supported path.
If you install MongoDB Database Tools later:

```powershell
# dump (read-only against lms)
mongodump --uri="mongodb://127.0.0.1:27017/lms" --out="server\backups\dump-$(Get-Date -Format yyyyMMdd-HHmmss)"

# rehearse a restore into a separate database, never straight over lms
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="lms.*" --nsTo="lms_restore.*" "server\backups\dump-YYYYMMDD-HHMMSS\lms"
```

---

## 14. Tests and verification

### 14.1 Commands

```powershell
# from the project root
npm --prefix server test             # node:test + supertest, lms_test only (181 tests)
npm --prefix client run build        # vite production build check
npm --prefix server run content:validate   # validates registry: 1384 entities, 0 errors
npm --prefix server run content:java-report # live Java registry JSON report
npm run test:server                  # root convenience alias for server tests
npm run build:client                 # root convenience alias for client build
```

Run one suite while developing:

```powershell
cd server
node --test --test-concurrency=1 tests/prompts.phase13.test.js
node --test --test-concurrency=1 "<file>"   # e.g. tests/javaMaterialImport.test.js
```

> The bare directory argument `node --test tests/` does not work on this Node version; use the file path or
> the npm script above. On PowerShell, `npm.ps1` may be blocked by execution policy; use `npm.cmd run ...`
> for root scripts if needed. **Never run two full suites at once** — they share `lms_test` and will clear
> each other's fixtures (this caused historical disappearing-owner failures).

### 14.2 Test database safety

- Tests use `MONGODB_URI_TEST` (default `mongodb://127.0.0.1:27017/lms_test`).
- `tests/helpers/testEnv.js` sets a test-only `JWT_SECRET` so your real `.env` is not required.
- `tests/helpers/testDb.js` **refuses to run** if the database name does not end with `_test`.
- Each suite clears `lms_test` between tests. The real `lms` database is never referenced by tests.

### 14.3 Test suites (181 tests in 19 files)

| Phase | Suite | Tests | Main coverage |
| --- | --- | --- | --- |
| 1 | `api.phase1.test.js` | 18 | Health, skills/modules/questions reads, ordering, counts, errors, request id |
| 2 | `auth.phase2.test.js` | 15 | Owner seed/login, cookie, `/me`, logout, failed-login rate limit (success resets quota), origin checks, admin stats, protected admin |
| 3 | `crud.phase3.test.js` | 21 | Owner-only write surface, `401` on every write, validation, sanitisation, duplicates, reorder, delete guards |
| 4 | `search.phase4.test.js` | 18 | Title/tag/answer search, plain-text verification, snippets, ranking, filters, limits, public access |
| 5 | `export.phase5.test.js` | 9 | Loader order and errors; all 9 scope × format files, MIME, filenames, magic bytes, DOCX/PPTX structure; public access |
| 6 | `moduleTypes.phase6.test.js` | 5 | Ordered `/content`, summary hides answers, five types accepted, unknown type rejected, id errors, empty module |
| 7 | `backup.phase7.test.js` | 10 | Owner-only, snapshot shape/no secrets, validation errors, `REPLACE`, safety snapshot, round trip preserving IDs, restore into empty |
| 8 | `progress.phase8.test.js` | 7 | Owner-only, honest defaults, field-scoped writes, validation, real skill/module aggregation, zero-question case |
| 9 | `favorites.phase9.test.js` | 7 | Owner-only, toggle isolation, validation, context/snippets, search inside favourites, owner isolation |
| 10 | `notes.phase10.test.js` | 5 | Owner-only, save/update/clear isolation, 20 000 limit, privacy (never leaks into public reads/search/content) |
| 11 | `revision.phase11.test.js` | 8 | Owner-only, result persistence and isolation, validation, default review scope, `scope=all`, filters, owner isolation |
| 12 | `import.phase12.test.js` | 8 | Owner-only, destination/format/content/row-limit validation, Markdown `##` outside fences, JSON, text, duplicates, idempotent commit |
| 13 | `prompts.phase13.test.js` | 9 | Cross-module prompt list, exact `plainText` (placeholders + code bytes), title search rules, tag facet/filter/combined, clear, empty, validation, 200 cap, `/content` `plainText` |
| 14 | `release.phase14.test.js` | 4 | Clean-DB J1 journey; study/privacy/all exports; Markdown import + backup validate/restore round trip + safety snapshot; API surface, 401s, errors, delete guards |
| 16 | `content.phase16.test.js` | 9 | File-backed content registry (discovery, renames, drafts, duplicates, orphan/invalid handling, sanitisation), export loader for file content, content endpoint guards |
| Java skeleton | `javaSkeleton.test.js` | 6 | Six-part 61-module outline exact match; owner-visible pending/draft with protected bodies; status/inconsistency validation; publishing preserves ID and updates preparation; owner auth guards; public detail/navigation excludes pending/draft |
| Java import | `javaMaterialImport.test.js` | 4 | Byte-for-byte deduplicated source and full line mapping; bulk-imported files retain identity/provenance/hashes; outline titles/grouping/order/LeetCode numbers preserved; Module 1 supplement counts and sanitised Java/table rendering |
| 17 | `contentStudy.phase17.test.js` | 6 | Content study state defaults/validation/privacy; merged progress rollups excluding references; merged favorites/revision/search with `source`/`href`; content study backup export/validate/restore |

**Latest full run (2026-12-18):** **181 tests, 179 passed, 0 failed, 37 suites**, ~198 s, against `lms_test`.
`content.phase16`, `javaSkeleton`, `javaMaterialImport` are filesystem-fixture checks and do not write to
MongoDB; the database suites use `lms_test`; `contentStudy.phase17` uses a temporary file fixture plus
`lms_test`.

**Latest build:** `vite build` passed — 1,821 modules, exit 0 (after the course reader, hybrid study UI
and Content Manager redesign). PowerShell may surface npm notice lines as a wrapper exit 1; the Vite
output itself ended with `✓ built`.

**Static checks:** `node --check` passed for the new server modules and syntax checks listed in
`PROGRESS.md`; no lint script is configured. Browser behaviour remains verified by manual checks only.

### 14.4 Release verification (Phase 14)

| Check | Result |
| --- | --- |
| Server syntax check (`node --check`, no ESLint config exists) | 76 files → 0 failures (at Phase 14) |
| Full test suite (current) | **181/181 passed**, 37 suites (including Java skeleton/import and content-study suites) |
| Release suite | 4/4 passed (clean-DB workflows) |
| Client production build | passed |
| Live read-only check against `lms` | `/api/health` 200, `0.14.0` at the time (current API version `0.15.0`), `connected`/`lms`; `/api/skills` 1; `/api/prompts` total 0 (honest empty); `/api/search?q=java` 1; protected study/backup/admin routes 401; port 5000 free afterwards |
| Real `lms` data | unmodified — test writes went to `lms_test`; live check used unauthenticated GETs only |

### 14.5 Java content verification (2026-12-18)

| Check | Result |
| --- | --- |
| Full server suite (current) | **181/181 passed**, 0 failed, 37 suites, against `lms_test` |
| Targeted Java integrity checks | 12/12 passed (`javaSkeleton.test.js` + `javaMaterialImport.test.js` + `javaAuthoredCompletion.test.js`) with Modules 1–12, DSA Part 2 Modules 1–23 and all supplied answers: 1204 topics, 1204 published, 0 pending, 1316 articles |
| `content:validate` | **1384 entities, 0 errors** (68 containers + 1316 articles/references) |
| `content:java-report -- --write-doc` | passed; `docs/java-course-structure.md` regenerated with all 1316 article rows |
| Importer idempotency (bulk import) | clean rerun produced the same 844-file inventory; all file hashes matched the manifest; the Module 1–12 and DSA Part 2 Modules 1–23 supplements are outside that manifest by design |
| Client production build (current) | passed — 1,821 modules, exit 0 |
| Previous export smoke on a real imported article | DOCX 12,180 bytes (`PK`), PPTX 143,704 bytes (`PK`), PDF 75,542 bytes (`%PDF-`); complete course content had 61 modules and 681 published learning/reference entries before Module 1 (now 1315 = 1204 learning + 111 published reference), with pending/draft excluded from exports |
| Not verified | Browser walkthrough of `/courses`, course reader and `/admin/content`; visual layout of exported files in desktop viewers; compiling/running the imported educational Java/SQL/Spring snippets |

---

## 15. Adding a new feature

Follow this workflow whenever you add a feature. It keeps the app consistent and avoids breaking the
existing tests or the real `lms` data.

### 15.1 First, define the feature

Before writing code, write down:

- **Problem:** what the owner/learner should be able to do.
- **Public or private?** Public reads need no session; anything that writes content, changes study state,
  reads private notes/backups or imports must use `requireOwner`.
- **Data:** does it need a new field or collection? Does it change `StudyState` (field-scoped writes only)?
- **API:** method, path, query/body, success shape (`{ data: ... }`), error codes.
- **UI:** route, components, loading/empty/error states, empty copy.
- **Tests:** which new test file and cases prove it.
- **Docs:** README, `docs/api.md`, `docs/database.md` (if data changes), `docs/testing-and-qa-debugging.md`,
  `PROGRESS.md`.

Tip: put the plan under a new "Phase 15" heading in `PROGRESS.md` or a scratch file before coding.

### 15.2 Server steps

1. **Model / data** (`server/src/models/` or an existing model)
   - Add fields with defaults so existing documents keep working without a migration; e.g. a new
     `StudyState` field must be optional/defaulted so the four existing writers keep working.
   - Add indexes only when a query needs them; document why in `docs/database.md`.
   - Never run destructive migrations against `lms` without a JSON backup first.

2. **Validation and sanitisation** (`server/src/utils/contentHelpers.js`, `services/`)
   - Validate every input server-side: types, required fields, length limits, ID format (`isObjectId`),
     existence of parent records, ownership/relationship checks (e.g. module belongs to chosen skill).
   - Sanitise any HTML before storage; reject blank-after-sanitisation answers.
   - Return `validationError` (400), `invalidId` (400), `notFound` (404), `hasChildrenError` (409) etc.
     using the existing helpers so error codes stay consistent.

3. **Service + controller + route**
   - Put reusable logic in `server/src/services/<feature>Service.js`; keep controllers thin (validate →
     call service → shape `{ data }`).
   - In controllers use `asyncHandler` and throw HTTP errors; never send stack traces.
   - In routes: declare specific paths before `/:id` (e.g. `/progress` before `/:questionId`), attach
     `requireOwner` on every write/private route, and mount the router in `server/src/routes/index.js`.
   - Add the endpoint to the `/api` endpoint list and bump `env.version` in `server/src/config/env.js` if
     this is a release.

4. **Field-scoped study writes**
   - If the feature touches `StudyState`, use the existing pattern:
     `updateOne(..., { $set: { <field>: value }, $setOnInsert: { ownerId, questionId } }, { upsert: true })`.
   - Never `$set` the whole document from one writer — done, favourite, note and revision must not
     overwrite each other.
   - Never leak `note` into public reads, search, favourites snippets, exports or module content.

5. **Backup, export and privacy review**
   - If you add stored content, decide whether backup/restore must include it and update
     `services/backupService.js` validation/restore + tests (schema version bump if the shape changes
     incompatibly).
   - If it affects learner content, check exports still read only content (never study state).
   - Check search / prompts / module content still treat new content correctly.

### 15.3 Client steps

1. **API function** in `client/src/api/lms.js` (public reads) or `client/src/api/admin.js` (owner/private),
   using the shared Axios instance (`api`) so cookies, timeouts and `ApiError` handling apply. Never call
   Axios directly from components.
2. **Data fetching** with `useApiResource(fetcher, deps)` — it gives `{ data, error, loading, reload }`,
   aborts stale requests and supports Retry. Keep previous data visible while refetching where appropriate.
3. **Page / component** under `client/src/pages` and `client/src/components`:
   - Use `PageHeader`, `EmptyState`, `ErrorState`, `SkeletonLine`/`DetailSkeleton`, `Button` and the existing
     Tailwind tokens (`bg-surface`, `text-ink`, `border-line`, `text-accent`, ...) so light/dark themes work.
   - Show honest loading, empty, no-match and error+Retry states — never fake counts or placeholder rows.
   - Use accessible labels, `aria-live` for async counts/statuses, `aria-expanded` for disclosures, visible
     focus styles, and links/buttons correctly (`Link` for navigation, `button` for actions).
   - After a successful write, call `reload()` / refresh the relevant context; do not silently patch cached
     lists. Protected study actions belong in `StudyContext`.
   - Only `VITE_API_URL` is client configuration; never expose server secrets.
4. **Route + navigation** in `client/src/routes/AppRoutes.jsx` (and the sidebar / admin shell if the feature
   deserves a nav entry). Lazy-load heavy pages if they pull in a large dependency.
5. **Copy/paste details:** if users copy text, generate the exact text on the server (like `plainText` in
   `promptService.js`) and copy that string; do not read `innerText` from rendered HTML that may contain
   viewer controls.

### 15.4 Tests

- Add `server/tests/<feature>.test.js` with a `describe` block, using `helpers/testEnv.js`,
  `helpers/testDb.js`, `createApp()` and `request(app)`.
- Cover at minimum:
  - owner session required on every private route (`401` without session) and the write changes nothing;
  - malformed IDs (`400 INVALID_ID`), missing records (`404 NOT_FOUND`), wrong types/lengths
    (`400 VALIDATION_ERROR` with `details.fields`);
  - the happy path with exact response shape and order;
  - side effects: other study fields unchanged, notes not leaked, duplicates skipped, idempotent retry;
  - owner isolation (another `Owner`'s state never leaks or counts);
  - cleanup: deleting parents blocked with `409 HAS_CHILDREN`, deleting a question removes its states.
- Run just your file while iterating, then the full suite:
  `node --test --test-concurrency=1 "<file>"` from `server/`.
- Build the client: `npm --prefix client run build` (catches JSX/import/Tailwind errors).

### 15.5 Docs and release checklist

- Update `README.md` (feature table, API table/examples, this "Adding a new feature" section if the workflow
  changes).
- Update `docs/api.md` (new/changed endpoints), `docs/architecture.md` (pipeline), `docs/database.md` (data
  or query changes), `docs/testing-and-qa-debugging.md` (suite count + manual steps), `PROGRESS.md` (what
  was implemented, checks, unverified items, suggested commit).
- Bump the version only at a release milestone and note it in `PROGRESS.md`.
- Run the release gate:

```powershell
npm --prefix server test                    # expect all suites passing (181 tests; run alone)
npm --prefix server run content:validate    # expect 1384 entities, 0 errors
cd server; node --check (all JS)            # or loop over .js files as in Phase 14
npm --prefix client run build
# start the API briefly and check /api/health, /api, /api/content, and a protected route without a session → 401
```

- Never commit `.env`, `server/backups/`, `client/dist/` or personal learning data.
- Do not push or deploy unless explicitly asked.

### 15.6 Quick map: where to change what

| I want to… | Touch these files |
| --- | --- |
| Add a new module type | `server/src/models/Module.js` (`MODULE_TYPES`), `client/src/utilities/moduleTypes.js`, `client/src/components/ModuleTypeReader.jsx` (or a new reader component), `client/src/components/TypeBadge.jsx` labels, tests + docs |
| Add a new export format | `server/src/routes/exports.js`, `server/src/controllers/exportController.js`, `server/src/services/export/*` (format renderer + MIME/filename), `client/src/components/ExportMenu.jsx`, `export.phase5.test.js` |
| Add a new study field (e.g. "flagged") | `server/src/models/StudyState.js`, `server/src/controllers/studyController.js` (field-scoped `$set` writer + serializer), `client/src/context/StudyContext.jsx` + control component, tests that prove other fields are untouched, backup includes it automatically via `backupService.js` review |
| Add a new public read | `server/src/services/<name>Service.js`, `controllers/`, `routes/` (+ mount in `routes/index.js`), `client/src/api/lms.js`, page + route |
| Add a new admin screen | `server/src/routes/admin.js` or feature route with `requireOwner`, `client/src/api/admin.js`, `client/src/pages/admin/`, `client/src/layouts/AdminShell.jsx`, `RequireOwner` route in `AppRoutes.jsx` |
| Change file-course content/scanning | `server/src/content/contentRegistry.js`, `server/src/services/unifiedContentService.js`, `server/src/routes/content.js`, `client/src/api/content.js`, `client/src/pages/CoursesPage.jsx`, `content.phase16.test.js` + `content-*.md` docs |
| Add or publish a Java/file article | Use the authoring generators or edit the existing Markdown file preserving `schemaVersion`/`id`/parent/order; follow `docs/adding-learning-answers.md`, then `content:validate` and `/admin/content` |
| Change Java preparation tracking | `server/src/content/contentTracker.js`, `server/scripts/report-java-content.js`, `client/src/pages/admin/ContentManagerPage.jsx`, `javaSkeleton.test.js` + regenerate `docs/java-course-structure.md` |
| Change file study state | `server/src/models/ContentStudyState.js`, `contentStudyController.js`/`contentStudyService.js`, `revision`/`favorites`/`note` wiring in the course reader, and `backupService.js` compatibility |
| Change search rules | `server/src/services/searchService.js`, `server/src/controllers/searchController.js`, `search.phase4.test.js` + update `docs/api.md` |
| Change the backup schema | `server/src/services/backupService.js` (format/validation/restore), `backup.phase7.test.js`, `docs/api.md` + `docs/database.md`; bump `schemaVersion` if incompatible |
| Add/modify owner routes | `server/src/middleware/requireOwner.js` usage, `server/src/controllers/authController.js`, `client/src/context/AuthContext.jsx`, `auth.phase2.test.js` |
| Update the UI theme system | `client/src/styles/`, `client/src/context/ThemeContext.jsx`, `tailwind.config.js`; recheck every page in light + dark |

### 15.7 Feature idea template

Copy this into a scratch note or `PROGRESS.md` when you are ready to add something new:

```markdown
## Phase 15 — <Feature name>

**Goal:** <one or two sentences on what the user can do>

**Public or owner-only?** <public read | requireOwner>

**Data changes:** <none | new field on X | new collection ...>

**API:**
- <METHOD /api/...> — body/query, success shape, errors

**UI:**
- Route: <...>
- Components/pages: <...>
- States: loading / empty / no-match / error+Retry / success feedback

**Tests (new file `server/tests/<feature>.phase15.test.js`):**
- <auth/validation/happy path/isolation/privacy/side-effects>

**Docs to update:** README, docs/api.md, docs/architecture.md, docs/database.md,
docs/testing-and-qa-debugging.md, PROGRESS.md

**Manual browser checks:** <numbered steps>

**Exit criteria:** <what must be true for this to count as done>
```

---

## 16. Data safety rules

- **Real data lives in `lms`.** Tests use `lms_test`. Never point tests or experiments at `lms`.
- **Back up before any destructive change.** In-app: Admin → Backup → Download backup. Keep it off the
  machine. The app also writes a pre-restore snapshot before every restore. Also copy
  `server/content/courses/` separately — the JSON backup covers MongoDB only, not file-course Markdown/JSON.
- **Seed is additive.** `seed:sample` only inserts missing records and never deletes or overwrites.
- **File course IDs are permanent.** Never change `id` after publishing; titles, filenames, paths and order
  can change independently. Keep file bodies on disk, not in MongoDB. Do not regenerate or overwrite
  imported Java files casually (`content/validate` and the importer have overwrite/hash protections).
- **Published means supplied.** Pending entries must keep empty bodies; published articles require real
  sanitised content. Never invent learning answers, hidden widget behaviour or practice targets to fill gaps.
- **No fake data.** The UI never shows placeholder counts, invented progress or hardcoded lessons.
- **File changes refresh on request.** The registry rescans after a two-second window when content is
  requested; refresh the page or use the owner's Reload and validate. There is no watcher or push update.
- **Secrets stay out of Git.** `.gitignore` excludes `.env`, `.env.*` (except `.env.example`),
  `server/backups/`, `backups/`, `dist/`, logs, caches and editor files.
- **Owner-only private data.** Notes, progress, favourites, revision history and backups require the owner
  session; backups exclude the owner's password hash and tokens.
- **Delete carefully.** Skills/modules with children are blocked; deleting a question also deletes its
  study state.
- **No push/deploy without being asked.**

Current repository state: a Git repository exists with an initial commit; most of the current hybrid
content, Java import, client, server, docs and README changes are still uncommitted in the working tree.
Nothing has been pushed or deployed.

---

## 17. Roadmap

| Phase | Feature | Status |
| --- | --- | --- |
| 0 | Documentation set + scaffolding | ✅ |
| 1 | MERN setup, MongoDB, read API, React read UI | ✅ |
| 2 | Owner login + admin dashboard | ✅ |
| 3 | Content management + paste editor | ✅ |
| 4 | Learner experience + global search | ✅ |
| 5 | PDF / Word / PowerPoint export | ✅ |
| 6 | Five module types | ✅ |
| 7 | Backup and restore | ✅ |
| 8 | Progress | ✅ |
| 9 | Favorites | ✅ |
| 10 | My notes | ✅ |
| 11 | Revision mode | ✅ |
| 12 | Bulk import | ✅ |
| 13 | Prompt library (browsing, title search, tag filter, exact Copy) | ✅ |
| 14 | Release checks and handoff | ✅ |
| 15–25 | Hybrid DB + file content architecture (registry, unified API, courses browser, authoring tools, content manager, benchmarks, file exports) | 🟡 partial foundation |
| Java skeleton | Six parts, 61 modules, permanent IDs and owner preparation tracker | ✅ |
| Java material import | 1204 published learning topics, no pending topics, 112 source references (111 published + 1 draft; 1316 Markdown files); Java Fundamentals completed (11 published topics: the 10-topic roadmap plus a module-wide practice article); Control Flow and Basic Java Programming Questions added (27 published lessons each); Pattern Programming added (22 published lessons); Methods added (14 published lessons); Object-Oriented Programming added (26 published lessons); Strings added (11 published lessons); Exception Handling, Collections Framework, Modern Java Features, Multithreading and Concurrency and Advanced Java Fundamentals supplements added (14, 27, 15, 17 and 21 published lessons); DSA Part 2 Modules 1–7 supplements added (9, 27, 18, 17, 17, 13 and 13 published lessons); DSA Part 2 Modules 8–23 supplements added 126 published lessons (7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6, 6, 5, 3 and 13 including shared appendices); source audit + grouped syllabus | ✅ |
| Hybrid study + reader | File-article Done/Favorite/notes/revision (`ContentStudyState`), merged study/search APIs, backup coverage, course reader TOC/reading progress/study controls, hybrid Search/Favorites/Revision/Home/Sidebar UI | ✅ |
| Remaining hybrid phases | Mixed-source CRUD/recovery, part/mixed exports, local assets, syntax highlighting, math/diagrams, watcher/push refresh | ⏳ pending |

See [`docs/feature-development.md`](./docs/feature-development.md) for per-phase shipped notes,
[`docs/project-implementation.md`](./docs/project-implementation.md) for the original implementation plan,
and [`PROGRESS.md`](./PROGRESS.md) for the exact partial/pending status of the hybrid extension.

Explicitly out of scope for this personal LMS: multi-user accounts, sharing links, comments, reminders,
spaced-repetition scheduling and cloud sync — though any of these could be added as a new phase using the
workflow in [Adding a new feature](#15-adding-a-new-feature).

---

## 18. Troubleshooting

| Symptom | Fix |
| --- | --- |
| `ECONNREFUSED 127.0.0.1:27017` or `/api/health` shows `db.state: "disconnected"` (`503 DB_UNAVAILABLE`) | MongoDB is not running or `MONGODB_URI` is wrong. Run `Get-Service MongoDB` → `Start-Service MongoDB` (or `mongod --dbpath …`), check `Test-NetConnection 127.0.0.1 -Port 27017`, then restart the API. Never point tests at `lms`. |
| `EADDRINUSE :5000` | Another process owns port 5000. `npm run start` probes `http://127.0.0.1:5000/api/health` first: if an existing Learn With Suman API is already running it logs that, exits `0` and does **not** start a duplicate; if an unrelated process holds the port it logs the PowerShell checks, closes MongoDB and exits `1` without killing anything. Inspect with `Get-NetTCPConnection -LocalPort 5000 -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess`, confirm with `Get-Process -Id <PID>`, then stop only your old API (`Stop-Process -Id <PID> -Force`) or change `PORT` in `server/.env` and update `VITE_API_URL`. |
| `EADDRINUSE :5173` | Vite is already running, or start another port: `npm --prefix client run dev -- --port 5174` and add that origin to `ALLOWED_ORIGINS`. |
| `503 AUTH_NOT_CONFIGURED` on login | `JWT_SECRET` in `server/.env` is missing or shorter than 32 characters; generate one and restart the API. |
| Login returns `401 Incorrect username or password.` | Sign in with the exact `OWNER_USERNAME` / `OWNER_PASSWORD` from your local `server/.env` (currently username `owner`) — not the old sample credentials that used to sit in `.env.example`. Usernames ignore case/extra spaces; passwords are exact. If you changed `.env` after creating the owner, run `npm --prefix server run owner:create -- --force` to update the stored hash. |
| Login returns `429 TOO_MANY_ATTEMPTS` | Ten failed credential checks happened within 15 minutes from this IP. Wait for the window to end or restart the API (the counter is in memory). A successful sign-in clears the counter; successful logins no longer use the quota. |
| Login returns `200`, but `/api/auth/me`, `/api/study/progress` and `/api/admin/stats` still return `401` | The `lms_session` cookie is host-scoped + `SameSite=Lax`. `client/src/api/client.js` now aligns a loopback `VITE_API_URL` with the hostname in the address bar (`localhost` ↔ `127.0.0.1`). If you still see this, open `http://127.0.0.1:5173` directly, don't mix the two hosts across tabs, and allow cookies for the loopback host. |
| "Could not reach the API" in the UI | Start the API (`npm --prefix server run dev`); check `client/.env` has `VITE_API_URL=http://127.0.0.1:5000/api`; restart Vite if you changed the env file; click Retry. |
| CORS error / `403 FORBIDDEN_ORIGIN` | Add the exact browser origin to `ALLOWED_ORIGINS` in `server/.env` and restart the API. |
| UI shows "MongoDB is not connected" (`503`) | Start MongoDB and restart the API; check `/api/health`. |
| Tests fail immediately with a database-name guard | Tests only run against a database ending in `_test` (`MONGODB_URI_TEST`); fix the URI — do not bypass the helper. |
| `node --test tests/` fails on this Node version | Pass a file path (e.g. `tests/prompts.phase13.test.js`) or use `npm --prefix server test`. |
| Tests take a long time or seem stuck | The suite is serial by design (`--test-concurrency=1`) and takes about 90–120 seconds; run one file while iterating. **Never start two full suites at once** — they share `lms_test` and clear each other's fixtures (`DocumentNotFoundError` / duplicate owner keys). |
| PDF export looks plain / no Chrome found | Install Chrome or Edge, or set `CHROME_PATH` in `server/.env`; without it PDFKit fallback is used. |
| Export download fails | Make sure the API is running and the `:id` exists; database exports need MongoDB, file exports need the registry to contain a published `file:` entry. Draft and pending file IDs are rejected. |
| `/courses` is empty or a file edit is not showing | Confirm files are under `server/content/courses/` and pass `npm --prefix server run content:validate`; refresh the page or use the owner's **Reload and validate** in `/admin/content`. The registry has a two-second refresh window and no filesystem watcher/push refresh. |
| A Java article says "Learning content has not been added yet" | All supplied content is now published. If a new topic is added later without an answer it stays pending because the source had no separate answer. Supply the answer using `docs/adding-learning-answers.md`; do not create a duplicate topic. |
| Bulk-imported Modules 8–12 look concise | The original 844-file bulk import is preserved byte-for-byte. The later supplied Modules 7–12 batch adds 105 published lessons (11 new Module 7 lessons plus 94 supplement lessons for Modules 8–12 and their shared placement/project appendices); see `docs/java-material-import.md` for the split. |
| Bulk-imported DSA Modules 1–23 look concise | The original 844-file bulk import is preserved byte-for-byte. The supplied DSA Part 2 Modules 1–7 material adds 114 published supplement lessons (9, 27, 18, 17, 17, 13 and 13 for Algorithm Fundamentals, Arrays, Strings, Sorting Algorithms, Binary Search, Hashing and Two Pointers), and Modules 8–23 add 126 more (7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6, 6, 5, 3 and 13 including shared appendices) alongside the original files; see `docs/java-material-import.md`. |
| `npm run content:...` fails in PowerShell | PowerShell may block `npm.ps1`. Use `npm.cmd run content:validate`, `npm.cmd run content:create-skill -- ...`, etc., without changing execution policy. |
| `content:validate` reports errors in `/admin/content` | Invalid new files are skipped and the previous valid entity is retained when available. Fix the reported schema/status/ID/parent error, rerun `content:validate`, then reload `/admin/content`; see `docs/content-schema.md` and `docs/content-authoring-rules.md`. |
| A pending/draft file article returns `404` publicly | Intended: public `/api/content`, exports and reading navigation include published content only. Sign in as owner to view pending/draft entries and preview draft detail. |
| Older backup file or round-trip fails after file study work | `contentStudyStates` is optional in `schemaVersion: 1` backups. Legacy backups without it still validate; file-course files themselves are never part of the JSON backup — restore `server/content/courses/` separately. |
| esbuild binary missing after `npm install` | `npm --prefix client install-scripts approve esbuild`, then reinstall client dependencies. |
| Theme flashes on load | Hard refresh (`Ctrl+F5`) after changing the theme script. |
| Vite reports port already in use | Stop the other Vite process or start with `-- --port 5174` and add the origin to `ALLOWED_ORIGINS`. |
| Backup restore says `CONFIRMATION_REQUIRED` | Type the exact word `REPLACE` in the confirmation field. |
| Backup restore fails with `SAFETY_BACKUP_FAILED` | The API could not write to `BACKUP_DIR`; check the folder path/permissions, then retry. Nothing was restored. |

**Useful checks**

```powershell
# Is the port free / who owns it?
Get-NetTCPConnection -LocalPort 5000 -State Listen -ErrorAction SilentlyContinue | Select-Object LocalPort, OwningProcess
Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue | Select-Object LocalPort, OwningProcess

# MongoDB service and TCP reachability
Get-Service MongoDB
Test-NetConnection 127.0.0.1 -Port 27017 -InformationLevel Quiet

# API health and endpoint list
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
Invoke-RestMethod http://127.0.0.1:5000/api | ConvertTo-Json -Depth 4
```

---

## 19. Manual QA status

Automated checks and the production build pass, but the browser tool was disconnected during development,
so the following are **implemented and code-verified but not manually exercised in a browser**:

- **B19–B33** — editor/CRUD flows (Phases 3–4), unsaved guard, paste/preview, delete dialogs, search UX.
- **B34–B45** — exports opened in desktop viewers, module-type readers, backup/restore UI, progress,
  favourites, notes autosave/unload warning, revision session, import preview/commit.
- **B46–B48** — `/prompts` cards/expand/collapse, title + tag filters/URL/refresh/clear, Copy prompt in a
  real clipboard (placeholders and code indentation exact, no viewer labels).
- **B49** — final release walkthrough: 360 px + desktop responsive layout, light/dark theme, keyboard/focus
  and skip link, session expiry redirect without data loss, missing question/module/skill/admin URLs,
  exports in desktop viewers, import and backup/restore through the UI.
- **Content / Java walkthroughs** — `/courses` catalog and `/courses/file%3Ajava` syllabus (6 parts,
  61 modules, grouped references, title/group/LeetCode filtering), published article reader and code Copy,
  owner pending/draft visibility in `/admin/content`, preparation counts, validation-error recovery,
  Copy File Path, file exports opened in viewers, and 360 px/theme/keyboard checks.
- **File study state and reader** — automated suite exists (`contentStudy.phase17.test.js`), but the
  signed-in course-reader Done/Favorite/notes/revision controls, TOC/reading progress, hybrid
  Search/Favorites/Revision pages and the redesigned `/admin/content` have not been manually exercised in
  a browser yet.

The full legacy checklist is in
[`docs/testing-and-qa-debugging.md`](./docs/testing-and-qa-debugging.md) (sections 5g–5j); content checks
are in [`docs/content-testing.md`](./docs/content-testing.md), [`docs/java-skeleton-verification.md`](./docs/java-skeleton-verification.md)
and [`docs/java-material-import.md`](./docs/java-material-import.md). Run them once a desktop browser is
connected or by hand, and mark the items verified there and in `PROGRESS.md`.

---

## 20. Documentation

Start at [`docs/readme.md`](./docs/readme.md). The complete set:

| Document | What it covers |
| --- | --- |
| [`PROGRESS.md`](./PROGRESS.md) | Durable phase log: implemented behaviour, files, checks, unverified items, next action |
| [`LMS_Agent_Guide.md`](./LMS_Agent_Guide.md) | Phase map, working rules and resume prompt for future sessions |
| [`docs/project-requirements-document.md`](./docs/project-requirements-document.md) | Goals, user journeys, functional requirements |
| [`docs/design.md`](./docs/design.md) | UI/UX design and interaction patterns |
| [`docs/architecture.md`](./docs/architecture.md) | System shape, request lifecycle, pipelines (search, export, backup, study, import, prompts) |
| [`docs/database.md`](./docs/database.md) | Collections, relationships, query patterns, integrity, backup strategy |
| [`docs/api.md`](./docs/api.md) | Full API contracts, shapes, error codes, examples |
| [`docs/authentication-and-security.md`](./docs/authentication-and-security.md) | Auth flow, cookie/session, origin checks, sanitisation, security rules |
| [`docs/integration.md`](./docs/integration.md) | Endpoint ↔ screen map, error-handling and caching contracts |
| [`docs/setup.md`](./docs/setup.md) | Step-by-step local setup and environment |
| [`docs/deployment.md`](./docs/deployment.md) | Production deployment: Docker Compose, PM2, HTTPS/proxy, env reference, upgrades and security checklist |
| [`docs/feature-development.md`](./docs/feature-development.md) | The 14 phases with shipped notes |
| [`docs/project-implementation.md`](./docs/project-implementation.md) | Original implementation plan + exit criteria |
| [`docs/testing-and-qa-debugging.md`](./docs/testing-and-qa-debugging.md) | Test suites, manual QA matrix (B1–B49), debugging playbook |
| [`docs/agents.md`](./docs/agents.md) | Agent working rules and conventions |
| [`docs/mcp-connection.md`](./docs/mcp-connection.md) | MCP / tooling notes |
| [`docs/content-architecture.md`](./docs/content-architecture.md) | Hybrid database + file content architecture and integration boundaries |
| [`docs/content-authoring.md`](./docs/content-authoring.md) | Authoring code-based courses, templates and generators |
| [`docs/content-authoring-rules.md`](./docs/content-authoring-rules.md) | Content rules, permanent IDs, statuses and safety boundaries |
| [`docs/content-schema.md`](./docs/content-schema.md) | Schema v1 metadata, validation rules and `/api/content` API |
| [`docs/content-testing.md`](./docs/content-testing.md) | Content verification, manual checklist and benchmark results |
| [`docs/java-material-import.md`](./docs/java-material-import.md) | Java bulk-import audit, coverage table and missing-source notes plus the separately supplied Java Fundamentals and Core Java Modules 2–12 supplements |
| [`docs/java-course-structure.md`](./docs/java-course-structure.md) | Generated list of all Java IDs, paths, titles and statuses (regenerate with `content:java-report -- --write-doc`) |
| [`docs/java-content-tracker.md`](./docs/java-content-tracker.md) | Java preparation tracker and filter guide |
| [`docs/java-skeleton-verification.md`](./docs/java-skeleton-verification.md) | Java skeleton delivery and verification record |
| [`docs/adding-learning-answers.md`](./docs/adding-learning-answers.md) | Publishing an answer for an existing pending topic without duplicating it |
| [`docs/syllabus-implementation.md`](./docs/syllabus-implementation.md) | Syllabus hierarchy review and remaining mapping work |
| [`docs/java-dsa-placement-roadmap.md`](./docs/java-dsa-placement-roadmap.md) | Complete Java + DSA + placement preparation roadmap: technical interviews, coding practice, Java backend development, placement CS fundamentals, company-wise preparation, practice targets and a step-by-step DSA workflow |
| [`docs/sources/`](./docs/sources) | Retained Java source text, request prompt, manifests and checksums |

The imported Java source is large (about 516 KB raw text); `docs/sources/java-learning-material.txt` is
retained byte-for-byte for audit and must not be regenerated from scratch.

---

**Quick commands cheat sheet**

```powershell
# Setup
npm --prefix server install; npm --prefix client install
Copy-Item server\.env.example server\.env; Copy-Item client\.env.example client\.env
npm --prefix server run owner:create

# Daily use (two terminals)
npm --prefix server run dev
npm --prefix client run dev

# Checks (run the full server suite alone; it uses lms_test)
npm --prefix server test                  # 181 tests
npm --prefix client run build
npm --prefix server run content:validate  # 1384 entities, 0 errors

# Demo data (optional, additive only)
npm --prefix server run seed:sample

# Content authoring / tracking (use npm.cmd if PowerShell blocks npm.ps1)
npm.cmd run content:create-skill -- --id my-course --title "My Course"
npm.cmd run content:create-part -- --skill my-course --id core --title "Core"
npm.cmd run content:create-module -- --part core --id first-module --title "First Module"
npm.cmd run content:create-article -- --module first-module --id first-article --title "First Article"
npm.cmd run content:report
npm.cmd run content:java-report -- --write-doc
```

---

## 21. Hybrid file-based courses and Java content

A **Courses** entry opens `/courses`, which browses database and file courses together. Code-based courses
live under `server/content/courses/`; the Java course `file:java` (**Java + DSA + Placement Preparation**)
has 6 parts, 61 modules and 1316 Markdown files. Existing website content stays in MongoDB, and file article
bodies stay on disk and are never inserted into MongoDB. The owner **Content Manager** at `/admin/content`
inspects preparation totals, pending/draft/reference filters, validation errors, topic links and Copy File
Path; pending and draft entries are visible only to the owner.

### Java course at a glance

| Metric | Count |
| --- | ---: |
| Parts | 6 |
| Modules | 61 |
| Java Fundamentals topics | 11 (all published: the 10-topic roadmap plus a module-wide practice article) |
| Control Flow topics | 27 (all published) |
| Basic Java Programming Questions topics | 27 (all published) |
| Pattern Programming topics | 22 (all published) |
| Methods topics | 14 (all published) |
| Object-Oriented Programming topics | 26 (all published) |
| Strings topics | 11 (all published) |
| Exception Handling learning topics | 102 (all published) + 31 references |
| Collections Framework topics | 48 (all published) + 4 references |
| Modern Java Features topics | 28 (all published) + 3 references |
| Multithreading and Concurrency topics | 32 (all published) + 3 references |
| Advanced Java Fundamentals topics | 38 (all published) + 4 references |
| Algorithm Fundamentals topics | 17 (all published) + 8 references |
| Arrays topics | 53 (all published) + 1 reference |
| DSA Strings topics | 35 (all published) + 1 reference |
| Sorting Algorithms topics | 29 (all published) + 1 reference |
| Binary Search topics | 32 (all published) + 1 reference |
| Hashing topics | 25 (all published) + 2 references |
| Two Pointers topics | 23 (all published) + 3 references |
| Sliding Window topics | 19 (all published) + 2 references |
| Prefix Sum topics | 19 (all published) + 2 references |
| Linked Lists topics | 31 (all published) + 2 references |
| Stack and Queue topics | 31 (all published) + 2 references |
| Recursion and Backtracking topics | 28 (all published) + 1 reference |
| Binary Trees topics | 26 (all published) + 1 reference |
| Binary Search Trees topics | 17 (all published) + 1 reference |
| Heap and Priority Queue topics | 17 (all published) + 1 reference |
| Greedy Algorithms topics | 20 (all published) + 1 reference |
| Graphs topics | 39 (all published) + 1 reference |
| Dynamic Programming topics | 51 (all published) + 1 reference |
| Bit Manipulation topics | 19 (all published) + 1 reference |
| Mathematics and Number Theory topics | 16 (all published) + 1 reference |
| Matrix topics | 15 (all published) + 1 reference |
| Trie topics | 11 (all published) + 1 reference |
| Advanced Data Structures topics | 23 (all published) + 2 references |
| Markdown files | 1316 |
| Published learning articles | 1204 |
| Pending topics/exercises (no separate supplied answer) | 0 |
| Source references | 112 (111 published + 1 owner-only draft incomplete opening excerpt) |
| Preparation scope (learning topics, excludes references) | 1204 |
| Published availability | 1204 / 1204 = 100% (preparation, not personal completion) |
| Registry entities after import | 1384 (68 containers + 1316 articles/references), 0 validation errors |

The original supplied source begins midway through Exception Handling. Java Fundamentals has 11
published topics (the 10-topic roadmap plus a module-wide practice article), Control Flow has 27 published lessons, Basic Java Programming Questions has
27 published lessons, Pattern Programming has 22 published lessons, Methods has 14 published lessons,
Object-Oriented Programming has 26 published lessons and Strings has 11 published lessons. Modules 8–12
retain their original bulk-import files and IDs and now include 14, 27, 15, 17 and 21 additional published
supplement lessons respectively. DSA Part 2 Modules 1–4 also retain their original bulk-import files and
IDs and now include 9, 27, 18 and 17 additional published supplement lessons respectively; DSA Part 2
Modules 5–7 retain their original bulk-import files and IDs and add 17, 13 and 13 published supplement
lessons respectively. DSA Part 2 Modules 8–23 retain their original bulk-import files and IDs and add
126 published supplement lessons (7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6, 6, 5, 3 and 13; the final
module batch includes the placement priority order, pattern-recognition cheat sheet and standard
coding-lesson format).
Interactive widgets/quizzes were pasted as static text; hidden
answers, chart geometry and widget behaviour are not recoverable, and claims such as "20 MCQs" are source
claims, not proof all questions were supplied. Imported Java/SQL/Spring snippets are supplied educational
examples and have not been individually compiled or executed. No PDF was attached and no 950-question
target was fabricated.

### Authoring and publishing

Skill/part/module generators default to drafts; `create-article` creates a **pending** article with an
empty body. Set `published: true` on containers and use authoritative `contentStatus: "published"` plus
a real Markdown body on articles, keep permanent IDs unchanged, and validate:

```powershell
npm.cmd run content:create-skill -- --id my-course --title "My Course"
npm.cmd run content:create-part -- --skill my-course --id core --title "Core"
npm.cmd run content:create-module -- --part core --id first-module --title "First Module"
npm.cmd run content:create-article -- --module first-module --id first-article --title "First Article"
npm.cmd run content:validate
npm.cmd run content:report
npm.cmd run content:java-report -- --write-doc
```

To publish an existing pending Java topic, follow
[`docs/adding-learning-answers.md`](./docs/adding-learning-answers.md): locate its permanent ID/path from
`/admin/content`, preserve `schemaVersion`, `id`, parent, title, slug and order, supply the complete answer,
validate, then reload the tracker. Never create a duplicate topic for an existing pending item.

Read [content architecture](docs/content-architecture.md), [authoring guide](docs/content-authoring.md),
[authoring rules](docs/content-authoring-rules.md), [schema and API](docs/content-schema.md),
[verification and benchmarks](docs/content-testing.md), and [Java import audit](docs/java-material-import.md).

### What remains pending from the broader hybrid plan

The foundation is **not** all of the requested Phases 15–25. Completed since the import: file-article
Done/Favorite/notes/revision controls in the course reader, merged Progress/Favorites/Revision/Search and
backup support, generated table of contents, reading progress and dedicated automated tests. Still
pending or partial:

- mixed-source CRUD/recovery, external MongoDB parent existence checks and orphan recovery;
- pagination beyond current caps and richer ranked search/highlighting;
- local asset handling, richer YAML, aliases/friendly slugs, syntax highlighting, mathematics, diagrams,
  reading settings and focus mode;
- complete-part/mixed-source exports, desktop viewer verification and expanded backup reference recovery;
- incremental filesystem watcher or push refresh (currently request-driven with a two-second refresh window);
- browser verification of the content/Java walkthroughs and all earlier B19–B49 checks.

See [`PROGRESS.md`](./PROGRESS.md) for the exact partial/pending status and verification details.

---

## 22. Production deployment

Production scaffolding ships with the repo:

- `docker-compose.yml` - MongoDB + API + nginx-served client (open `http://localhost:8080`).
- `server/Dockerfile`, `client/Dockerfile`, `client/nginx.conf` - multi-stage images with health checks.
- `server/.env.production.example`, `client/.env.production.example` - copy and fill; real `.env` files stay git-ignored.
- `ecosystem.config.cjs` - PM2 path for a native install.
- `.github/workflows/ci.yml` - tests, content validation and client build on every push.

Quick Docker start:

```powershell
Copy-Item server\.env.production.example server\.env   # fill JWT_SECRET and owner values
docker compose up --build -d
docker compose exec server node scripts/create-owner.js
```

Full instructions, HTTPS/proxy notes, upgrades, backups and the security checklist are in
[`docs/deployment.md`](./docs/deployment.md).

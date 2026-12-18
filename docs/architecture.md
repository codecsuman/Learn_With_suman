# Architecture — Personal MERN LMS

## 1. High-level shape

```
┌─────────────────────────────┐        ┌──────────────────────────────┐
│ Browser (Chrome/Edge)       │        │ Windows 10 machine           │
│                             │        │                              │
│ React 18 + Vite dev server  │  HTTP  │ Express 4 API                │
│ http://127.0.0.1:5173  ─────┼───────▶│ http://127.0.0.1:5000/api    │
│  • Axios client             │  JSON  │  • routes → controllers      │
│  • React Router             │        │  • services (export/backup)  │
│  • DOMPurify render         │        │  • Mongoose models           │
└─────────────────────────────┘        └──────────────┬───────────────┘
                                                      │ mongodb://127.0.0.1:27017/lms
                                                      ▼
                                       ┌──────────────────────────────┐
                                       │ MongoDB 6+ (local service)   │
                                       │  lms       ← real data       │
                                       │  lms_test  ← automated tests │
                                       └──────────────────────────────┘
```

Both servers bind to **loopback only** in development. Nothing listens on a public interface by
default; in production the API runs inside a container (`HOST=0.0.0.0`) behind the nginx client
container, with TLS terminated in front. See [`deployment.md`](./deployment.md).

## 2. Why this architecture

- **One source of truth per content kind.** MongoDB holds website-created content, owners and study
  state; the Markdown/JSON course registry on disk under `server/content/courses/` holds code-course
  content. The API never caches content, so a successful write is immediately visible on the next fetch.
  No client-side content cache is treated as authoritative.
- **Separated export logic.** PDF/DOCX/PPTX generation lives in `server/src/services/`, not in controllers,
  so the same ordered content loader serves all three formats.
- **Thin controllers.** Controllers validate input and shape responses; Mongoose models own invariants;
  services own multi-step work.
- **Read/write split.** Public reads need no session. Every write landed in Phase 3 behind owner
  authentication and is guarded by `requireOwner` + the trusted-origin check. There has never been a
  "temporary unauthenticated write".

## 3. Repository layout

```
Learn_With_Suman/
├─ package.json               # convenience scripts (no deps)
├─ README.md
├─ PROGRESS.md
├─ .gitignore
├─ docs/                      # this documentation set
├─ server/
│  ├─ .env.example
│  ├─ package.json
│  ├─ scripts/seed-sample.js  # idempotent upserts for local demo data
│  ├─ src/
│  │  ├─ index.js             # boot: env, db, listen(loopback)
│  │  ├─ app.js               # express app, middleware, routers
│  │  ├─ config/{env.js,db.js}
│  │  ├─ models/{Skill,Module,Question,StudyState}.js
│  │  ├─ routes/{health,skills,modules,questions}.js
│  │  ├─ controllers/*.js
│  │  ├─ middleware/{asyncHandler,errorHandler,notFound}.js
│  │  └─ utils/{serialize,normalize}.js
│  └─ tests/                  # node:test + supertest, lms_test only
└─ client/
   ├─ .env.example
   ├─ vite.config.js
   ├─ tailwind.config.js
   └─ src/
      ├─ main.jsx, App.jsx
      ├─ api/{client.js,lms.js}
      ├─ context/ThemeContext.jsx
      ├─ components/*
      ├─ layouts/AppShell.jsx
      ├─ pages/{HomePage,SkillPage,ModulePage,QuestionPage,NotFoundPage}.jsx
      ├─ routes/AppRoutes.jsx
      ├─ styles/index.css
      └─ utilities/*
```

## 4. Request lifecycle

1. React route renders a page component.
2. Page calls `useApiResource(fetcher)` which sets `loading`, aborts any in-flight duplicate, and stores
   `data | error`.
3. Axios (`api/client.js`) adds `baseURL` from `VITE_API_URL` and `withCredentials: true` (cookies for
   Phase 2), and normalises failures to `{ message, status, code }`.
4. Express: `helmet` → `cors` (allow-list) → `express.json({limit:'2mb'})` → route → controller →
   Mongoose → serialiser → `{ data }`.
5. Errors flow to `errorHandler`, which maps known errors (validation, duplicate key, not-found, auth) to
   stable `{ error: { code, message } }` payloads and logs server-side detail.

## 5. Data flow rules

- Parent filters are **indexed** (`skillId`, `moduleId`).
- Lists sort by `order` ascending, `_id` ascending as a stable tie-breaker.
- Counts (modules per skill, questions per module) are computed with a single `$lookup`/`$group`
  aggregation per request — no per-row queries.
- Deleting a skill/module is blocked while it has children — the API returns `409 HAS_CHILDREN` with the
  blocking count and changes nothing. Deleting a question also deletes only its own `studystates` rows.
- Study data is keyed by `(ownerId, questionId)` and is never exposed on public read endpoints.

## 6. Authentication design (Phase 2)

- `POST /api/auth/login` → verifies `bcrypt` hash → signs a 12-hour JWT → sets `lms_session` cookie
  (`HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` off on localhost HTTP).
- `GET /api/auth/me` → `{ data: { owner: { username } } }` or `401`.
- `POST /api/auth/logout` → clears cookie.
- `requireOwner` middleware guards every write route and every private study route.
- `requireTrustedOrigin` middleware checks `Origin`/`Referer` against `ALLOWED_ORIGINS` for state-changing
  methods (CSRF defence in depth alongside `SameSite`).
- The JWT secret lives only in `server/.env`. The client never sees it.

## 6b. Content write pipeline (Phase 3 — implemented)

```
client/src/api/admin.js  →  POST/PATCH/DELETE/reorder
        │  (cookie + JSON, Content-Type set, trusted Origin)
        ▼
routes/{skills,modules,questions}.js
        │  requireOwner (401) → global requireTrustedOrigin (403)
        ▼
controllers/*Controller.js
        │  isObjectId → validation → duplicate/parent checks → sanitise answer
        ▼
utils/contentHelpers.js + services/answerSanitizer.js
        │  trim/normalise, field errors, 409 DUPLICATE / HAS_CHILDREN, 400 INVALID_ORDER
        ▼
Mongoose models (unique indexes as the last line of defence)
        │
        ▼
{ data: { … } }  or  { error: { code, message, details } }
```

- Creation without `order` appends after the last sibling; reorder is an explicit full-sibling-set write.
- Controllers return the affected record(s) plus parent context where the editor needs it (question writes
  return `{ question, module, skill }`).
- The client never mutates its cached list after a write: it calls `reload()` so the server stays the only
  source of truth.
- Sanitisation runs on every answer write, not only on first insert, so editing an old record cleans it.

## 6c. Search pipeline (Phase 4 — implemented)

```
GET /api/search?q=&skillId=&moduleId=
        │
        ▼
controllers/searchController.js
        │  validate q (1–200), ids; resolve skill/module filters (404/400)
        ▼
Question.find({ title|tags|answer: /first-term/i, moduleId? })
        │  cheap narrowing query — markup may match here
        ▼
services/searchService.js
        │  HTML → plain text, decode entities, all terms must appear,
        │  score (title 8 / tags 4 / answer 2 + phrase bonus), snippet ±90 chars
        ▼
sort by score → updatedAt → title, cap 50, load module/skill names
        │
        ▼
{ query, terms, filters, total, limit, truncated, results[] }
```

- The response never contains stored answer HTML, only plain-text snippets and the question id.
- No schema or index change was needed; the existing `question_search` text index is left in place for a
  future ranked implementation.
- The browser debounces input by 300 ms and aborts stale requests; the server stays stateless.

## 7. Export architecture (Phase 5 — implemented)

```
GET /api/exports/:scope/:id?format=pdf|docx|pptx
        │
        ▼
controllers/exportController.js  (validate scope/format/id, pick renderer, safe filename)
        │
        ▼
services/export/contentLoader.js  →  { scope, title, subtitle, generatedAt, sections[] }  (ordered; never reads StudyState or Owner)
        │
        ├─ services/export/pdfRenderer.js   (puppeteer-core + local Chrome/Edge print HTML; PDFKit fallback)
        ├─ services/export/docxRenderer.js  (docx: headings, paragraphs, lists, tables, code)
        └─ services/export/pptxRenderer.js  (pptxgenjs: cover, one question per slide, labelled continuation slides)
        │
        ▼
response: Content-Type + Content-Disposition: attachment; filename="learn-with-suman-<scope>-<slug>-<date>.<ext>"
```

- `services/export/htmlBlocks.js` turns sanitised answer HTML into a shared block list (headings, paragraphs,
  lists, tables, code) so all three renderers agree on content and order.
- Remote resource loading is disabled during export (no external fonts/images), so export works offline
  when a local browser is present; the PDFKit fallback needs no browser.
- Errors are detected before a file is generated: `UNSUPPORTED_SCOPE`, `UNSUPPORTED_FORMAT`, `INVALID_ID`,
  `NOT_FOUND` (`400`/`404`). Empty modules still produce a valid file.
- The client `ExportMenu` links straight to the endpoint, so the browser handles the download. Notes,
  progress, favourites and revision history are never loaded.

## 8. Backup architecture (Phase 7 — implemented)

- `services/backupService.js` — `buildBackup(ownerId)` produces a versioned JSON document
  (`format`, `schemaVersion: 1`, `appVersion`, `exportedAt`, `counts`, `data: { skills, modules, questions,
  studyStates }`) with ids, parents, order, types, tags and the owner's study state. No `owners` rows,
  password hashes, tokens or env values are included.
- `validateBackup(payload)` never writes and collects **all** errors: wrong format/version, missing arrays,
  invalid/duplicate ids, invalid fields, broken references and orphan records. The controller adds
  `destination` counts and `replaceRequired`.
- `restoreBackupFile` requires `confirm === "REPLACE"`, validates again, writes a
  `pre-restore-<timestamp>.json` safety snapshot to `BACKUP_DIR` (default `server/backups/`, git-ignored)
  **before** clearing anything, then clears and inserts parents → children with original ids preserved and
  answers re-sanitised. On a mid-insert error it clears and re-inserts the previous snapshot (best effort;
  no multi-document transactions are assumed on a single-node local MongoDB).
- `/admin/backup` drives download, file selection (25 MB cap), dry-run validation, typed `REPLACE`
  confirmation and the result report (including the safety-snapshot path).

## 8b. Study-state architecture (Phases 8–11 — implemented)

```
client StudyProvider (only when an owner is signed in)
   ├─ GET /api/study/progress        → aggregate bars / done markers / favourite ids
   ├─ PUT /api/study/:id/progress    → $set { done }
   ├─ PUT /api/study/:id/favorite    → $set { favorite }
   ├─ PUT /api/study/:id/note        → $set { note }            (NoteEditor, 800 ms debounced, serialised)
   └─ PUT /api/study/:id/revision    → $set { revisionResult, lastReviewedAt }
                                        GET /api/study/revision?scope=review|all&skillId=&moduleId=
```

- `/api/study/*` is entirely owner-only (`requireOwner`); the owner id always comes from the session.
- Every write is a field-scoped upsert (`$set` its own field only, `$setOnInsert` owner/question) so the
  four study features cannot overwrite each other.
- Writes are server-first: the client awaits the save, then calls `refresh()` and bumps `favoriteTick` so
  lists re-fetch. Failed saves surface an error and leave the previous state.
- Notes stay in `studystates` only; no public read, search/favourites snippet, export or module-content
  response reads them.

## 8c. Bulk import pipeline (Phase 12 — implemented)

```
POST /api/import/preview | /commit   (owner only)
        │
        ▼
controllers/importController.js  (validate destination skill/module pair, format, content shape)
        │
        ▼
services/importService.js
   ├─ json      → array or { questions: [...] }
   ├─ markdown  → split on ## outside fenced code → marked → sanitise-html
   └─ text      → split on --- lines → first line title, rest answer
        │  per-row validation, duplicate detection (existing module titles + in-file), summary
        ▼
preview: rows[] with status new|duplicate|error   (never writes)
commit:  requires confirm: true, revalidates, insertMany(new rows, order = max+1…), report created/skipped/failed
```

- Limits: 500 rows and 500 000 characters per request; each row is capped by the 300 000-character answer
  limit.
- Commit is idempotent because a retry re-runs duplicate detection and skips everything already created.
- The admin `/admin/import` page shows format help, destination selects, a preview table and the final
  report.

## 8d. Prompt library pipeline (Phase 13 — implemented)

```
GET /api/prompts?q=&tag=   (public read, no session, no study state)
        │
        ▼
controllers/promptController.js   (validate single q/tag; normalise; length limits)
        │
        ▼
Module.find({ type: 'prompt' })          → module order + skill context
Question.find({ moduleId: { $in } })     → order by module order, then item order
        │
        ├─ q → all whitespace terms must appear in the title (case-insensitive)
        ├─ tag facet: counts per tag over the q-filtered set (selected tag not applied)
        ├─ tag → exact lower-case tag filter
        └─ cap results at 200, keep real total + truncated flag
        │
        ▼
services/promptService.js answerToCopyText(html)   (server-built plainText)
   ├─ paragraphs/headings/blockquote → blank-line-separated blocks
   ├─ <br> → newline; <li> → "- item"; table rows → "cell | cell"; <hr> → ---
   ├─ entities decoded; placeholders such as {{topic}} left untouched
   └─ <pre><code> inner text kept byte-for-byte (newlines, indentation, fences)
```

- `GET /api/modules/:id/content` exposes the same `plainText` for prompt cards in module pages.
- The client never derives copy text from the rendered DOM (`innerText`), because the answer renderer
  adds viewer chrome (code-block Copy buttons, language labels). `PromptCard` copies `plainText` verbatim,
  so the clipboard equals the server-tested string.
- `/prompts` (`PromptLibraryPage.jsx`) keeps `q` and `tag` in the URL (replace), debounces the title input
  300 ms, applies tag chips immediately, and shows honest loading / error+Retry / empty / no-match states.
  Clearing `q` and `tag` restores the full library.
- Backups include each question's stored `answer` HTML unchanged, so original prompt source survives a
  backup/restore round trip (asserted in the Phase 14 release suite).

## 9. Failure modes and handling

| Failure | Behaviour |
| --- | --- |
| MongoDB down | `/api/health` returns `503` with `db.state`; list routes return `503` with a clear message; UI shows error + Retry |
| API down | Axios network error → UI error state with the attempted URL and Retry |
| Unknown ID | `404 { error.code: "NOT_FOUND" }`; UI shows "This lesson no longer exists" + back link |
| Duplicate skill/module | `409 { error.code: "DUPLICATE" }`; the form shows the field message |
| Delete with children | `409 { error.code: "HAS_CHILDREN" }` (blocking count in `details`); nothing is deleted |
| Invalid reorder payload | `400 { error.code: "INVALID_ORDER" }`; order is left untouched |
| Expired session | `401`; the UI redirects to `/admin/login` (unsaved editor text is lost — known limit) |
| Bad export input | `400`/`422` before any file is generated |

## 10. Environment and ports

| Thing | Value |
| --- | --- |
| API | `http://127.0.0.1:5000/api` (`HOST=127.0.0.1`, `PORT=5000`) |
| Vite | `http://127.0.0.1:5173` (`server.host: '127.0.0.1'`) |
| MongoDB | `mongodb://127.0.0.1:27017/lms` |
| Test DB | `mongodb://127.0.0.1:27017/lms_test` |
| CORS allow-list | `http://localhost:5173`, `http://127.0.0.1:5173` |

## 11. Deliberate constraints

- No server-side rendering, no state library, no GraphQL — the app is small and local.
- No client-side persistence of content (only theme choice and, later, draft warnings).
- No AI provider calls. "AI-free" is a product requirement, not a limitation.


## Hybrid content extension

See [content architecture](content-architecture.md) and [content schema/API](content-schema.md) for additive file content support and explicit integration limitations. Existing MongoDB models and indexes have not been migrated.

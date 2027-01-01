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
default. Production can run as Vercel (client) + Render (API) + MongoDB Atlas, or as a container stack
with nginx serving the client and the API bound to `HOST=0.0.0.0` (TLS terminated in front), or as a
native PM2 service. See [`deployment.md`](./deployment.md).

## 2. Why this architecture

- **One source of truth per content kind.** MongoDB holds website-created content, owners/registered
  learners, account profiles/preferences/avatars (`AccountPreference`, `AccountAvatar` plus profile fields
  on `Owner`/`User`), owner and learner study state (including `ContentStudyState` for file articles) and
  anonymous guest checkbox state (`GuestStudyState` / `GuestContentStudyState`); the Markdown/JSON course
  registry on disk under `server/content/courses/` holds code-course content. Website writes are
  immediately visible on the next fetch; the file registry rescans on demand at most once per two seconds
  (mtime/size cache) and returns published-only data publicly, with owner-only draft/report reads. No
  client-side content cache is treated as authoritative. Account preferences are cached on-device only as
  a validated copy of the server document (with explicit conflict resolution); background identifiers and
  validation rules are shared ESM modules in `shared/` imported by both client and server.
- **Separated export logic.** PDF/DOCX/PPTX generation lives in `server/src/services/`, not in controllers,
  so the same ordered content loader serves all three formats.
- **Thin controllers.** Controllers validate input and shape responses; Mongoose models own invariants;
  services own multi-step work.
- **Read/write split.** Public reads need no session. Every database content write, admin/backup/import
  write and owner-only report requires `requireOwner`; private study writes (favourites, notes, revision,
  note boards) and all `/api/account/*` profile/preferences/avatar/security/export routes accept an account
  session via `requireAccount` (owner **or** registered learner); checkbox-only progress writes accept an
  account session or a valid signed `lms_guest` cookie via `requireLearner`. All state-changing methods
  pass the trusted-origin check. File courses have no generic file-write API (authored on disk and read
  through the registry). There has never been a "temporary unauthenticated write": `POST
  /api/study/guest/session` only bootstraps a signed anonymous browser cookie and writes no study data.
  Account-bound client calls also carry `X-LWS-Account` as a stale-tab/account-switch guard (server returns
  `409 ACCOUNT_CHANGED` on mismatch) and `/api/account/*` always returns `Cache-Control: private, no-store`.

## 3. Repository layout

```
Learn_With_Suman/
├─ package.json               # convenience scripts (prod:check, test:server/test:client, content tools)
├─ README.md, PROGRESS.md, LMS_Agent_Guide.md, THEME_AND_LAYOUT_README.md,
│  PROJECT_STRUCTURE.md, PROJECT_LOGIC.md, CSS_STRUCTURE.md
├─ .gitignore, .dockerignore  # ignores .env*, backups, build outputs/logs; trims Docker contexts
├─ .github/workflows/         # CI (server validate/test + client test/build) and publish workflow
├─ docker-compose.yml         # local Mongo + API + nginx client stack (root build contexts)
├─ docker-compose.prod.yml    # Atlas + API + nginx client stack (needs ignored server/.env.production)
├─ ecosystem.config.cjs       # PM2 process definition
├─ shared/                    # ESM modules imported by client + server
│  ├─ backgrounds.js          # preset/effect/position/direction IDs + page default triples (no colours)
│  └─ preferences.js          # default/validation contract for the preference document
├─ docs/                      # documentation set (+ retained docs/sources manifests)
├─ server/
│  ├─ .env.example, .env.production.example   # placeholders only
│  ├─ package.json
│  ├─ content/                # file-backed Java/DSA course (Markdown + JSON) + templates
│  ├─ scripts/                # owner:create, seed, content create/validate/report/benchmark/browser helpers
│  ├─ src/
│  │  ├─ index.js, app.js     # boot and Express middleware/routes
│  │  ├─ config/{env.js,db.js}
│  │  ├─ content/{contentRegistry,contentSchema,contentTracker}.js
│  │  ├─ models/{Owner,User,accountFields,AccountPreference,AccountAvatar,Skill,Module,Question,StudyState,ContentStudyState,GuestStudyState,GuestContentStudyState,NoteBoard}.js
│  │  ├─ routes/              # health, auth, account, admin, skills, modules, questions, search, prompts,
│  │  │                       # exports, backup, study, import, content
│  │  ├─ controllers/*.js, services/*.js, middleware/*.js, utils/*.js
│  │  ├─ services/            # auth/password/avatar/export/search/study/content/backup/import helpers
│  │  └─ services/export/     # shared loader/HTML blocks + pdf/docx/pptx renderers
│  └─ tests/                  # 35 node:test files: 58 suites / 282 tests, lms_test only
└─ client/
   ├─ .env.example, .env.production.example
   ├─ vite.config.js, playwright.config.js, tailwind.config.js
   ├─ tests/                  # 67 client tests + frozen light-theme fixture
   ├─ e2e/                    # Playwright specs (account-settings, background-contrast, layout, responsive…)
   └─ src/
      ├─ main.jsx, App.jsx
      ├─ api/                 # client, lms, content, auth, account, admin
      ├─ context/             # Auth, Skills, Study, Theme, Preferences
      ├─ components/          # shared UI, readers, editor, study controls, course components, ResizableSplit,
      │                       # AccountMenu, PageColorPicker, profile/ProfileAvatar
      ├─ layouts/             # AppShell, AdminShell
      ├─ pages/               # learner pages (incl. ProfilePage, SettingsPage) + admin/ screens
      ├─ routes/AppRoutes.jsx
      ├─ config/              # 25 page identities, topics, module palette, statuses, difficulty
      ├─ styles/              # 21 imported files: tokens, themes (palette/background-palette/light/dark),
      │                       # pages/identities + background presets/defaults, layouts/background-effects,
      │                       # components/settings, feature CSS
      └─ utilities/           # highlightCode, themeStorage, preferencesStorage, usePageBackground, resizableLayout, hooks
```

## 4. Request lifecycle

1. React route renders a page component.
2. Page calls `useApiResource(fetcher)` which sets `loading`, aborts any in-flight duplicate, clears
   previous data when dependency values change (keeping it for same-key retries/reloads), and stores
   `data | error`.
3. Axios (`api/client.js`) resolves `baseURL` via `utilities/apiBase.js` (same-origin `/api` on HTTPS,
   loopback alignment for local dev) and sets `withCredentials: true` (cookies for Phase 2), normalising
   failures to `{ message, status, code }`. Signed-in clients set the `X-LWS-Account: <kind>:<id>` default
   header. `401` on protected calls emits `lms:unauthorized`; `409 ACCOUNT_CHANGED` emits
   `lms:account-changed` so `AuthProvider` drops stale state and re-checks the session.
4. Express: `helmet` → `cors` (allow-list) → `express.json({limit:'2mb'})` (raw 2 MB body for avatar
   `PUT`) → trusted-origin check → route → middleware (`requireOwner`/`requireAccount`/`requireLearner`,
   account binding/sessionVersion check, no-store cache header) → controller → Mongoose → serialiser →
   `{ data }`.
5. Errors flow to `errorHandler`, which maps known errors (validation, duplicate key, not-found, auth,
   account conflict/preference conflict/rate limit) to stable `{ error: { code, message } }` payloads and
   logs server-side detail.

## 5. UI layout note (current)

- Course overview, article reader and module index use one shared resizable split layout (`ResizableSplit.jsx`) with a validated persisted width (`resizableLayout.js`, localStorage key `lws-split-width`, 260–480px; default 272px). The visible sticky separator supports pointer drag, keyboard resizing and double-click reset; mobile stacks the panels below 640px.
- This keeps syllabus/index and content visible together on desktop while stacking on small screens.
- `AppShell`/`AdminShell` set `data-page` for all 25 route identities and spread `usePageBackground(page)` renderer attributes (`data-bg*`, intensity variables). `ThemeProvider` resolves selected `light|dark|system` to `.dark`; `PreferencesProvider` applies root typography/reading/density/motion/decoration attributes and syncs account preferences.
- `/profile` and `/settings/:section?` are private learner routes under `RequireAccount` + `AppShell`; `/admin/profile` and `/admin/settings/:section?` are owner routes under `RequireOwner` + `AdminShell`. Both reuse `ProfilePage`/`SettingsPage`. `AccountMenu` lives in sidebar and mobile header; `PageColorPicker` gives immediate per-page background selection.

## 6. Data flow rules

- Parent filters are **indexed** (`skillId`, `moduleId`).
- Lists sort by `order` ascending, `_id` ascending as a stable tie-breaker.
- Counts (modules per skill, questions per module) are computed with a single `$lookup`/`$group`
  aggregation per request — no per-row queries.
- Deleting a skill/module is blocked while it has children — the API returns `409 HAS_CHILDREN` with the
  blocking count and changes nothing. Admin delete buttons are disabled while the row reports children;
  a stale child race closes the dialog, shows the page alert and reloads counts. Deleting a question also
  deletes only its own `studystates`, `gueststudystates` and `noteboards` rows keyed by the question id.
- Course overview/syllabus helpers in `contentTree.js` count module topics through `group` containers and
  treat a matching search container as revealing its subtree while keeping matching descendants' ancestors
  visible; overview modules with no parent part appear under `Other modules` when parts exist.
- Owner/learner database study data is keyed by `(ownerId, questionId)` in `studystates`; file-article study
  data is keyed by `(ownerId, contentId)` in `contentstudystates`. Anonymous guest checkbox rows live in
  `gueststudystates` and `guestcontentstudystates` keyed by the signed cookie's `guestId` and store only
  `done`; none of these collections is exposed on public read endpoints or in owner backups.
- Account preferences live in `accountpreferences`, unique on `(accountKind, accountId)`, with a validated
  `preferences` document and optimistic `revision` (compare-and-swap on update, `409 PREFERENCE_CONFLICT`
  on stale writes). Avatars live separately in `accountavatars`, unique on the same account scope, with
  binary `bytes` excluded by default and only private/no-store authenticated reads. `Owner`/`User` carry
  additive `profile.*`, `sessionVersion`, `avatarPresent` and `avatarVersion` fields.
- The file registry is additive and read-only over HTTP; website-created MongoDB content remains editable
  through the Phase 3 admin APIs.

## 6. Authentication design (Phase 2 + learner accounts)

- `POST /api/auth/login` → normalises the username, verifies the `bcrypt` hash against the owner document
  first and then a registered learner, signs a 12-hour JWT carrying `kind: "owner" | "user"` plus
  `sv` (`sessionVersion`) and sets the `lms_session` cookie (`HttpOnly`, `SameSite=Lax`, `Path=/`,
  `Secure` in production HTTPS). The 401 message is identical for unknown usernames and wrong passwords,
  whatever the account kind.
- `POST /api/auth/register` → optional public sign-up: validates (username 3–60, password 8–72 UTF-8 bytes,
  `displayName` ≤ 80), rejects owner usernames with `409 USERNAME_TAKEN`, creates a `users` document, sets
  the same cookie and answers `201 { account, user }`. Rate-limited 10 attempts / hour / IP, counted
  before validation including successful sign-ups.
- `GET /api/auth/me` → `{ data: { account, owner } }` or `{ data: { account, user } }`, or `401`; the
  display name comes from the signed-in database document (`OWNER_DISPLAY_NAME` at creation/update for
  the owner). The login page username placeholder is only a deployment hint, not an authentication rule.
- `POST /api/auth/logout` → clears cookie.
- `requireOwner` middleware guards database content writes, admin routes (`/api/admin/*` including
  `/api/admin/users*`), backups, imports, `/api/content/owner*` and `/api/content/report`; it rejects
  `kind: "user"` tokens, checks `sv` against the owner's `sessionVersion`, enforces `X-LWS-Account`
  binding, and sets `req.owner`, so learners and stale sessions never reach the admin studio.
- `requireAccount` accepts an owner **or** learner session for private study routes (favourites, notes,
  revision, note boards), `/api/auth/me` and every `/api/account/*` route; it checks the token `sv`
  against the account's `sessionVersion`, enforces the account binding header and sets `req.account`.
- `requireLearner` resolves an account cookie (owner wins over learner) or a
  signed `lms_guest` cookie for checkbox progress routes; guest tokens placed in `lms_session` are
  rejected by all three middlewares.
- `requireTrustedOrigin` middleware checks `Origin`/`Referer` against `ALLOWED_ORIGINS` for state-changing
  methods (CSRF defence in depth alongside `SameSite`).
- The JWT secret lives only in ignored env files (`server/.env`, `server/.env.production`) or the
  deployment host's environment store, never in the client or Git. The single owner is created/updated by
  `npm --prefix server run owner:create` (env `OWNER_USERNAME`, `OWNER_PASSWORD`, optional
  `OWNER_DISPLAY_NAME`); it matches normalised username and refuses overwrite unless `-- --force`.
  Learners are only created by `POST /api/auth/register`.

## 6a. Account profile, preferences, avatar and background pipeline (implemented)

```
ProfilePage / SettingsPage / AccountMenu / PageColorPicker / AppShell
        │ authenticated axios + X-LWS-Account header
        ▼
routes/account.js → requireAccount (cookie/sessionVersion/account binding)
        │ → Cache-Control: private, no-store → sensitiveLimit on password/session/avatar writes
        ▼
accountController.js
        ├─ Owner/User profile fields (allow-list, length/URL validation)
        ├─ AccountPreference (shared validatePreferences, revision CAS 0→1 insert / findOneAndUpdate)
        ├─ AccountAvatar (raw 2 MB PNG/JPEG/WebP body → validateAvatar signature/dimensions → upsert bytes)
        ├─ password change / session revoke (current-password check, bcrypt hash CAS, ++sessionVersion, fresh cookie)
        ├─ stats (StudyState + ContentStudyState + NoteBoard + Question/contentRegistry labels)
        └─ export (personal profile/preferences/study rows/boards only)
```

Client side: `ThemeProvider` owns selected `light|dark|system` mode and resolved `.dark` class;
`AuthProvider` owns the session and sets/removes the `X-LWS-Account` header; `PreferencesProvider` hydrates
from `lws-preferences:v1:<identity>` (`localStorage` confirmed cache + per-tab `sessionStorage` dirty
draft) then the server, debounces saves 600 ms, tracks optimistic revision, presents explicit conflict
resolution on 409, applies theme silently and sets root preference attributes. `usePageBackground(page)`
maps the current account/device background override (or `shared/backgrounds.js` page default) to
`data-bg*` attributes and intensity CSS variables consumed by `background-effects.css`. `ProfileAvatar`
fetches the private avatar as a Blob URL with initials fallback. Shared validation/identifiers live in
`shared/preferences.js` and `shared/backgrounds.js` so client and server cannot drift.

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
  studyStates }`) with ids, parents, order, types, tags and the owner's study state. When file-article
  study state or owner sticky/side note boards exist it adds optional `data.contentStudyStates` /
  `counts.contentStudyStates` and `data.noteBoards` / `counts.noteBoards`; older backups without them
  remain valid. Note boards are validated by `services/noteBoardService.js` with the same rules and limits
  as the note-board API, and never include `ownerId`. No `owners` rows, password hashes, tokens or env
  values are included, and learner accounts' private rows are never exported.
- `validateBackup(payload)` never writes and collects **all** errors: wrong format/version, missing arrays,
  invalid/duplicate ids, invalid fields, broken references and orphan records; it validates optional
  `contentStudyStates` and `noteBoards` when present. The controller adds owner-scoped `destination` counts
  and `replaceRequired`.
- `restoreBackupFile` requires `confirm === "REPLACE"`, validates again, writes a
  `pre-restore-<timestamp>.json` safety snapshot to `BACKUP_DIR` (default `server/backups/`, git-ignored)
  **before** clearing anything, then replaces content (parents → children, original ids preserved,
  answers re-sanitised) plus only the restoring owner's `studyStates`, optional `contentStudyStates` and
  `noteBoards`; learner accounts keep their own private rows. On a mid-insert error it clears and
  re-inserts the previous content/owner snapshot (best effort; no multi-document transactions are assumed
  on a single-node local MongoDB).
- `/admin/backup` drives download, file selection (25 MB cap), dry-run validation, typed `REPLACE`
  confirmation and the result report (including the safety-snapshot path).

## 8b. Study-state architecture (Phases 8–11 — implemented)

```
client StudyProvider (account session or anonymous guest cookie via ensureGuestSession)
   ├─ GET /api/study/progress        → aggregate bars / done markers / favourite ids
   ├─ PUT /api/study/progress/bulk   → optimistic module/part checkboxes (account or guest)
   ├─ PUT /api/study/:id/progress    → $set { done } (guest rows deleted when false)
   ├─ PUT /api/study/:id/favorite    → $set { favorite }        (account: owner or learner)
   ├─ PUT /api/study/:id/note        → $set { note }            (account; NoteEditor, 800 ms debounced, serialised)
   ├─ PUT /api/study/:id/revision    → $set { revisionResult, lastReviewedAt } (account)
   │                                   GET /api/study/revision?scope=review|all&skillId=&moduleId= (account)
   └─ GET/PUT /api/study/boards/:kind/:topicId → NoteBoard per account (sticky/side notes)
```

- Checkbox progress routes accept `requireLearner` (owner, learner or signed guest); favourites, notes,
  revision and the sticky/side note boards accept `requireAccount` (owner or learner). Anonymous viewers
  keep their private notes in `sessionStorage` and never call the board/study-note routes. The identity
  always comes from the signed cookie, never from a request body.
- Owner database writes are field-scoped upserts (`$set` its own field only, `$setOnInsert` owner/question)
  so the four study features cannot overwrite each other. File-article study uses the same semantics over
  `ContentStudyState` via `/api/study/content/:contentId/{progress,favorite,note,revision}` for published
  `file:` articles; merged progress/favorites/revision/search include file results with `source`/`href`
  and `contentOverall`/`doneContentIds`/`favoriteContentIds`/`courses`/`parts`/`contentModules` rollups,
  excluding `role: reference` from progress/revision totals. Guest checkbox writes target
  `GuestStudyState` / `GuestContentStudyState` with `guestId` from the signed cookie; they store only
  `done` and delete the row when unchecked.
- Checkbox writes are optimistic in `StudyContext`: the controlled checkbox updates immediately, shows a
  saving indicator, and rolls back to the previous ids plus an error marker if the request fails.
  `favoriteTick` still tells account-only lists to re-fetch after favourite changes.
- Notes stay in `studystates`/`contentstudystates` only; no public read, search/favourites snippet, export
  or module-content response reads them. `/admin/learners` shows owner progress plus guest summaries and
  resets guest rows through owner-only `/api/admin/guests` endpoints.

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

## 8e. Hybrid file-course pipeline (implemented)

```
server/content/courses/*  (skill.json, part.json, module.json, article .md)
        │
        ▼
contentRegistry.js  → startup preload + watcher push refresh; lazy scan fallback ≤ once / 30s,
        │             mtime/size cache, schema validation, previous-valid fallback for bad edits,
        │             public published-only / owner drafts
        ▼
unifiedContentService.js → normalize MongoDB + file courses (skill → part → module → article/reference)
        │
        ├─ /api/content, /api/content/:id              (public published only)
        ├─ /api/content/owner, /owner/:id, /report     (owner only; report includes tracker/errors)
        ├─ merged /api/search, /api/study/* endpoints  (file IDs via source/href + owner/guest content study state)
        └─ /api/exports/:scope/:id                      (existing renderers for published file articles)
```

API responses of at least 1 KB are brotli/gzip compressed. Public content reads are revalidated via ETag
(`Cache-Control: public, max-age=0, must-revalidate`), owner content and report reads are `no-store`, and the
client `ContentProvider` prefetches and shares the public content list across learner pages (in-memory list +
bounded article cache, refreshed in the background when stale or when the tab regains focus/visibility).

The client renders `/courses`, the syllabus/article reader (sticky syllabus, TOC, reading progress,
syntax highlighting, study controls) and `/admin/content` (preparation tracker, validation errors, topic
filters, command snippets). File content is read-only over HTTP; no generic file-write API exists. See
[content-architecture.md](./content-architecture.md) for hierarchy, IDs and remaining integration limits.
Current registry validation is **1519 entities / 0 errors** across the Java course (6 parts, 61 modules,
1204 learning articles, 112 references), the standalone HTML course (5 parts, 20 modules, 26 learning
articles) and the CSS course (8 parts, 34 modules, 40 learning articles, all published): 137 JSON containers
and 1382 Markdown files, 1270 published learning articles, 112 Java references, 0 pending CSS topics. All CSS
phases, modules and lessons are public; owner routes remain for future unpublished additions and diagnostics.

## 8f. Frontend theme and background architecture (post-14 redesign + account feature)

- Five token layers: primitives (`themes/palette.css`: supplied L1–L4, reference D1–D4, `--dc-*` dark
  raw values, `--dk-*` page families/admin foundation; `themes/background-palette.css`: independent
  `--bg-*` background RGB colours), global themes (`themes/light.css` + `dark.css`), page identity
  (`pages/identities.css`: 25 page keys × `--pg*`-only blocks; dark blocks declare 16 `--pg*` roles via
  `var(--dk-* | --dc-*)`), semantic (`tokens.css`: status/topic/syntax/code), component shared values.
- Light mode surface/page tokens are frozen by `client/tests/fixtures/lightTheme.snapshot.json` +
  `lightThemeFreeze.test.js`; the four new page keys reuse existing light roles and are validated
  separately. Semantic tokens never depend on the current page; dark semantic/code values come from
  `--dc-*`; the page bridge remaps global surface roles only inside `.dark [data-page]`.
- Backgrounds are an independent renderer layered after identities/shell (`pages/background-presets.css`,
  `layouts/background-effects.css`, `pages/background-defaults.css`) owning only `--page-bg-*`/backdrop
  variables. Presets/page defaults come from `shared/backgrounds.js`; validation/caching from
  `shared/preferences.js` + `PreferencesContext`/`usePageBackground`. Card, dialog, editor, semantic and
  code surfaces stay independent. `themes/background-palette.css` holds 21 supplied dark RGB colours,
  neutral foundations and light ground/glow/end triples.
- Tailwind maps colours through space-separated RGB triplets and preserves `<alpha-value>`. JS/JSX have
  no colour literals, stylesheets add no new `!important`, and `index.html` + `themeStorage.js` preserve
  the `lms-theme` key (`light`/`dark`/`system`) and pre-paint class/color-scheme script; `ThemeContext`
  listens to OS `prefers-color-scheme` changes and bridges to preferences via `lms:theme-selected`.
- Settings typography/reading/density/motion/decoration preferences are root data attributes mapped by
  `components/settings.css` (21st stylesheet order includes components/responsive.css last).
- Tests (`pageThemes.test.js`, `backgroundPalette.test.js`, `preferences.test.js`,
  `themeStorage.test.js` etc.) check exact palettes, colour ownership, distinct learner/admin families,
  luminance hierarchy, blue-channel safeguard and computed WCAG contrast. Playwright + axe and
  `background-contrast.spec.js` cover Chromium rendering in both themes and over composited presets;
  Firefox/WebKit and physical devices remain unverified.

## 9. Failure modes and handling

| Failure | Behaviour |
| --- | --- |
| MongoDB down | `/api/health` returns `503` with `db.state`; list routes return `503` with a clear message; UI shows error + Retry |
| API down | Axios network error → UI error state with the attempted URL and Retry |
| Unknown ID | `404 { error.code: "NOT_FOUND" }`; UI shows "This lesson no longer exists" + back link |
| Duplicate skill/module | `409 { error.code: "DUPLICATE" }`; forms pre-check normalized duplicates with `utilities/validation.js` and disable submit, then show the server field message if still hit |
| Delete with children | UI disables Delete while child counts are known; server returns `409 { error.code: "HAS_CHILDREN" }` (blocking count in `details`) and nothing is deleted; a race closes the dialog, shows a page alert and reloads counts |
| Invalid reorder payload | `400 { error.code: "INVALID_ORDER" }`; order is left untouched |
| Expired/invalidated session | `401`; the UI drops stale account state and redirects to `/login` or `/admin/login` (unsaved editor text is lost — known limit) |
| Account switched in another tab | Protected account request with stale `X-LWS-Account` → `409 ACCOUNT_CHANGED`; client re-checks session and clears old identity caches |
| Stale preference write | `409 PREFERENCE_CONFLICT`; server row untouched; Settings offers Load server / Keep local / Retry |
| Invalid avatar | `400 INVALID_AVATAR` (or `413 PAYLOAD_TOO_LARGE` over 2 MB); stored avatar unchanged |
| Account sensitive-action abuse | `429 RATE_LIMITED` for password/session/avatar mutations over 15 requests / 15 min per account |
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
- No client-side persistence of content. Browser storage holds non-content UI/account state only:
  `lms-theme`, `lms-sidebar-collapsed`, `lws-split-width`, account/device preference caches
  (`lws-preferences:v1:*`) and per-tab dirty drafts; legacy picker keys are read without modification.
  Unsaved editor/profile guards keep text in memory.
- No AI provider calls. "AI-free" is a product requirement, not a limitation. No email/push delivery,
  device inventory, account deletion or platform-wide admin appearance tools exist (the UI says so honestly);
  avatar persistence/rendering uses only local binaries and CSS. No external service was added for accounts,
  themes or backgrounds.


## Hybrid content extension

See [content architecture](content-architecture.md) and [content schema/API](content-schema.md) for additive
file content support and explicit integration limitations. Existing content MongoDB models and indexes
have not been migrated; the later account feature adds only additive profile/sessionVersion/avatar metadata
and new collections with lazy rows. Automated verification on 2027-01-01: **282 server tests / 58 suites**,
**67 client tests**, **1519 entities / 0 errors** (1270 published learning articles: 1204 Java + 26 HTML +
40 CSS; 112 Java references; 0 pending), production build **1870 modules**, lint passed. Playwright
Chromium suite last passed **83/83** in one clean run (22.0 min) before the HTML/CSS content additions
(`account-settings.spec.js` and `background-contrast.spec.js` added to the prior 73-test baseline; see
[`PROGRESS.md`](../PROGRESS.md)). Physical-device, Firefox/WebKit and screen-reader QA remain pending.
The resize tests cover all three learner views, persistence, reset, keyboard, overflow and requested
viewport/sidebar combinations.

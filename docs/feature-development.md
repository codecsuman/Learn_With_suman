# Feature Development — 14 Phases + Post-14 Extensions

Status legend: ✅ done · 🟡 partial · ⬜ not started

| # | Feature | Status | Depends on |
| --- | --- | --- | --- |
| 1 | MERN setup, MongoDB connection, read API, React read UI | ✅ | — |
| 2 | Owner authentication + admin dashboard | ✅ | 1 |
| 3 | Content management + paste editor | ✅ | 2 |
| 4 | Learner experience + global search | ✅ | 3 |
| 5 | PDF / Word / PowerPoint export | ✅ | 3, 4 |
| 6 | Five module types | ✅ | 3 |
| 7 | Backup and restore | ✅ | 3 |
| 8 | Progress tracker | ✅ | 2, 3 |
| 9 | Favorites | ✅ | 2, 3 |
| 10 | My Notes with autosave | ✅ | 2, 3 |
| 11 | Revision mode | ✅ | 8 |
| 12 | Bulk JSON / Markdown import | ✅ | 3 |
| 13 | Prompt library | ✅ | 6 |
| 14 | Release checks and handoff | ✅ | all |

All 14 core phases are implemented and covered by automated tests against `lms_test`. The Phase 14
handoff ran **143 server tests**; the current repository has **282 server tests in 58 suites** plus
**67 client tests**, with `content:validate` at **1519 entities / 0 errors** and a passing
client production build (**1870 modules**). Playwright + axe cover Chromium at 320–3840 px in both
themes (**83 tests**, including profile/settings/account-menu flows and rendered background contrast;
**83/83 passed** in the last clean run, 22.0 min, recorded in `PROGRESS.md`), but physical devices, Firefox/WebKit, screen readers and the
older B19–B49 manual walkthroughs remain **unverified**; see `PROGRESS.md` and
`testing-and-qa-debugging.md`.

The per-phase sections below retain the original phase scope. Post-14 extensions are summarised next.

## Post-14 extensions (implemented)

| Area | Status | What shipped / evidence |
| --- | --- | --- |
| Hybrid file-course registry | ✅ | `server/content/courses/` holds the Java course (6 parts, 61 modules, 1204 published learning articles, 112 references), the standalone HTML course (5 parts, 20 modules, 26 published learning articles) and the CSS course (8 parts, 34 modules, 40 published lessons: all 8 phases public with 0 pending, including the final Phase 5–8 wrap-up). Unified `/api/content` reads, owner-only draft detail/report, Content Manager, syllabus/article reader and generated course-structure docs (`java-course-structure.md`, `html-course-structure.md`, `css-course-structure.md`). `content.phase16.test.js`, `contentMetadata.test.js`, `javaSkeleton.test.js`, `javaMaterialImport.test.js`, `javaAuthoredCompletion.test.js`, `htmlCourse.test.js`, `cssCourse.test.js`, `trackerTopics.test.js`, `moduleColors.test.js` cover the contract. Playwright covers the reader route in Chromium; real-device checks remain unverified. |
| Hybrid content study | ✅ | Owner-only done/favourite/note/revision state for file article IDs via `ContentStudyState`, merged progress/favorites/revision/search with database questions, and backward-compatible optional `contentStudyStates` in backup export/validate/restore. Covered by `contentStudy.phase17.test.js` (6 tests). |
| Code syntax highlighting | ✅ | Lazy `highlight.js` pipeline (`highlightCode.js`) for fenced Java/Spring/JS/Python/SQL etc., sanitised spans, dark compute/theme code palette, caching and unknown/plaintext handling. Client `highlightCode.test.js` (4 tests); manual visual/copy-check in browser pending. |
| Admin system status | ✅ | Owner-only `/api/admin/system` + `/admin/api` status screen showing runtime/database/content checks; `adminSystem.test.js` (2 tests); UI walkthrough unverified. |
| Charcoal dark theme redesign | ✅ automated; real-device QA unverified | Five-layer token system, light mode frozen by snapshot, centralized `--dc-*`/`--dk-*` primitives, 16-token dark `--pg*` blocks, distinct learner charcoal families, shared admin foundation, dark code palette, luminance hierarchy, blue-channel safeguard and computed WCAG contrast checks. **67 client tests** pass; Playwright + axe cover Chromium in both themes at 320–3840 px, including rendered background contrast. Physical devices, Firefox/WebKit and screen readers remain unverified. |
| Owner credentials / display name | ✅ | Ignored env files and owner documents updated to the configured username and `OWNER_DISPLAY_NAME`; login hint updated in ignored/current client code, `owner:create` stays generic and no-op when the same normalized username already exists. Login verifies against the database owner document; `/api/auth/me` returns `displayName`. Secrets are not stored in docs or `PROGRESS.md`; update Render dashboard `OWNER_*` variables before future `owner:create` runs. |
| Optional learner accounts | ✅ | Public `/login` page with sign-in/sign-up (`POST /api/auth/register`, 10/hour/IP, owner usernames blocked with `USERNAME_TAKEN`), dual `POST /api/auth/login` with `kind: "owner" \| "user"` tokens plus `sv` (`sessionVersion`), `requireAccount` for private study/account routes, `NoteBoard` collection for account sticky/side notes, viewer notes scoped to `sessionStorage` (with one-way session→server migration on sign-in), sidebar/mobile account controls, owner-only `/api/admin/users` review in `/admin/learners`. Covered by `userAccounts`, `userStudy`, `noteBoards`, `adminUsers` tests (43) plus updated client/Playwright suites; browsing never requires an account. |
| Resizable syllabus/index split panel (UI) | ✅ | Shared `ResizableSplit` component + `resizableLayout` utility + `.split-panel*` CSS for course overview, article reader and module index. Visible sticky handle supports mouse/touch/pen pointer drag, ArrowLeft/ArrowRight and Home/End, double-click reset, validated shared width (`lws-split-width`, 260–480px; default 272px), mobile stack below 640px, and responsive reader tools (right rail at 44rem, below article when narrower). The in-article sticky-note section is unchanged. Previous baseline verified 73/73 Playwright tests, 47/47 client tests, lint and production build; the current combined Chromium suite has **83 tests** and the current unit/API baseline is **67 client tests** / **282 server tests (58 suites)**. |
| Account profile, settings, preferences, avatars and personal export | ✅ automated; manual/device QA pending | Private `/profile`, `/settings/:section?`, `/admin/profile`, `/admin/settings/:section?`; `/api/account/*` profile/preferences/password/session-revoke/avatar/stats/export with `requireAccount`, `X-LWS-Account` binding (`409 ACCOUNT_CHANGED`), `Cache-Control: private, no-store`, `sessionVersion`, optimistic preference revisions/conflicts, server-validated ≤2 MB PNG/JPEG/WebP avatars (separate `accountavatars`), shared `shared/preferences.js` validation, account/device caches, per-tab drafts and account menus. Covered by server `accountSettings.test.js` (282 total/58 suites), 67 client tests and Playwright `account-settings.spec.js` (9 tests). Notifications and account deletion remain explicitly disabled; no email/push/device inventory. |
| System theme mode and independent page backgrounds | ✅ automated; manual/device QA pending | `lms-theme` supports `light`/`dark`/`system` with live `prefers-color-scheme`; `shared/backgrounds.js` defines presets/effects/position/direction/page defaults across 25 page identities; separate `background-palette.css`, `background-presets.css`, `background-defaults.css`, `background-effects.css` render backdrops without changing cards/semantic/code colours; settings preview/apply/reset, quick `PageColorPicker`, Neutral/Classic modes, legacy aliases and bounded typography/reading/density/motion/decoration attributes. Covered by `backgroundPalette.test.js`, `preferences.test.js`, Playwright `account-settings.spec.js` background flow and `background-contrast.spec.js` rendered contrast test. |

Production hosting (Vercel + Render + MongoDB Atlas), Docker/PM2 scripts and GitHub CI are also in place
outside the 14 phase rows. CI runs content validation, server tests, client tests and client build. The
latest live login was verified against production with the configured owner; the Vercel frontend still
needs a redeploy to pick up the latest hint/theme changes. Production browser checks on real devices
remain unverified (local Chromium automation passes).

---

## Phase 1 — Setup, database, read API, React read UI ✅

**Shipped**
- Express 4 API bound to `127.0.0.1:5000`, `helmet`, allow-listed CORS, request id, JSON limit 2 MB.
- Mongoose models `Skill`, `Module`, `Question`, `StudyState` with the indexes from `database.md`.
- `GET /api/health`, `/api/skills`, `/api/skills/:id`, `/api/modules`, `/api/modules/:id`,
  `/api/questions`, `/api/questions/:id`.
- React 18 + Vite + Tailwind app with `AppShell`, sidebar, mobile drawer, breadcrumbs, theme toggle.
- Pages: Home (skill cards + counts), Skill (module list), Module (question sidebar + answer pane),
  Question (deep link), 404.
- `useApiResource` hook with abort-on-unmount, loading/error/empty states and Retry; dependency changes clear previous data while same-key reloads keep it visible.
- `seed:sample` idempotent demo data script.
- `node:test` + `supertest` suite against `lms_test`.

**Deliberately not shipped yet**
- Any write endpoint (Phase 2 auth first, Phase 3 writes).
- Admin UI, search, export, study data UI.

**Acceptance** — see `project-requirements-document.md` §8.

---

## Phase 2 — Owner login and admin layout ✅

Shipped:

- `owners` collection; `npm --prefix server run owner:create` reads `OWNER_USERNAME` / `OWNER_PASSWORD` /
  optional `OWNER_DISPLAY_NAME` from the environment (`server/.env`, or env-file variables in
  deployment), writes a bcrypt cost-12 hash, never echoes the password, and refuses to overwrite an
  existing owner without `-- --force`. It matches the normalised username and does not rename an existing
  owner document; keep exactly one owner and back up before credential changes.
- Login/me/logout endpoints; 12 h JWT in the `lms_session` HttpOnly, SameSite=Lax cookie.
- `requireOwner` on `/api/admin/*` and on every future write; `requireTrustedOrigin` on non-GET requests;
  10 attempts / 15 min login rate limit; generic credential errors; `lastLoginAt` tracking.
- `/admin/login` and a guarded `/admin` shell (Dashboard, View as learner, Log out) with real counts from
  MongoDB, recently updated questions, empty/error/loading states and 401 auto sign-out.

Deferred on purpose:

- Skills / Modules / Questions menu entries: they arrive in Phase 3 together with the screens, so no dead
  links ship.
- "Unsaved-editor preservation on 401" has nothing to preserve yet; it belongs to the Phase 3 editor.

## Phase 3 — Content management and paste editor ✅

Shipped:

- Owner-only `POST`/`PATCH`/`DELETE` for skills, modules and questions, plus full-list reorder endpoints
  (`PATCH /api/{skills,modules,questions}/reorder`). Server validation, normalised duplicate checks and
  stable error codes (`DUPLICATE`, `HAS_CHILDREN`, `INVALID_ORDER`) are live.
- Delete guards: a skill with modules and a module with questions return `409 HAS_CHILDREN`; the admin UI
  disables those deletes while counts are known, handles a child race by closing the dialog/showing a page
  alert/reloading counts, and validates normalized duplicate names client-side; deleting a question
  cascades only its own `studystates`, `gueststudystates` and `noteboards` rows.
- Server sanitisation (`sanitize-html`) with the allow-list in `api.md`/`authentication-and-security.md`;
  blank or script-only answers are rejected. Code whitespace is preserved and external links are hardened.
- TipTap 2 editor with headings, bold/italic/underline/strike, lists, blockquote, code block, link, image,
  tables (add/delete row/column/table), rule, undo/redo and clear formatting.
- Explicit **Paste Markdown** dialog (Markdown → sanitised HTML via `marked`), **Preview** using the exact
  learner renderer, save/cancel with an unsaved-changes guard, and "View as learner".
- Admin screens: `/admin/skills`, `/admin/modules` (skill filter), `/admin/questions` (skill + module
  filters), `/admin/questions/new`, `/admin/questions/:id/edit`. Delete confirmations are real dialogs; a
  question requires typing its exact title. Reordering uses accessible up/down buttons.
- The editor route is lazy-loaded, so TipTap stays out of the learner bundle (learner JS 348 kB vs 785 kB
  with it bundled).

Deliberately not shipped:

- Drag-and-drop reordering (arrow buttons instead, for keyboard access).
- Moving a saved question to another module (delete + recreate; the editor locks the selects).
- Styled link/image popovers (native `prompt()` for now).
- Automatic preservation of unsaved editor text across a session-expiry redirect.

## Phase 4 — Learner experience and search ✅

Shipped:

- `GET /api/search?q=&skillId=&moduleId=` (public): case-insensitive substring search over titles, tags
  and the plain-text projection of the answer; all terms must match; HTML markup and URL attributes never
  produce false hits. Results carry skill + module context, a plain-text snippet and `matchedIn`.
- Ranking: title > tags > answer, plus a contiguous-title bonus; returned cap 50 with the real `total` and a
  `truncated` flag.
- `/search` page: 300 ms debounce, stale request aborted through `useApiResource`, query + skill filter kept
  in the URL, highlighted terms, loading / error+retry / idle / no-match / results states, and an honest
  "showing 50 of N" notice.
- Search entry points: sidebar item, mobile header icon and a Home page action. The AppShell no longer
  steals focus from an auto-focused page input.
- Existing learner features re-checked and kept: breadcrumbs, prev/next navigation, code Copy buttons,
  360 px layout, missing-ID `404` pages.
- No schema, index or data migration; the real `lms` library was only read.

Deliberately not shipped:

- Full-text index ranking, fuzzy/typo tolerance and pagination (the first 50 are shown with the real total).
- Module-level filter in the UI (the API supports `moduleId`; the page filters by skill).
- Search history, saved searches and tag-only browsing.

## Phase 5 — PDF / Word / PowerPoint export ✅

Shipped:

- Public `GET /api/exports/:scope/:id?format=pdf|docx|pptx` for `scope ∈ question|module|skill` with
  `UNSUPPORTED_SCOPE` / `UNSUPPORTED_FORMAT` / `INVALID_ID` / `NOT_FOUND` codes and safe slug filenames.
- Shared ordered loader `services/export/contentLoader.js`; it never reads `StudyState` or the owner, so
  notes/progress/favourites/revision never reach a file.
- Renderers: DOCX via `docx`; PPTX via `pptxgenjs` — 16:9 cover, one question per slide, labelled
  `(continued n/m)` slides when a body exceeds 1 050 characters or 14 lines; PDF via `puppeteer-core` and a
  local Chrome/Edge (`CHROME_PATH` override) with `pdfkit` fallback.
- `ExportMenu` (PDF / Word / PowerPoint) on question, module and skill pages.
- 9 tests in `export.phase5.test.js`.

Deliberately not shipped:

- Merge/print options, page-size settings and visual layout tuning (PDF layout is only structurally tested).

## Phase 6 — Five module types ✅

Shipped:

- Public `GET /api/modules/:id/content` returning `{ module, skill, questions }` with ordered sanitised
  answers; the summary `GET /api/modules/:id` still omits answers.
- `ModuleTypeReader`: Q&A keeps the lesson reader; notes, cheat sheet, roadmap and prompt modules get their
  own layouts. Prompt cards have a working clipboard Copy that preserves plain text, placeholders and fences.
- Existing modules stay `qa`; no stored answer is rewritten. 5 tests in `moduleTypes.phase6.test.js`.

Deliberately not shipped:

- Cross-module prompt browsing and tag filtering — that is Phase 13.

## Phase 7 — Backup and restore ✅

Shipped:

- Owner-only `GET /api/backup/export`, `POST /api/backup/validate`, `POST /api/backup/restore`.
- Versioned JSON (`format: learn-with-suman-backup`, `schemaVersion: 1`) with `skills`, `modules`,
  `questions` and the owner's `studyStates`, plus optional `contentStudyStates` and `noteBoards` for
  sticky/side notes; no owner document, password hash or secret.
- Validation is a dry run that collects all errors (format/version, fields, duplicate ids, broken refs,
  orphans, optional board rules) and reports owner-scoped destination counts.
- Restore requires `confirm: "REPLACE"`, writes a `pre-restore-<timestamp>.json` safety snapshot to
  `BACKUP_DIR` (default `server/backups/`, git-ignored), replaces content with ids preserved and answers
  re-sanitised plus only owner-private state (learners keep their own rows), and re-inserts the previous
  snapshot on a mid-restore error (best effort).
- `/admin/backup` screen: Download, choose file (25 MB cap), Validate preview, typed `REPLACE` confirmation,
  result report with safety-snapshot path. 10 tests in `backup.phase7.test.js`.

Deliberately not shipped:

- Merge/partial restore and MongoDB transactions (single-node local MongoDB; no replica set assumed).
- `mongodump`/`mongorestore` scripts are documented in `README.md` but those tools are not installed on
  this machine; the in-app JSON backup is the implemented path.

## Phase 8 — Progress ✅

Shipped:

- Owner-only `/api/study/*`; `GET /api/study/:questionId` returns the owner's state or an honest default.
- `PUT /api/study/:questionId/progress` `{ done }` — field-scoped `$set` upsert only.
- `GET /api/study/progress` — real overall/skill/module counts (`0 of 0 → 0%`), `doneQuestionIds` and
  `favoriteQuestionIds`; deleted questions excluded; another owner's state never counted.
- `StudyProvider`/`useStudy`, progress bars on Home/skill/module, done toggle on lessons, sidebar done
  markers and star toggles. 7 tests in `progress.phase8.test.js`.

## Phase 9 — Favorites ✅

Shipped:

- `PUT /api/study/:questionId/favorite` `{ favorite }` — field-scoped upsert so notes/progress/revision
  survive.
- Owner-only `GET /api/study/favorites?q=` — context-enriched, plain-text snippets, same all-terms search
  rules as global search, cap 100 with real `total`/`truncated`.
- `/favorites` page with search and empty/error states; star toggles on lesson and lists; sidebar Favorites
  entry. Saves are server-first (toggle → refresh), not optimistic; failures show an inline error and keep
  the previous state. 7 tests in `favorites.phase9.test.js`.

## Phase 10 — My Notes ✅

Shipped:

- `PUT /api/study/:questionId/note` `{ note }` — plain text ≤ 20 000 characters, field-scoped upsert.
- `NoteEditor`: 800 ms debounce, serialised saves (one in flight, latest draft saved next), saving/saved/error
  chip, Retry, Clear note and a `beforeunload` guard while a save is pending or failed.
- Notes never appear in public reads, search/favourites snippets, module content or exports.
  5 tests in `notes.phase10.test.js`.

## Phase 11 — Revision mode ✅

Shipped:

- `PUT /api/study/:questionId/revision` `{ revisionResult: "" | "got-it" | "review" }` — sets
  `lastReviewedAt` for a non-empty result, clears it when emptied; field-scoped upsert.
- Owner-only `GET /api/study/revision?skillId=&moduleId=&scope=review|all` — default `review` returns only
  questions marked `review`; `all` returns the whole scope with persisted results and `missedCount`.
- `/revision` page: missed count, skill/module filters, start over missed or all, shuffle, hidden answer →
  Show answer → Got it / Review again → Previous / Next, summary and Repeat missed.
  8 tests in `revision.phase11.test.js`.

Deliberately not shipped:

- Spaced-repetition scheduling (backlog).

## Phase 12 — Bulk import ✅

Shipped:

- Owner-only `POST /api/import/preview` (dry run) and `POST /api/import/commit` (`confirm: true` required)
  for `format ∈ json|markdown|text` into an existing module; 500-row and 500 000-character limits.
- JSON array or `{ questions: [...] }`; Markdown splits only on `##` outside fenced code and renders answers
  with `marked` + the shared sanitiser; plain text splits on `---` with the first line as title.
- Preview returns `summary { total, ready, duplicate, error }` and per-row status
  (`new | duplicate | error`), duplicate source (`existing` id or `in-file` row) and errors.
- Commit revalidates, inserts only new rows with sanitised answers appended after max `order`, skips
  duplicates and returns created/skipped/failed arrays; retry is idempotent.
- `/admin/import` screen with format help, preview table and report. 8 tests in `import.phase12.test.js`.

Deliberately not shipped:

- Creating skills/modules from the import, overwriting/updating existing questions, or a merge mode.

## Phase 13 — Prompt library ✅

**Shipped**
- Public `GET /api/prompts?q=&tag=` lists every item in `prompt` modules across all skills, in module then
  item order, with module/skill context, tags, tag counts, `answer` and `plainText`. `q` searches titles only
  (all whitespace-separated terms, case-insensitive); `tag` filters one normalised tag (repeatable tag chips
  and combined `q` + `tag` work); clearing both restores all items. Capped at 200 items with the real total
  and `truncated` flag; invalid/repeated/overlong values return `400 VALIDATION_ERROR`.
- `plainText` is produced on the server (`services/promptService.js`, `node-html-parser`): paragraphs,
  lists, tables and headings become readable line breaks, entities are decoded, and code blocks keep their
  internal whitespace/newlines byte-for-byte. Both `/api/prompts` and `/api/modules/:id/content` expose it so
  the Copy button never copies viewer chrome (code-block Copy buttons, language labels).
- Shared `PromptCard` component (used by prompt modules and the library): title, tag pills, context links,
  collapsed preview, Show full prompt / Collapse toggle (`aria-expanded`), Copy prompt with Copied / Copy
  failed feedback and an `aria-live` status, Open link and Export menu.
- `/prompts` page with a sidebar **Prompts** entry: debounced title search (300 ms) and tag chips synced to
  the URL (`?q=&tag=`, replace), honest loading/error+Retry/empty/no-match states, card grid.
- Backups already store each question's original sanitised HTML, so prompt source is kept in backups and
  restored unchanged.
- 9 tests in `prompts.phase13.test.js`.

Deliberately not shipped:
- Full-text search inside prompt bodies (title search + tag filter only, matching the phase spec).
- Editing prompts from the library page (use Admin → Questions).

## Phase 14 — Release checks and handoff ✅ (browser checks unverified)

**Shipped / run**
- End-to-end release suite `release.phase14.test.js` (4 tests) on a clean `lms_test`: the J1 acceptance
  journey, study workflow + note privacy + all export formats, Markdown import preview/commit/retry,
  backup validate/restore round trip with safety snapshot, API surface and delete guards.
- Static checks at handoff: `node --check` on all 76 server JS files; production `vite build`; no
  `console.log`/TODO/FIXME/debugger in server or client source; no stray temp files. (Historical counts;
  current code has more server files/tests and the current environment version is `0.15.0`.)
- Live read-only check at handoff against the real `lms` database: `/api/health` version `0.14.0`, `/api`,
  `/api/skills`, `/api/prompts`, `/api/search`, and `401` on protected study/backup routes. No writes to
  `lms`; the live data was not modified.
- README completed: prerequisites, quick start, owner creation, env table, API table, prompt-library check,
  import examples (JSON/Markdown/plain text), export dependencies, backup/recovery, MongoDB/port
  troubleshooting and roadmap.

**Notes**
- No ESLint config exists in either package; `node --check` plus `vite build` and the full test suite were
  used as the static/lint-equivalent checks.
- Manual browser checks (responsive, dark mode, keyboard, session expiry, missing pages, B19–B49) remain
  unverified until a desktop browser is connected or a person runs the checklist. The post-14 charcoal
  redesign and hybrid content/study screens likewise still need a manual browser pass.

---

## Backlog (explicitly not planned)

- Multi-user accounts, sharing links, comments, reminders, spaced repetition scheduling, cloud sync.

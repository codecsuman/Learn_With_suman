# Project Implementation Plan — Personal MERN LMS

Execution order, deliverables and exit criteria for all 14 phases, followed by the post-14 extension
workstreams. Each phase ends with a report and a `PROGRESS.md` update.

## Phase 0 — Documentation and scaffolding (this step)

**Deliverables:** `docs/*` set, root `README.md`, `.gitignore`, `PROGRESS.md`, `server/` and `client/`
package manifests.

**Exit criteria:** folders exist, dependencies install, no secrets committed.

## Phase 1 — Verify the backend and connect React

**Build**
- Express app on `127.0.0.1:5000` with `helmet`, allow-listed CORS, JSON body limit, request id.
- MongoDB connection with retry/backoff and clear logs; `connectionState` exposed on `/api/health`.
- Models: `Skill`, `Module`, `Question`, `StudyState`.
- Read routes: health, skills, modules (`?skillId=`), questions (`?moduleId=`), detail reads.
- React app: Vite, Router, Axios client, `AppShell` layout, Home / Skill / Module / Question / 404 pages,
  loading / empty / error+retry states, light+dark theme.
- Idempotent `seed:sample` script for demo data (upserts only).

**Exit criteria**
- `GET /api/health` → `200`, `db.state = connected`.
- Browser shows real skills and questions; empty DB shows an empty state.
- Killing the API shows an error with a working Retry.
- No write endpoint exists yet.

## Phase 2 — Owner login and admin layout ✅ (implemented)

**Built**
- `owners` collection, bcrypt hash (cost 12), `owner:create` CLI script with `--force` reset and no
  password echo.
- `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` with a 12 h JWT in an HttpOnly,
  `SameSite=Lax` cookie; `requireOwner` + `requireTrustedOrigin` middleware; 10/15 min login rate limit.
- `/admin/login`, protected `/admin` dashboard with real counts, admin shell, "View as learner",
  "Log out", 401 auto sign-out.

**Exit criteria**
- Valid login works, invalid login is rejected with a generic message. ✅
- Refresh keeps the session; expiry and logout return `401` on the next admin call. ✅
- Direct unauthenticated admin access → `401`, database unchanged. ✅ (no content write exists yet;
  `GET /api/admin/stats` is the protected probe)

## Phase 3 — Admin content management and paste editor ✅ (implemented)

**Built**
- CRUD + full-list reorder for skills, modules, questions; server validation and client normalized
  duplicate pre-check; `409 HAS_CHILDREN` on non-empty deletes (child deletes disabled in the UI while
  counts are known); question delete cascades its `studystates`, `gueststudystates` and `noteboards`.
- Admin screens: skills list, modules list with skill filter, questions list with skill/module filters,
  and one question editor for create/edit.
- Question form: skill/module selectors (locked after creation), title, tags, TipTap 2 editor with the
  contract toolbar, explicit Paste Markdown dialog, Preview using the learner renderer, Save, Cancel,
  "View as learner", `beforeunload` unsaved guard and disabled-while-saving double-submit protection.
- Server-side HTML sanitisation allow-list + safe link policy; blank/script-only answers rejected.
- Delete confirmation dialog; deleting a question requires typing its exact title. Reorder uses
  keyboard-accessible up/down buttons. The editor route is lazy-loaded.

**Exit criteria**
- Create → read-back → edit → delete verified for all three collections by 21 API tests and a live
  PowerShell run against `lms`; temporary records were removed and the seeded data ended unchanged at
  1/1/1. ✅
- Blank answers, duplicates, cancelled deletes, non-empty deletes and failed validation return stable error
  codes and change nothing. ✅
- The same journey through the browser (B19–B27) is **not yet verified** because the browser tool was
  disconnected; it is documented as manual QA.

## Phase 4 — Learner experience and search ✅ (implemented)

**Built** — `GET /api/search?q=&skillId=&moduleId=` with plain-text verification, ranking, context and a
50-result cap; `/search` page with 300 ms debounce, abort-on-change, URL-synced query + skill filter,
highlighted snippets, idle/loading/error+retry/no-match/results states; search entry points in the sidebar,
mobile header and Home. Existing breadcrumbs, prev/next, code Copy, 360 px layout and missing-ID pages were
re-checked and left working.

**Exit criteria**
- Find a term by answer text (`metaspace`, `bytecode`) and open the question: verified by 18 API tests and a
  live request against the seeded `lms` library. ✅
- HTML tag/attribute names never match; every query term is required; regex characters are escaped. ✅
- Browser checks (search typing, opening a result, 360 px layout, focus, keyboard) are **not yet verified**
  because the browser tool is disconnected; listed as B28–B33 in `testing-and-qa-debugging.md`.

## Phase 5 — PDF, Word, PowerPoint ✅ (implemented)

**Built** — public `GET /api/exports/:scope/:id?format=pdf|docx|pptx`; `services/export/contentLoader.js`
ordered model that never reads study state; `docxRenderer` (`docx`), `pptxRenderer` (`pptxgenjs`: cover,
one question per slide, labelled continuation slides), `pdfRenderer` (`puppeteer-core` + local Chrome/Edge
with PDFKit fallback); safe slug filenames; `ExportMenu` on question/module/skill pages.

**Exit criteria** — all nine scope/format combinations produce real non-empty files with correct MIME,
order, tables, code and long answers (9 API tests, DOCX/PPTX archives inspected). ✅ Browser download and
visual PDF/DOCX/PPTX inspection are **not yet verified** (browser disconnected).

## Phase 6 — Five module types ✅ (implemented)

**Built** — `GET /api/modules/:id/content` with ordered sanitised answers (summary endpoint still omits
answers); `ModuleTypeReader` for `qa`, `notes`, `cheatsheet`, `roadmap`, `prompt`; prompt cards have a real
clipboard Copy; existing modules stay `qa`, no answer rewriting.

**Exit criteria** — content endpoint returns answers in order for non-Q&A types, all five types accepted
and unknown rejected, empty module works (5 API tests). ✅ Browser layout and Copy checks are **not yet
verified**.

## Phase 7 — Backup and restore ✅ (implemented)

**Built** — owner-only `GET /api/backup/export` (versioned JSON with content + owner's study state and
optional file-article study states/sticky/side note boards, no secrets), `POST /api/backup/validate` (dry
run, collects all errors, owner-scoped destination counts), `POST /api/backup/restore`
(`confirm: "REPLACE"`, pre-restore snapshot in `BACKUP_DIR`/`server/backups/`, replace content and only
owner-private state with ids preserved, answers re-sanitised, learners' rows untouched, best-effort
re-insert of previous snapshot on error); `/admin/backup` screen. `mongodump`/`mongorestore` remain
documented as an optional layer (not installed here).

**Exit criteria** — export/restore round trip into `lms_test` preserves ids, counts, order and study
state; malformed files rejected without touching data; snapshot written before replacement (10 API tests).
✅ Browser flow is **not yet verified**.

## Phase 8 — Progress ✅ (implemented)

**Built** — owner-only study routes; `PUT /api/study/:questionId/progress` field-scoped `done` upsert;
`GET /api/study/progress` real overall/skill/module counts, `doneQuestionIds`, `favoriteQuestionIds`,
`0 of 0 = 0%`; `StudyProvider`, progress bars on Home/skill/module, done toggles, sidebar markers.

**Exit criteria** — aggregates, default state, undo, owner isolation and zero-question case covered by 7
API tests. ✅ Browser bar/marker update is **not yet verified**.

## Phase 9 — Favorites ✅ (implemented)

**Built** — accessible star toggles in lists, sidebar and lesson; field-scoped
`PUT /api/study/:questionId/favorite`; owner-only `GET /api/study/favorites?q=` with context, plain-text
snippets and search; `/favorites` page. Saves are server-first (save → refresh, `favoriteTick`), with an
inline error on failure rather than optimistic rollback.

**Exit criteria** — toggle preserves progress/note/revision, list/search/isolation covered by 7 API tests.
✅ Browser star flow is **not yet verified**.

## Phase 10 — My Notes ✅ (implemented)

**Built** — private `PUT /api/study/:questionId/note` (plain text ≤ 20 000 chars, field-scoped);
`NoteEditor` with 800 ms debounce, serialised saves with latest-draft-next, saving/saved/error chip,
Retry, clear note and `beforeunload` guard; notes excluded from public reads, search, favourites and
module content.

**Exit criteria** — persistence, limits, field isolation and no-leak checks covered by 5 API tests.
✅ Browser autosave/retry/clear/leave-warning checks are **not yet verified**.

## Phase 11 — Revision mode ✅ (implemented)

**Built** — `PUT /api/study/:questionId/revision` (`"" | "got-it" | "review"`, `lastReviewedAt`);
owner-only `GET /api/study/revision?skillId=&moduleId=&scope=review|all` with `missedCount`; `/revision`
page with hidden answer → Show answer, Previous/Next, Shuffle, Got it / Review again, summary and Repeat
missed.

**Exit criteria** — persistence, review/all scopes, filters, isolation and validation covered by 8 API
tests. ✅ Browser session flow is **not yet verified**.

## Phase 12 — Bulk import ✅ (implemented)

**Built** — owner-only `POST /api/import/preview` and `POST /api/import/commit` (`confirm: true`) for JSON,
Markdown and plain text into an existing module; 500-row and 500 000-character limits; Markdown splits on
`##` outside fences, `marked` + shared sanitiser; text splits on `---`; duplicate detection against module
and in-file; created/skipped/failed report; idempotent retry; `/admin/import` page.

**Exit criteria** — parsers, duplicates, sanitisation, limits, confirmation and retry covered by 8 API
tests. ✅ Browser preview/commit flow is **not yet verified**.

> Phases 5–12 were verified by automated API tests and `vite build`; no desktop browser was connected, so
> all manual browser checks (B19–B45 in `testing-and-qa-debugging.md`) remain pending.

## Phase 13 — Prompt library ✅

**Build** — prompt cards, tags, expand, copy exact text, title search + tag filter, original source kept
in backups.

Shipped: `GET /api/prompts?q=&tag=` across prompt modules with tag counts, module/skill context, 200-item
cap and validation; server-built `plainText` (`services/promptService.js`) that preserves `{{placeholders}}`,
line breaks and code-block whitespace while leaving viewer chrome out; shared `PromptCard` with collapsed
preview, Show full prompt / Collapse, Copy prompt feedback, Open and Export; `/prompts` page with URL-synced
debounced title search and tag chips (All restores everything); `plainText` also exposed by
`/api/modules/:id/content`; sidebar **Prompts** entry. Backups keep the original prompt source unchanged.

**Exit criteria** — `{{topic}}` and code fences copy byte-for-byte (server `plainText` asserted exactly in
tests and copied verbatim by the client); title search, tag filter, combined filter and clearing are covered
by 9 API tests in `prompts.phase13.test.js`. UI copy action is not browser-verified (browser disconnected).

## Phase 14 — Release checks and handoff ✅ (manual browser checks pending)

**Build** — lint, tests, production build, full workflow re-run on a clean test DB, backup round trip, all
exports, responsive/theme/keyboard/session checks, README completion.

Shipped / run: `release.phase14.test.js` (4 end-to-end tests on a clean `lms_test`: J1 journey, study +
privacy + all export formats, import preview/commit/retry + backup validate/restore round trip with safety
snapshot, API surface/guards); `node --check` over 76 server JS files; client production build; live
read-only API check on the real `lms` database (`0.14.0`); README completed with import examples, export
dependencies, backup/recovery and MongoDB/port troubleshooting. No ESLint config exists, so syntax check +
build + tests served as the lint-equivalent gate.

**Exit criteria** — no regressions: full suite 143/143 passing and build passing at handoff (current
suite: 282 server tests / 58 suites + 67 client + 83 Playwright Chromium tests, with the last clean
browser run **83/83 passed** in 22.0 min before the HTML/CSS content additions); documentation covers prerequisites, setup, env vars,
owner creation, startup, tests, import examples, export dependencies, backup/recovery, MongoDB and port
troubleshooting. ✅ B19–B49 manual walkthroughs are still pending on real devices; the Chromium Playwright
matrix covers the responsive routes automatically.

---

## Post-14 extension workstreams (implemented; automated Chromium/API/unit coverage current; manual/device QA pending)

| Workstream | Delivered | Exit / evidence |
| --- | --- | --- |
| Hybrid file courses + Content Manager | Java course registry (6 parts, 61 modules, 1316 Markdown files: 1204 published learning articles + 112 references), standalone HTML (5 parts, 20 modules, 26 published lessons) and complete CSS (8 parts, 34 modules, 40 published lessons), unified content APIs, owner draft/report endpoints, course reader/syllabus, `/admin/content` tracker/validation, generated course-structure docs | `content:validate` 1519 entities / 0 errors; `content.phase16.test.js` (9), `contentMetadata` (3), `javaSkeleton` (6), `javaMaterialImport` (4), `javaAuthoredCompletion` (2), `htmlCourse` (2), `cssCourse` (3), `trackerTopics` (2), `moduleColors` (3) pass; automated Chromium coverage included in the 83/83 suite, manual content-manager walkthrough pending |
| Hybrid content study + backup | `ContentStudyState` for permanent `file:<id>` content IDs, owner done/favourite/note/revision endpoints, merged search/progress/favorites/revision, optional `contentStudyStates` backup round trip | `contentStudy.phase17.test.js` 6/6 pass; file-article study checkbox covered in the 83/83 Chromium suite; manual study walkthrough pending |
| Syntax highlighting | Lazy `highlight.js` utility, sanitised highlighting spans, dark code palette, language coverage and copy safety | `client/tests/highlightCode.test.js` 4/4 pass; automated responsive/copy coverage in the 83/83 Chromium suite; manual classroom browser/copy QA pending |
| Admin API status | Owner-only `/api/admin/system` + `/admin/api` page reporting runtime/db/content health | `adminSystem.test.js` 2/2 pass; manual UI walkthrough pending |
| Charcoal dark theme | Five-layer token architecture, frozen light snapshot, centralized dark primitives, 16-token dark page blocks, shared admin foundation, dark code palette, contrast/luminance/blue-channel tests | Client suite **67/67** passes; build passes; Playwright + axe cover Chromium in both themes at 320–3840 px, while physical devices, Firefox/WebKit and screen readers remain pending |
| Responsive/performance extension | Native dialog drawers with focus containment, short-height dialogs, safe areas, touch sizing, local code/table scrolling, lazy routes, shared request pool, stale-response guards, leaner content reads | Responsive/accessibility, layout-overlap and workflow Playwright tests pass in the **83/83** Chromium suite; Lighthouse lab performance 100/100/100, CLS 0.000, main JS 535.91 → 294.36 kB (earlier lab baseline) |
| Resizable syllabus/index split panel (current UI) | Shared visible sticky `ResizableSplit` + validated `resizableLayout` (260–480px, default 272px, `lws-split-width`) + `.split-panel*` CSS across course overview, article reader and module index; pointer/keyboard/reset behaviors and mobile stack | TOC/compact Notes remain in a sticky right rail at 44rem article-pane width, stack below article when narrower; the in-article sticky-note section is unchanged. Lint, client tests **67/67**, production build and the current **83-test** combined Playwright suite passed (**83/83**, 22.0 min) before the HTML/CSS content additions. Browser checks include sticky-on-scroll, persistence, drag, reset, keyboard, no sideways scroll and viewport/sidebar states. Physical touch/pen hardware and alternate browsers remain unverified. |
| Account profile/settings/preferences/avatars + System mode and backgrounds | Private learner/admin profile and settings routes/screens, `/api/account/*` routes with sessionVersion/binding/no-store, validated private avatars, preference revisions/conflicts, personal export/stats, 25 page identities, System mode, independent background presets/effects/page defaults via `shared/`, account/mobile menus, preference caches and drafts | Server **282 tests / 58 suites**, client **67 tests**, `content:validate` **1519/0**, lint and production build (**1870 modules**) pass; the full Chromium Playwright suite last passed **83/83** in one clean run (22.0 min) before HTML/CSS content additions, adding 9 account-settings and 1 rendered background-contrast test to the prior 73-test baseline. An earlier 77/83 pre-fix run caught the closed desktop account-menu layout regression, fixed in `components/settings.css` and re-verified. Notifications/account deletion are intentionally not enabled; physical devices, Firefox/WebKit and screen readers remain unverified. |
| Owner credentials/display name | Configured owner document and `OWNER_DISPLAY_NAME`, generic `owner:create`, sign-in hint only; production login verified | `owner:create` no-op for existing username; local/production login `/api/auth/login` + `/api/auth/me` verified; Render dashboard `OWNER_*` should be updated for future runs; secrets excluded from docs |
| Deployment + CI | Vercel/Render/Atlas docs, Docker Compose/nginx, PM2, GHCR publish workflow; CI now validates content, runs server tests, client tests and client build | Workflows updated; hosted health/login verified; README/Vercel redeploy for latest frontend still to be done manually; production browser QA pending |

---

## Cross-cutting workstreams

| Stream | Where it lands |
| --- | --- |
| Accessibility | every phase; automated RGB contrast tests; manual screen-reader/browser pass pending |
| Validation | server first from Phase 3; content registry validator + owner-only previews |
| Error states | every fetch, from Phase 1 |
| Tests | server `node:test` + client theme tests (`client/tests/`) + content validation + manual browser matrix |
| Docs | updated with each contract change; frontend pages/design and content guides kept in sync |

## Risk register

| Risk | Mitigation |
| --- | --- |
| Data loss from a bad script | backup before writes; tests on `lms_test`; restore rehearsal in Phase 7 |
| Sanitisation bypass | server-side allow-list + DOMPurify on render |
| Session loss mid-edit | keep editor state, re-auth prompt (Phase 2/3); known limit: unsaved text lost on 401 redirect |
| Committed credential in example/history | example files hold placeholders only; rotate any exposed credential, remove it from the file and check Git history if needed |
| Visual regression from theme changes | frozen light snapshot, dark palette/contrast tests, background renderer contrast test and the Playwright layout/accessibility matrix (320–3840 px, both themes) |
| Cross-tab/account mix-up or stale session | `X-LWS-Account` binding + `409 ACCOUNT_CHANGED`; `sessionVersion` invalidates old cookies after password change/revoke; per-identity preference caches and explicit conflict resolution |
| Invalid/malicious avatar or sensitive-action abuse | raw raster PNG/JPEG/WebP only, 2 MB body limit, signature/dimension checks, private no-store responses, separate bytes collection, shared 15/15 min sensitive-action limiter per account |
| Layout leak from hidden menus | closed `<details>` panels explicitly hidden in CSS (regression caught by Playwright desktop layout-overlap checks); open panels overlay the sidebar footer |
| Export clipping | page-break rules, continuation slides, manual visual check |
| Port conflicts | documented `netstat`/`Get-NetTCPConnection` troubleshooting |
| Token/session limits of the AI agent | `PROGRESS.md` is the durable handoff artefact |

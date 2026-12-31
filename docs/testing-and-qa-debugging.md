# Testing, QA and Debugging — Personal MERN LMS

## Account settings and page backgrounds verification — 2026-12-26

Automated checks on the current working tree:

- `npm run lint` passed.
- `npm --prefix client test` passed: **56/56** client tests.
- `npm --prefix server test` passed: **255/255 tests / 54 suites** against guarded `lms_test`.
- `npm --prefix server run content:validate` reported **1384 entities / 0 errors**.
- `npm --prefix client run build` passed: **1862 modules transformed**, CSS 123.38 kB (gzip 22.58 kB).
- `npm --prefix client run test:browser` runs **83 Chromium tests** (the previous 73 plus 9 in
  `account-settings.spec.js` and 1 rendered `background-contrast.spec.js`) against the disposable
  `lms_browser_test` fixture. Final clean run after rebuilding the account-menu layout fix: **83/83
  passed** in 22.0 min (a first pre-fix run passed 77/83 and identified the closed desktop account-menu
  layout regression fixed in `components/settings.css`; see [`PROGRESS.md`](../PROGRESS.md)).

The account/settings/background implementation adds private profile, preferences, avatar, password,
session-revoke, stats and personal-export routes; System mode; 25 page identities; the independent
background renderer; and account/device preference caches. Verification must cover: profile/avatar
persistence, preference isolation and sync conflicts, cross-tab drafts and stale-account rejection,
System OS changes, preview/apply/reset background flows, rendered text/muted contrast over presets, and
desktop/mobile AccountMenu layout (closed `<details>` must hide its panel; opening it is an overlay).
Manual/real-device checks still pending: real touch/pen hardware, Firefox/WebKit, screen readers and an
actual deployment target.

## Resizable syllabus/index panel verification — 2026-12-26

- Lint: `npm run lint` passed.
- Client unit suite: `npm --prefix client test` passed, 47/47.
- Production build: `npm --prefix client run build` passed, 1849 modules.
- Browser suite: `npm --prefix client run test:browser` passed, 73/73 in Chromium. The suite used only `lms_browser_test`.
- The resize tests cover course overview, article reader and module index: visible desktop handle, pointer drag, shared saved width after reload, keyboard, double-click reset, no sideways page scroll, 390/768/1024/1366/1920px, and desktop sidebar open/collapsed. Screenshots at 260px, 272px and 480px are in `client/test-results/syllabus-{min,default,max}.png`.
- Pointer Events provide mouse/touch/pen handling. Desktop mouse drag was exercised in Playwright; physical touch/pen devices were not available. Firefox/WebKit and screen-reader testing remain unverified.
- Drag cleanup regression: synthetic Pointer Events verify that unrelated pointers cannot resize or end a drag, cancellation restores the previous text-selection setting, and navigating Home during a drag removes the listeners without changing the saved width afterward.

The shared width is a validated value from 260–480px in `lws-split-width` (default 272px); the handle is hidden and panels stack below 640px. “On this page” and compact “Notes” stay in a sticky right rail at 44rem article-pane width and stack below the article when narrower. The separate in-article sticky-note section stays in place; tables and code scroll locally.

## Responsive layout and note-board release — 2026-12-21

- Server: **187/187 tests passed**, 37 suites, guarded `lms_test` database.
- Client: **44/44 tests passed**, including legacy note migration, multi-note persistence,
  deletion/reload behavior, invalid data protection, storage failures and text export.
- Content validation: **1384 entities, 0 errors**. ESLint and the production build passed.
- Browser: **48 distinct Chromium tests passed** across the responsive and workflow runs.
  The 38 responsive/accessibility checks passed, covering all route examples at 17 widths
  from 320 to 3840 px in both themes, focus containment, short landscape dialogs,
  wide code/tables, clipboard content and axe scans. The six note-board and four owner
  workflows then passed; accessibility was also rerun after the color-field label fix
  (11/11 checks in the final workflow run).
- New note coverage: migration of existing reminders, multiple notes, titles, color selection,
  pin order, search after deletion, clipboard copy, complete text downloads, undo,
  reload persistence, independent module/topic notes, bottom placement, invalid storage,
  failed-save recovery and sidebar/note geometry through **5120 px**.
- Browser fixtures use only `lms_browser_test`. Their startup script now builds with
  `VITE_API_URL=/api` and `NODE_ENV=production` before serving, preventing local development
  API settings from redirecting browser tests to port 5000.
- Mobile and desktop screenshots were visually reviewed. Physical devices, Firefox,
  WebKit and screen readers remain unverified. Earlier results below are historical.

> **Current automated status (2027-01-01 complete CSS course / HTML+CSS content verification):**
> - Server: **282 tests, 282 passed, 0 failed, 58 suites** against guarded `lms_test` using
>   `npm --prefix server test` (includes `htmlCourse.test.js` 2 and `cssCourse.test.js` 3).
> - Client: **67 tests, 67 passed, 0 failed** using `npm --prefix client test`
>   (syntax highlighting, frozen light snapshot/hygiene guards, 25 route page identities,
>   dark/light palettes and WCAG contrast, background palette/preferences/workspace colours,
>   resizable layout, theme storage, note storage/migration, shared request pool).
> - Content validation: **1519 entities, 0 errors** using
>   `npm --prefix server run content:validate` (137 containers + 1382 articles/references; 1270
>   published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS
>   lessons). CSS has 8 parts / 34 modules / 40 published lessons, all public, tracker 40/40 = 100%.
> - Client production build: **passed, 1870 modules** (CSS 133.84 kB / gzip 23.74 kB).
> - Lint: `npm run lint` passed.
> - Browser: **83 Chromium Playwright/axe tests** using `npm --prefix client run test:browser`
>   against isolated `lms_browser_test` fixtures on port 4175. Last clean full run: **83/83 passed**
>   (22.0 min; details in [`PROGRESS.md`](../PROGRESS.md)) before the HTML/CSS content additions; it
>   was not re-run for those content-only changes.
> - CI (`.github/workflows/ci.yml`) runs server content validation + server tests and client tests +
>   client build.
>
> The earlier Lighthouse lab runs (390×844, simulated mobile) reported performance **100/100/100**,
> accessibility **100**, LCP ~1.21 s, **CLS 0.000**, TBT ~13 ms; they were not rerun for this pass.
> The earlier 242/47/70/1847 baseline remains in the dated resizable-panel and phase sections below as history.
>
> Still **unverified**: physical iOS/Android devices, Firefox/WebKit, screen readers, real mobile
> keyboards/safe areas, and the older B19–B49 manual walkthroughs. Sections below preserve earlier
> phase history.

## 0. Historical UI update — Resizable split panel

- **Feature:** shared resizable syllabus/index panel for Courses and Module pages.
- **Code:** `client/src/components/ResizableSplit.jsx`, `client/src/utilities/resizableLayout.js`, `client/src/styles/learning/reader.css` (`.split-panel*`), integrated in `client/src/pages/CoursesPage.jsx` and `client/src/pages/ModulePage.jsx`.
- **Earlier status:** component/page integration and initial clamp/storage behavior were implemented.
- **Superseded by the 2026-12-26 verification above:** visible sticky handle, all three reader views, keyboard/reset/drag behavior and responsive browser coverage are verified in Chromium.

## 1. Test layers

| Layer | Tool | Where | Runs against |
| --- | --- | --- | --- |
| Unit / API integration | `node:test` + `supertest` | `server/tests/` | `lms_test` |
| Client unit/theme checks | `node:test` (no browser) | `client/tests/` + `tests/fixtures/` | static/compiled fixture files |
| Content integrity | content registry validator | `server/content/` | static file registry |
| Build/lint verification | `vite build` + repository lint script | `client/`, root | static |
| Automated browser QA | Playwright + axe (Chromium) | `client/e2e/` + `server/scripts/browser-test-server.js` | disposable `lms_browser_test` |
| Manual browser QA | Chrome/Edge | checklist below | real `lms` data |
| Data integrity | `mongosh` queries | manual | `lms` (read-only) |
| Export inspection | open generated files | manual (Phase 5 implemented) | generated output |

## 2. Commands

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"

npm --prefix server test          # 282 tests / 58 suites (lms_test only)
npm --prefix client test          # 67 client theme/page/background/preference tests
npm --prefix server run content:validate   # 1519 entities, 0 errors expected
npm --prefix client run build     # production build (1870 modules currently)
npm --prefix client run test:browser       # 83 Playwright Chromium tests (lms_browser_test)
npm run lint                      # repository lint check
npm run prod:check                # validate + server tests + client tests + build
npm --prefix server run dev       # terminal A
npm --prefix client run dev       # terminal B
```

`npm run prod:check` is the full local release gate (it now includes the client tests). The root
`content:validate` wrapper appends `--`; if forwarding options such as `--json`, call the server script
directly after confirming its supported option format (plain
`npm --prefix server run content:validate` is the verified check).

## 3. Test database rules

- Tests read `MONGODB_URI_TEST` (default `mongodb://127.0.0.1:27017/lms_test`).
- The helper throws if the database name does not end with `_test`.
- Only `lms_test` collections are cleared between tests.
- Never point tests at `lms`; never "just quickly" run a delete script there.

## 4. Phase 1 test plan (implemented)

| # | Check | Expected |
| --- | --- | --- |
| T1 | `GET /api/health` | `200`, `db.state = connected`, `db.name` correct |
| T2 | `GET /api/skills` on empty DB | `200`, `data: []` |
| T3 | `GET /api/skills` with 2 skills, orders 2 and 1 | ordered by `order` ascending, `moduleCount`/`questionCount` correct |
| T4 | `GET /api/modules?skillId=` | only that skill's modules; `skillName` populated |
| T5 | `GET /api/modules?skillId=bad` | `400 INVALID_ID` |
| T6 | `GET /api/skills/:id` unknown | `404 NOT_FOUND` |
| T7 | `GET /api/questions?moduleId=` | only that module's questions, no `answer` field |
| T8 | `GET /api/questions/:id` | includes sanitised `answer`, `module`, `skill`, `navigation` |
| T9 | `GET /api/questions/:id` malformed id | `400 INVALID_ID` |
| T10 | `GET /api/nope` | `404 ROUTE_NOT_FOUND` |
| T11 | `POST /api/skills` without a session | `401 UNAUTHORIZED` — no unauthenticated write is possible (`404` before Phase 3) |
| T12 | CORS from `http://evil.test` | no `Access-Control-Allow-Origin` echoed |
| T13 | `GET /api/health` with Mongo stopped | `503 DB_UNAVAILABLE` (manual) |

## 5. Manual browser QA — Phase 1

| # | Path | Expected |
| --- | --- | --- |
| B1 | Home with data | Skill cards with real module/question counts |
| B2 | Home with empty DB | Empty state, no fake numbers |
| B3 | Click skill | Modules listed in order, breadcrumbs `Home / Java` |
| B4 | Click module | Question sidebar + first answer rendered; table and code block readable |
| B5 | Open `/questions/:id` directly, refresh | Same lesson renders |
| B6 | API stopped, click Retry after restart | Error state first, then content |
| B7 | Unknown id `/skills/000000000000000000000000` | "Not found" panel, no crash |
| B8 | Theme toggle | Dark/light persist after reload |
| B9 | 360 px width | Drawer nav works, no horizontal page scroll (code blocks scroll internally) |
| B10 | Keyboard only | Skip link, Tab order, visible focus, `Escape` closes drawer |

## 5b. Phase 2 automated tests (implemented)

`server/tests/auth.phase2.test.js` — 14 tests in their own process, `lms_test` only.
`tests/helpers/testEnv.js` is imported first so a deterministic test-only `JWT_SECRET` is set before
`config/env.js` loads.

| # | Check | Expected |
| --- | --- | --- |
| T14 | valid login | `200`, one `lms_session` cookie, `HttpOnly`, `SameSite=Lax`, `Path=/`, no hash in the body |
| T15 | username `"  OWNER  "` | normalised, `200` |
| T16 | wrong password | `401`, generic message, no `Set-Cookie` |
| T17 | unknown username | `401`, identical message |
| T18 | missing username/password | `400 VALIDATION_ERROR` with per-field details |
| T19 | login with `Origin: http://evil.test` | `403 FORBIDDEN_ORIGIN` |
| T20 | 11 failed logins | 10 × `401`, then `429 TOO_MANY_ATTEMPTS` |
| T21 | `GET /auth/me` without / with cookie | `401` / `200` with the owner id |
| T22 | logout, then me | `204`, then `401` |
| T23 | expired JWT | `401 SESSION_EXPIRED` + cookie-clearing header |
| T24 | JWT signed with another secret | `401 UNAUTHORIZED` |
| T25 | `GET /admin/stats` without a session | `401` |
| T26 | `GET /admin/stats` with a session | `200`, exact counts + recent item |
| T27 | owner row deleted, then a request | `401` |

## 5c. Manual browser QA — Phase 2

| # | Path | Expected |
| --- | --- | --- |
| B11 | Signed out, open `/admin` | Redirect to `/admin/login`; no dashboard flash |
| B12 | Wrong password | Inline error, form stays filled, no page reload |
| B13 | Correct password | Lands on `/admin`; six tiles match `/api/admin/stats` |
| B14 | Refresh `/admin` | Still signed in (cookie) |
| B15 | **Log out** | Back to `/admin/login`; Back does not restore the dashboard |
| B16 | 360 px admin | Drawer opens/closes (overlay + Escape), no horizontal scroll |
| B17 | Keyboard only on the form | Labels announced, sane Tab order, visible focus, error `role="alert"` |
| B18 | 10 wrong logins | `429` message with the wait hint |

## 5d. Phase 3 automated tests (implemented)

`server/tests/crud.phase3.test.js` — 21 tests, `lms_test` only, one owner signed in per test with a reset
rate limiter. Full suite: **53 tests** (18 + 14 + 21). Some rows below cover several assertions, so the
numbering is a checklist, not a 1:1 test count.

| # | Check | Expected |
| --- | --- | --- |
| T28 | all 12 write routes without a session | `401 UNAUTHORIZED`; skill/module/question counts stay 0 |
| T29 | create skill (`"  Java  "`) | `201`, trimmed name, `order` appended, zero counts |
| T30 | duplicate skill names (`Java`, ` java `, `JAVA`) | `409 DUPLICATE` with `details.fields.name` |
| T31 | empty / numeric / 121-char skill name | `400 VALIDATION_ERROR` |
| T32 | PATCH skill name + description | `200`; renaming onto another skill → `409` |
| T33 | PATCH skill with `{}` / bad id / unknown id | `400 VALIDATION_ERROR` / `400 INVALID_ID` / `404 NOT_FOUND` |
| T34 | reorder skills with the full set | `200`, `order` = index, public list reflects it |
| T35 | reorder with a missing id / duplicate ids / malformed id | `400 INVALID_ORDER` / `400 VALIDATION_ERROR` / `400 INVALID_ID` |
| T36 | delete skill with a module | `409 HAS_CHILDREN`, record still present |
| T37 | delete empty skill | `204`, then `404` |
| T38 | create module | default type `qa`, order appended, `skillName` populated |
| T39 | module parent/type/duplicate checks | missing parent `400`, unknown parent `404`, bad type `400`, duplicate title in skill `409`, same title in another skill `201` |
| T40 | PATCH module, duplicate rename, delete with questions | `200`; `409 DUPLICATE`; `409 HAS_CHILDREN` |
| T41 | reorder modules, incomplete set | `200`; `400 INVALID_ORDER` |
| T42 | create question with hostile HTML | `201`; `<script>`, `onclick`, `javascript:`, `<iframe>`, `onerror`, extra class removed; headings/tables/code/quote/marks kept |
| T43 | code block | `class="language-java"` only; newlines and indentation preserved exactly |
| T44 | external link | `target="_blank"` + `rel="noopener noreferrer nofollow"` |
| T45 | blank / missing / script-only / >300 000-char answer | `400 VALIDATION_ERROR` naming `answer`; nothing stored |
| T46 | question parent/title | missing parent `400`, unknown parent `404`, missing title `400` |
| T47 | tags `[' Java ','java','OOP','Collections']` | `['java','oop','collections']`; 21 tags or non-strings → `400` |
| T48 | PATCH title only | answer untouched; PATCH answer strips `<script>`; script-only answer `400` |
| T49 | delete question with a `studystates` row | `204`; question and state row both gone |
| T50 | reorder questions | public list in the new order and still without `answer` |
| T51 | anonymous reads after writes | real counts, full sanitised answer, admin stats match |

## 5e. Manual browser QA — Phase 3

The browser automation tool was still disconnected, so these are **not** verified yet:

| # | Path | Expected |
| --- | --- | --- |
| B19 | Admin menu | Dashboard / Skills / Modules / Questions; active state follows the URL; 360 px drawer same |
| B20 | Skills screen | Create a skill; duplicate name shows the server message; inline edit saves; delete asks first |
| B21 | Modules screen | Skill filter updates the list; create/edit with each type; delete with questions shows the guard message |
| B22 | Questions screen | Skill → module filters survive a refresh; reorder arrows persist after reload |
| B23 | Editor toolbar | H2/H3, bold/italic/underline/strike, lists, quote, code block, link, image, table controls, undo/redo, clear |
| B24 | Paste Markdown | Heading/list/table/fenced code convert and insert; Preview matches learner rendering incl. Copy buttons |
| B25 | Unsaved guard | Reload/close prompts; Cancel asks before discarding; Save shows the banner and "View as learner" works |
| B26 | Delete a question | Confirm button disabled until the exact title is typed; progress/notes warning shown |
| B27 | Dialogs + focus | Visible focus in confirm/Markdown dialogs, Escape closes them, background scroll locked |

## 5f. Phase 4 automated tests (implemented)

`server/tests/search.phase4.test.js` — 18 tests. No owner is created, which proves search is a public read.
Full suite: **71 tests** (18 + 14 + 21 + 18).

| # | Check | Expected |
| --- | --- | --- |
| T52 | missing / blank / repeated `q` | `400 VALIDATION_ERROR` with `details.fields.q` |
| T53 | `q` longer than 200 characters | `400 VALIDATION_ERROR` |
| T54 | title search, case-insensitive | matching question with skill + module names, `matchedIn: "title"`, no `answer` field |
| T55 | tag-only search | both tagged questions, `matchedIn: "tags"`, plain-text excerpt |
| T56 | word inside answer HTML | match after tags are stripped, `matchedIn: "answer"` |
| T57 | markup names (`strong`, `h2`, `code`) | zero results — markup is never searchable |
| T58 | multi-term query (`java heap`) | every term required; only the question containing both matches |
| T59 | ranking (`hashmap`) | title match before answer-only match |
| T60 | no match / regex characters (`c++`, `(java`) | honest empty list, no `500` |
| T61 | 55 matching questions | `total: 55`, 50 results, `truncated: true` |
| T62 | skill filter / module filter / contradictory filters | only that skill/module; contradiction → empty |
| T63 | malformed and unknown filter ids | `400 INVALID_ID` / `404 NOT_FOUND` |
| T64 | response body | no stored answer HTML, only snippet text |

## 5g. Manual browser QA — Phase 4

The browser automation tool was still disconnected, so these are **not** verified yet:

| # | Path | Expected |
| --- | --- | --- |
| B28 | Sidebar / mobile header / Home | A Search entry exists in all three; each opens `/search` |
| B29 | `/search` typing | Results appear after ~300 ms; no layout jump; the input keeps focus while typing |
| B30 | Answer-only term (`metaspace`, `bytecode`) | Result shows the question, skill / module context and a highlighted snippet; opening it shows the lesson |
| B31 | No match and skill filter | Honest "No matches" with clear action; filter narrows results and stays after refresh |
| B32 | URL + Refresh | `?q=...&skillId=...` is updated (replace, not per keystroke back-stack entries) and a refresh reproduces the search |
| B33 | 360 px + keyboard | Search form/result cards fit without horizontal scroll; Tab reaches input, filter, clear and result links |

## 5h. Phases 5–14 automated tests (handoff snapshot)

These suites use `lms_test` only and run in one process
(`node --test --test-concurrency=1 "tests/**/*.test.js"` from `server/`). The Phase 5–14 handoff run
(2026-12-17) reported **143 tests, 143 passed, 0 failed, 33 suites, ~126 s** (see section 5j for those
details). That total is historical: the current suite is **282 tests / 58 suites** including the
post-14 extension suites and HTML/CSS course suites listed in section 5k. The handoff client build then
emitted 1,807 modules and has since been rebuilt (**1870 modules** on the current tree).

| Phase | Suite | Tests | What is covered |
| --- | --- | --- | --- |
| 5 | `export.phase5.test.js` | 9 | Loader order; unknown scope/malformed id/missing record; all nine scope × format combinations as real non-empty files with matching MIME; DOCX headings/table/code/order; PPTX cover + question slide + labelled continuation slides; unsupported format/scope codes; public access without a session; empty-module DOCX |
| 6 | `moduleTypes.phase6.test.js` | 5 | Every answer returned in stored order by `/api/modules/:id/content`; summary endpoint still free of answers; all five types accepted and an unknown type rejected; missing module `404` / malformed id `400`; empty module works |
| 7 | `backup.phase7.test.js` | 10 | Owner session required; versioned snapshot with content + study state and no secrets; real export accepted and destination counts reported without writing; broken references, duplicate ids and invalid fields collected; non-object rejected; exact `REPLACE` confirmation required and nothing written on invalid input; replace restores content, sanitises answers, keeps order and study state; pre-restore snapshot written first; full export/restore round trip preserves ids and counts; restore into an empty destination |
| 8 | `progress.phase8.test.js` | 7 | Owner session required; honest default state; done/undone leaves favourite, note and revision untouched; non-boolean/malformed id/unknown question rejected; overall + skill + module aggregation with real counts; another owner's state never counted; zero questions → 0% (also asserts `favoriteQuestionIds`) |
| 9 | `favorites.phase9.test.js` | 7 | Owner session required; toggle touches only `favorite`; bad values/unknown questions rejected; list has context and plain-text snippets; search inside favourites uses all-terms plain-text rules; another owner's favourites excluded and unstarred items dropped; query validation |
| 10 | `notes.phase10.test.js` | 5 | Owner session required; save/update/clear leaves other study fields alone; 20 000 chars accepted, longer/non-text rejected; malformed id and missing question rejected; notes never leak into public reads, search/favourites snippets or module content |
| 11 | `revision.phase11.test.js` | 8 | Owner session required; `got-it`/`review` persisted and other fields preserved; bad results/malformed ids/unknown questions rejected; default query returns only `review` cards with context + answer; `scope=all` returns every question in order with persisted results and missed count; skill/module filters incl. contradictory pair; another owner's results excluded; scope, filters and repeated params validated |
| 12 | `import.phase12.test.js` | 8 | Owner session required for preview and commit; destination, format, content shape and row limit validated; Markdown splits only on `##` outside fences and keeps deeper headings; Markdown without a heading gives a row error and writes nothing; JSON arrays/objects with row errors and Markdown answers + tags; plain text splits on `---` with first-line title and preserved line breaks; existing and in-file duplicates via normalised titles; commit creates only new rows, sanitises answers, appends order and is idempotent on retry |
| 13 | `prompts.phase13.test.js` | 9 | Public list from `prompt` modules only in module then item order with module/skill context, tags and tag counts; `plainText` keeps `{{placeholders}}`, entities and code-block indentation/blank lines/fences byte-for-byte; title search case-insensitive with all terms required and answer/tag-only words ignored; tag normalisation, single-tag filtering, combined `q` + `tag`, facet over the title-filtered set; clearing restores all; empty library payload; repeated/overlong `q`/`tag` rejected; 205 items → total 205, 200 returned, `truncated: true`; `/api/modules/:id/content` exposes `plainText` |
| 14 | `release.phase14.test.js` | 4 | Clean-DB J1 journey (owner creates skill/modules/questions via API, sanitisation, public reads, search, prompt library, stats); study done/favourite/note/revision independence, progress aggregates, favourites/revision lists, notes absent from all public reads, all nine exports cover question × 3 formats plus module/skill/prompt; Markdown import preview (no write) → commit → idempotent retry with fenced `##` kept in the answer, backup export contains prompt source unchanged, validate dry-run, `REPLACE` required, restore replaces post-backup changes, pre-restore safety snapshot exists, ids/order/study state restored; version/endpoints, 404 route, `INVALID_ID`/`NOT_FOUND`, 401 on protected reads/writes, `409 HAS_CHILDREN` delete guards and question→study/guest/note-board cascade |

Manual additions per phase when changing code:

- After any export change: re-run `export.phase5.test.js` and open one DOCX and one PPTX in a desktop viewer.
- After any study-field change: run progress, favourites, notes and revision suites together (they share
  `studystates` and must not overwrite each other).
- After any import parser change: run `import.phase12.test.js`; add a fenced-code `##` case if the splitter
  changes.
- After any content model change: run the backup round-trip test and an export test together.
- After any prompt-library or copy-text change: run `prompts.phase13.test.js` and `release.phase14.test.js`;
  the `plainText` exact-string assertions guard `{{placeholders}}` and code-block bytes.
- Before any release/handoff: run the full suite with `npm --prefix server test` and `vite build`;
  `release.phase14.test.js` is the clean-DB workflow plus backup round trip.

## 5i. Manual browser QA — Phases 5–14 (unverified)

The desktop browser automation tool was still disconnected for these phases, so every item below is
**not yet verified**; run them once a browser is connected (or by hand):

| # | Phase | Path | Expected |
| --- | --- | --- | --- |
| B34 | 5 | Export menu on question, module and skill pages | Three formats (PDF / Word / PowerPoint); each downloads a non-empty file with a `learn-with-suman-…` filename; notes are absent |
| B35 | 5 | Open the downloaded PDF, DOCX and PPTX | Readable layout; PPTX has a cover, question slides and labelled continuations; no missing text |
| B36 | 6 | Create/view `notes`, `cheatsheet`, `roadmap` and `prompt` modules | Each uses its own reader layout; loading/empty/error+Retry states work; Q&A unchanged |
| B37 | 6 | Prompt card Copy button | Copies the full plain-text prompt with placeholders, line breaks and fences; feedback appears |
| B38 | 7 | `/admin/backup` → Download backup | Saves a versioned JSON file containing content + study state and no owner/password fields |
| B39 | 7 | Choose file → Validate → type `REPLACE` → Restore | Preview shows counts/errors with no write; wrong confirmation disables restore; restore reports counts and a `pre-restore-*.json` snapshot exists in `server/backups/` |
| B40 | 8 | Mark a lesson done | Lesson, module, skill and Home progress bars/counts and sidebar done marker update; survives reload |
| B41 | 8 | Unmark the lesson; sign out | Counts drop back; signed-out view shows no owner study state or fake percentages |
| B42 | 9 | Star toggle on lesson/list/sidebar; `/favorites` | Starred item appears in `/favorites`; search inside favourites works; unstar removes it; failure shows inline error and keeps old state |
| B43 | 10 | Type a note → wait ~800 ms; type again while saving; go offline → Retry; reload with unsaved note; Clear note | Saved chip after pause, latest draft wins, error chip + Retry works, unload warning appears, clear empties the note; nothing leaks in search or public views |
| B44 | 11 | `/revision` full round | Missed count shown; start session; hidden answer → Show answer → Got it / Review again → Previous / Next → summary → Repeat missed; results persist after reload and missed count updates |
| B45 | 12 | `/admin/import` with JSON, Markdown (with a fenced `##` inside code) and `---` text | Preview lists status/duplicates/errors without writing; Import creates only new rows; a second Import skips all as duplicates |
| B46 | 13 | `/prompts` from the sidebar **Prompts** entry | Cards from every prompt module appear with title, tag pills, skill/module links and a short preview; **Show full prompt** expands to the full rendered answer and **Collapse** returns to preview; an empty library shows the honest "No prompts yet" guidance |
| B47 | 13 | Title typing + tag chips + refresh | Results update after ~300 ms; the URL carries `?q=&tag=` (replace, not one history entry per keystroke); clicking a chip narrows to that tag and combines with the title search; **All**, clicking the active chip again, the input clear button and **Clear filters** restore every prompt; a refresh reproduces the same filtered view; a no-match filter shows the honest empty state with a clear action; counts and the "showing the first 200" note are real |
| B48 | 13 | **Copy prompt** on `/prompts` and inside a prompt-type module page | Paste into a text editor: `{{topic}}` placeholders, line breaks and code-block indentation/fences match the saved prompt exactly; no viewer text such as "Copy" or a language label is pasted; the button briefly shows **Copied** and the status is announced; the original prompt source survives a backup → restore round trip |
| B49 | 14 | Release walkthrough in a desktop browser | 360 px and desktop layouts have no page-level horizontal scroll; light/dark theme survives reload; skip link, Tab order and focus rings work on learner + admin forms; an expired/invalid session on admin sends you to `/admin/login` with the intended path remembered and no data loss; missing question/module/skill/admin URLs show the not-found panels; exports open in desktop viewers; import and backup/restore work through the UI |

B19–B33 from Phases 3–4 also remain unverified.

## 5j. Phase 14 release verification (2026-12-17)

| Check | Result |
| --- | --- |
| Server syntax ("lint equivalent" — no ESLint config exists) | `node --check` on all **76** server JS files (src, tests, scripts) → 0 failures |
| Full API suite | **143 tests, 143 passed, 0 failed, 33 suites, ~126 s** via `node --test --test-concurrency=1 "tests/**/*.test.js"` from `server/`, all against `lms_test` (18 + 14 + 21 + 18 + 9 + 5 + 10 + 7 + 7 + 5 + 8 + 8 + 9 + 4) |
| Release suite (`release.phase14.test.js`) | 4/4 passed — clean-DB J1 journey; study/privacy/all exports; Markdown import + backup validate/restore round trip with pre-restore snapshot; API surface, 401s, 404/400 errors and `409 HAS_CHILDREN` guards and question cascade cleanup |
| Client production build | **passed** — `vite build` 1 807 modules; learner JS 437.65 kB (gzip 130.24 kB); lazy editor chunk 437.48 kB (gzip 138.26 kB); CSS 29.38 kB (gzip 6.60 kB) |
| Source hygiene | no `console.log(`, `TODO`, `FIXME` or `debugger` in server or client source; no stray temp files; `.gitignore` covers `.env`, `server/backups/`, `dist/`, logs and caches |
| Live read-only API check (API started briefly then stopped) | `GET /api/health` → `200`, status `ok`, version `0.14.0`, db `connected`/`lms`; `GET /api` lists `GET /api/prompts?q=&tag=`; `/api/skills` → 1 skill; `/api/prompts` → `total: 0`, limit 200 (honest empty); `/api/search?q=java` → `total: 1`; `/api/study/progress`, `/api/backup/export`, `/api/admin/stats` without a session → `401`. Port 5000 was free again after the check. |
| Live data safety | the real `lms` database was not modified — all automated writes went to `lms_test`; the live check made only unauthenticated GETs (no login, no writes) |
| Docs completion | README covers prerequisites, quick start, owner creation, env table, API table, browser checks, import examples, export dependencies, backup/recovery, MongoDB/port troubleshooting and roadmap; phase/status docs updated |

Still unverified (requires physical devices or a manual pass): B19–B49, including real-device responsive
layout, screen readers, keyboard behaviour on mobile, session expiry in the UI, missing-page panels,
viewer opening of exported files, and the Phase 13 Copy prompt action in a real clipboard. The Chromium
Playwright matrix now covers the responsive routes, keyboard dialogs and copy payload automatically.

## 5k. Post-14 extensions and current verification (updated 2027-01-01)

These extensions were added after the original 14-phase handoff. Their suites are included in the
current **282 server tests / 58 suites** and **67 client tests**; the Chromium Playwright/axe suite
contains **83 tests** (account-settings + rendered background contrast added to the 73-test baseline;
last clean run **83/83 passed**, 22.0 min, in [`PROGRESS.md`](../PROGRESS.md) before the HTML/CSS
content additions, and not re-run for those content-only changes).

| Area | Suite(s) | Coverage |
| --- | --- | --- |
| Hybrid file courses + Content Manager | `content.phase16.test.js` (9), `contentMetadata.test.js` (3), `javaSkeleton.test.js` (6), `javaMaterialImport.test.js` (4), `javaAuthoredCompletion.test.js` (2), `htmlCourse.test.js` (2), `cssCourse.test.js` (3), `trackerTopics.test.js` (2), `moduleColors.test.js` (3) | file registry schema/IDs/order, unified content reads, owner-only unpublished detail/report, Java six-part/61-module skeleton and import/completion manifests, HTML 5/20/26 course, complete CSS 8-part/34-module/40-article course (all public, 83 entities, tracker 40/40, final wrap-up), tracker/topic/color metadata, content validation |
| Hybrid content study + backup | `contentStudy.phase17.test.js` (6) | content study defaults/field isolation/owner auth/400-404 validation; merged progress excluding references and pending/draft; merged favorites/revision/search with `source`/`href` and no answer HTML leak; backup export/validate/restore of optional `contentStudyStates` |
| Admin system status | `adminSystem.test.js` (2) | owner-only `/api/admin/system` checks, runtime/db/content summary, public 401 behavior |
| Answer sanitization | `answerSanitizer.test.js` (included in the current 58-suite total) | server-side allow-list/sanitization edge cases; render-time DOMPurify remains the second layer |
| Learner accounts + private account/settings APIs | `accountSettings.test.js` plus `userAccounts`, `userStudy`, `noteBoards`, `adminUsers` (all included in the current 282/58 total) | registered learner sign-up/login, account/owner isolation, `X-LWS-Account` binding/`409 ACCOUNT_CHANGED`, study/favourite/note/revision/note-board persistence, owner learner review, profile/avatar/preferences/revision conflicts, password change/session revoke, personal export/stats, private/no-store responses |
| Dark theme, light freeze, backgrounds, preferences, highlight | `client/tests/highlightCode.test.js`, `lightThemeFreeze.test.js`, `pages.test.js`, `pageThemes.test.js`, `backgroundPalette.test.js`, `customBackground.test.js`, `workspaceColors.test.js`, `preferences.test.js`, `themeStorage.test.js`, `sidebarStorage.test.js`, `resizableLayout.test.js`, `contentTree.test.js`, `requestPool.test.js`, `topicNotes.test.js`, `apiBase.test.js`, `validation.test.js` | **67 tests** covering lazy highlight.js + escaping + language coverage, frozen light snapshot and CSS/JS hygiene guards, 25 route→identity mappings, dark `--dc-*`/`--dk-*` primitives, 16-token dark `--pg*` blocks, unique learner/admin palettes, luminance hierarchy, blue-channel safeguard, computed WCAG contrast, background palette ownership/registry/custom tints, preference defaults/validation/migration, `lms-theme` light/dark/system pre-paint/persistence contract, sidebar/resizable layout storage, note helpers, shared content-tree helpers and in-flight request deduplication |
| Content inventory | `npm --prefix server run content:validate` | **1519 entities, 0 errors** (137 containers + 1382 articles/references; 1270 published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons); see [content-testing.md](./content-testing.md) |

### Route-level manual QA still pending

Playwright + axe cover Chromium (local Chrome) across both themes and 320–3840 px, including the screens
below; real devices, Firefox/WebKit and screen readers still require manual checks. After starting the
server and client, manually check:

| Area | Path / action | Expected |
| --- | --- | --- |
| Dark theme at widths | 390 / 768 / 1024 / 1440 px on Home, Courses, lesson reader, Search, Favorites, Revision, Prompts, sign-in, admin dashboard/Content Manager/backup/API status | No horizontal page scroll, readable charcoal surfaces, distinct learner families, shared admin foundation, visible focus, no flash of wrong theme on reload |
| Theme toggle + persistence | Toggle on several routes, reload | `lms-theme` persists, pre-paint class matches, both themes preserve layout and semantic colours |
| Syntax highlighting | Lesson/article with Java/Spring/JS/Python/SQL fences, unknown fence, plaintext | Expected token classes, escaped HTML, dark code palette, Copy copies original bytes/newlines |
| Hybrid courses + study | `/courses/file%3Ajava`, open lesson reader, mark done/favorite, add note, revise, reload | 6 parts/61 modules, reader TOC/progress, study state persists for owner, public view hides private notes/pending/draft content |
| Content Manager + API status | `/admin/content`, `/admin/api` as owner and signed out | Owner-only access, real counts/validation, pagination/filters, honest unauthorized redirect |
| Owner sign-in | `/admin/login` with configured owner, sign out, wrong password | Correct display name in shell, generic error on failure, rate limit/cookie behavior, placeholder is only a hint |
| Production | `/api/health` and site after Vercel/Render deploy | Health `ok`/db connected, current frontend bundle (including hint/theme), sign-in works |

Browser/manual results must be recorded honestly in `PROGRESS.md`; do not mark these as passed from
node tests or a successful build alone.

## 6. Debugging playbook

### API returns 500
1. Read the terminal running `npm --prefix server run dev` — the `errorHandler` logs the real cause.
2. Reproduce with `Invoke-RestMethod` to separate UI from API.
3. Check `GET /api/health` for DB state.

### UI stuck on "Loading"
1. DevTools → Network: did the request leave? status? CORS?
2. Is `VITE_API_URL` correct? Vite only reads `.env` at startup — restart after editing.
3. Check the API terminal for an unhandled rejection.

### `db.state: "disconnected"`
`Get-Service MongoDB` → `Start-Service MongoDB` → restart the API (the connection is established at boot).

### Port in use
```powershell
Get-NetTCPConnection -LocalPort 5000 -State Listen | Select-Object OwningProcess
Get-Process -Id <OwningProcess>
Stop-Process -Id <OwningProcess> -Force
```

### Data looks wrong
```powershell
mongosh "mongodb://127.0.0.1:27017/lms" --eval "db.skills.find().sort({order:1}).toArray()"
```
Remember the API derives counts by aggregation — a stale `moduleCount` usually means the aggregation, not
the data.

### Suspected XSS in a pasted answer
1. Inspect the stored HTML: `db.questions.findOne({_id:ObjectId("<id>")}).answer`.
2. If `<script>`/`on*` survived, the sanitiser was bypassed on write — fix `services/answerSanitizer.js`
   and re-save the record.
3. Confirm DOMPurify still strips it at render.

## 7. QA checklist template (copy per phase)

```
Phase: N
Automated: [ ] server tests  [ ] client tests  [ ] content:validate  [ ] client build
Manual:    [ ] happy path    [ ] empty state  [ ] error + retry
           [ ] refresh       [ ] restart      [ ] 390/768/1024/1440px  [ ] light + dark mode
           [ ] keyboard      [ ] unauth write blocked  [ ] screen reader spot-check
Data:      [ ] counts match mongosh  [ ] no orphan records  [ ] backup taken (if writes)
Verdict:   passed / partial / blocked  → PROGRESS.md updated
```

## 8. Regression risks to re-check every phase

- Ordering (always `order` + `_id`).
- Counts on Home/skill/module after adding or deleting content.
- Direct question URL after refresh.
- Session expiry mid-edit: a `401` redirects to sign-in and unsaved editor text is lost (known limit).
- Exports after a schema or type change (Phase 5+).
- Backup round trip after any new field (Phase 7+).
- Account isolation and `sessionVersion`: password change/session revoke invalidates old cookies; a stale
  `X-LWS-Account` header returns `409 ACCOUNT_CHANGED`; preference saves keep optimistic revisions and
  never overwrite a newer server row.
- Theme/background contract: frozen light tokens, dark palettes/blue-channel safeguard, semantic/code
  colours unchanged by backgrounds, System mode reacts to OS changes, preference attributes only change
  sizing/spacing/motion, and `prefers-reduced-motion` wins.
- Account menu/sidebar layout: closed `<details>` panels must not leak layout boxes into the footer;
  compact/mobile menus must remain keyboard reachable and contain focus; repeated account/settings checks
  should cover both learner and admin shells across desktop/collapsed/mobile.

## 9. Honesty rules for reporting

- A green build is not a tested workflow. Report them separately.
- Report the exact command and its output, including failures.
- If a check was skipped (e.g. visual PDF inspection), say so explicitly.
- Never claim a browser check was performed if only `curl` was run.

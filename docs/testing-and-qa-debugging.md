# Testing, QA and Debugging — Personal MERN LMS

> **Current automated status (2026-12-18):** **179 tests in 18 files, 179 passed, 0 failed, 37 suites**
> (~112 s) against `lms_test`, including `contentStudy.phase17.test.js` (6 tests for content study,
> merged progress/favorites/revision/search and backup), the Java skeleton/import suites and
> `content.phase16.test.js`. Client production build passed (1,819 modules). Manual browser checks
> B19–B49 plus the newer course-reader/study/Content Manager walkthroughs remain unverified. Sections
> below preserve earlier phase history.

## 1. Test layers

| Layer | Tool | Where | Runs against |
| --- | --- | --- | --- |
| Unit / API integration | `node:test` + `supertest` | `server/tests/` | `lms_test` |
| Build verification | `vite build` | `client/` | static |
| Manual browser QA | Chrome/Edge | checklist below | real `lms` data |
| Data integrity | `mongosh` queries | manual | `lms` (read-only) |
| Export inspection | open generated files | manual (Phase 5 implemented) | generated output |

## 2. Commands

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"

npm --prefix server test          # API tests (lms_test only)
npm --prefix client run build     # production build must succeed
npm --prefix server run dev       # terminal A
npm --prefix client run dev       # terminal B
```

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

## 5h. Phases 5–14 automated tests (implemented)

All new suites use `lms_test` only and run in one process
(`node --test --test-concurrency=1 "tests/**/*.test.js"` from `server/`). Latest full run (2026-12-17):
**143 tests, 143 passed, 0 failed, 33 suites, ~126 s** (see section 5j for the release-run details). The client
production build was also re-run and passed (1 807 modules; learner JS 437.65 kB / gzip 130.24 kB; lazy
editor 437.48 kB / gzip 138.26 kB; CSS 29.38 kB / gzip 6.60 kB).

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
| 14 | `release.phase14.test.js` | 4 | Clean-DB J1 journey (owner creates skill/modules/questions via API, sanitisation, public reads, search, prompt library, stats); study done/favourite/note/revision independence, progress aggregates, favourites/revision lists, notes absent from all public reads, all nine exports cover question × 3 formats plus module/skill/prompt; Markdown import preview (no write) → commit → idempotent retry with fenced `##` kept in the answer, backup export contains prompt source unchanged, validate dry-run, `REPLACE` required, restore replaces post-backup changes, pre-restore safety snapshot exists, ids/order/study state restored; version/endpoints, 404 route, `INVALID_ID`/`NOT_FOUND`, 401 on protected reads/writes, `409 HAS_CHILDREN` delete guards and question→study-state cascade |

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
| Release suite (`release.phase14.test.js`) | 4/4 passed — clean-DB J1 journey; study/privacy/all exports; Markdown import + backup validate/restore round trip with pre-restore snapshot; API surface, 401s, 404/400 errors and `409 HAS_CHILDREN` guards |
| Client production build | **passed** — `vite build` 1 807 modules; learner JS 437.65 kB (gzip 130.24 kB); lazy editor chunk 437.48 kB (gzip 138.26 kB); CSS 29.38 kB (gzip 6.60 kB) |
| Source hygiene | no `console.log(`, `TODO`, `FIXME` or `debugger` in server or client source; no stray temp files; `.gitignore` covers `.env`, `server/backups/`, `dist/`, logs and caches |
| Live read-only API check (API started briefly then stopped) | `GET /api/health` → `200`, status `ok`, version `0.14.0`, db `connected`/`lms`; `GET /api` lists `GET /api/prompts?q=&tag=`; `/api/skills` → 1 skill; `/api/prompts` → `total: 0`, limit 200 (honest empty); `/api/search?q=java` → `total: 1`; `/api/study/progress`, `/api/backup/export`, `/api/admin/stats` without a session → `401`. Port 5000 was free again after the check. |
| Live data safety | the real `lms` database was not modified — all automated writes went to `lms_test`; the live check made only unauthenticated GETs (no login, no writes) |
| Docs completion | README covers prerequisites, quick start, owner creation, env table, API table, browser checks, import examples, export dependencies, backup/recovery, MongoDB/port troubleshooting and roadmap; phase/status docs updated |

Still unverified (needs a connected desktop browser or manual pass): B19–B49, including responsive layout,
dark mode, keyboard/focus behaviour, session expiry in the UI, missing-page panels, viewer opening of
exported files, and the Phase 13 Copy prompt action in a real clipboard.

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
Automated: [ ] server tests  [ ] client build
Manual:    [ ] happy path    [ ] empty state  [ ] error + retry
           [ ] refresh       [ ] restart      [ ] 360px       [ ] dark mode
           [ ] keyboard      [ ] unauth write blocked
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

## 9. Honesty rules for reporting

- A green build is not a tested workflow. Report them separately.
- Report the exact command and its output, including failures.
- If a check was skipped (e.g. visual PDF inspection), say so explicitly.
- Never claim a browser check was performed if only `curl` was run.

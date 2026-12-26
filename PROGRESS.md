# PROGRESS — Learn With Suman (Personal MERN LMS)

Durable phase log. A new session should read this file first, then compare it with the actual code.
No passwords, tokens or personal learning content belong in this file.

> **Historical entries note:** phase logs below are retained as written at their snapshot dates. Older
> statements such as "client has no automated tests", "181 tests", "1,821 modules" or pending-topic counts
> are superseded by the current entries at the top and by the current code. Current verified totals are
> 242 server tests / 54 suites, 47 client tests, 1384 content entities / 0 validation errors, 1204 published
> learning articles / 0 pending topics, a passing client build, and 70 Playwright browser tests
> defined in Chromium (targeted run coverage is recorded in the latest entries).

## Optional learner accounts, account note boards and admin user review — 2026-12-26

**Verdict: passed (server suite 242/242, client unit suite 47/47, lint, production build, content validation, full 70-test Playwright browser matrix in one run, and a manual browser pass of the new /login flow: sign-up, server-persisted note, admin review); Firefox/WebKit, physical devices and screen-reader QA not run.**

- **Behaviour:** sign-in/sign-up is optional. Browsing without an account is unchanged: guests keep checkbox
  progress in the signed `lms_guest` cookie and notes in `sessionStorage` for the browser session
  (existing design decision: viewer checkbox progress stays on the guest system). The new public `/login`
  page toggles sign-in/sign-up; sign-up creates a `users` document, signs the browser in (`201` + the
  `lms_session` cookie) and gives the learner server-side storage for private study data (question and
  file-article study state, favourites, private notes, revision results, sticky/side note boards). The
  owner still logs in at `/admin/login` (exact credentials required for the admin studio); `/login`
  also accepts owner credentials and sends the owner to `/admin`. The sidebar shows **Sign in** when
  signed out and the account name + **Sign out** when signed in; the Admin studio link is hidden for
  learners.
- **Backend:** new `User` model (bcrypt cost 12, username 3–60 normalised and unique across `owners` and
  `users`, password 8–72, `displayName` ≤ 80), new `NoteBoard` model (sticky/side boards, unique
  `(ownerId, kind, topicId)`), `POST /api/auth/register` (rate-limited 10/hour/IP, counted before
  validation; owner usernames rejected with `409 DUPLICATE`), dual `POST /api/auth/login` with
  `kind: "owner" | "user"` in the JWT (legacy kindless tokens remain owner sessions), `requireAccount`
  for favourites/notes/revision and note boards, `requireOwner` now rejects `kind: "user"` tokens,
  `studyScope` accepts user ids, note boards `GET/PUT /api/study/boards/:kind/:topicId`, and owner-only
  `GET /api/admin/users` + `GET /api/admin/users/:userId/study`. Unknown username and wrong password
  return the same generic `401`. Existing `studystates`/`contentstudystates` need no migration
  (`ownerId` stores the account `_id`).
- **Storage split:** accounts store everything server-side. A viewer with an existing `localStorage` note
  copy (legacy keys `lws:topic-notes:<id>` / `lws:topic-note:<id>`, `lws:session-note:<id>`) seeds the
  session copy once and the original local copy is never rewritten or removed; on sign-in the client
  imports the session note into the server copy once (only when the server copy is empty) and then
  autosaves server-side.
- **Files:** server new `models/User.js`, `models/NoteBoard.js`, `middleware/requireAccount.js`,
  `controllers/noteBoardController.js`, `controllers/adminUsersController.js`, tests
  `userAccounts.test.js`, `userStudy.test.js`, `noteBoards.test.js`, `adminUsers.test.js`; modified
  `controllers/authController.js`, `services/authService.js`, `middleware/requireOwner.js`,
  `middleware/requireLearner.js`, `services/studyScope.js`, `controllers/studyController.js`,
  `controllers/contentStudyController.js`, `routes/auth.js`, `routes/study.js`, `routes/admin.js`,
  `routes/index.js`, `utils/serialize.js`, `middleware/loginRateLimit.js`; client
  `context/AuthContext.jsx`, `context/StudyContext.jsx`, `api/auth.js`, `api/lms.js`, `api/admin.js`,
  new `utilities/noteBoard.js`, new `utilities/sideNotes.js`, `components/NoteEditor.jsx`,
  `components/SideNotes.jsx`, `components/TopicStickyNote.jsx`, `components/Sidebar.jsx`,
  new `pages/LoginPage.jsx`, `pages/FavoritesPage.jsx`, `pages/RevisionPage.jsx`,
  `pages/admin/AdminLoginPage.jsx`, `pages/admin/AdminLearnersPage.jsx`, `routes/AppRoutes.jsx`,
  `config/pages.js`, `tests/pages.test.js`; docs in `README.md`, `PROGRESS.md`, `docs/api.md`,
  `docs/database.md`, `docs/authentication-and-security.md`, `docs/architecture.md`,
  `docs/feature-development.md`, `docs/content-testing.md`, `docs/readme.md`,
  `docs/project-requirements-document.md`, `docs/design.md`, `LMS_Agent_Guide.md`, `docs/agents.md`,
  `client/README.md`.
- **Verified:**
  - `npm --prefix server test` → 242 tests / 54 suites, 242 passed, 0 failed (`lms_test` only).
  - `npm --prefix client test` → 47 tests, 47 passed, 0 failed.
  - `npm run lint` → passed (client + server; fixed the `SideNotes` new-note focus effect and removed dead
    code in `adminUsersController.js`).
  - `npm --prefix client run build` → passed (1847 modules, no chunk-size warning).
  - `npm --prefix server run content:validate` → 1384 entities, 0 errors.
  - `npm --prefix client run test:browser` → 70/70 passed (full matrix in one run: layout-overlap 12,
    responsive 34, sidebar 3, study-checkboxes 6, topic-notes 6, workflows 4).
  - Manual browser pass against the disposable `lms_browser_test` server (one-off Playwright script,
    removed afterwards): sign-up at `/login` → account name + **Sign out** in the sidebar; a private
    note on a question autosaved (status "Saved") and survived reload (server storage); after owner
    sign-in at `/admin/login`, `/admin/learners` listed the registered user and the expanded detail
    showed the stored note.
- **Not verified:** Firefox/WebKit, physical devices, mobile keyboards and screen-reader QA.
- **Next action:** commit; all changes remain uncommitted.
- **Suggested commit message:** `feat(auth): add optional learner accounts with server-side notes and admin review`

## Guest checkbox progress + admin learner progress — 2026-12-25

**Verdict: passed (server suite, client unit suite, lint, production build, content validation and targeted Chromium browser/DB checks including guest persistence, isolation and admin reset); full 70-test browser matrix in one run, Firefox/WebKit, physical devices and screen-reader QA not run.**

- **Behaviour:** signed-out visitors no longer get disabled checkboxes. `StudyContext` automatically calls
  `POST /api/study/guest/session`, which mints an anonymous `guest_<uuid>` identity in a signed HttpOnly
  `lms_guest` cookie (`SameSite=Lax`, `Secure` in production, default 365 days via `GUEST_SESSION_DAYS`).
  The same large clickable checkbox blocks now work for guests on database questions and published file
  learning articles, persist in MongoDB across reloads in that browser, and clear the row when unchecked.
  Guests only persist `done`; favourites, notes, revision, admin, content writes, backup and auth remain
  owner-only (`signedIn`/`requireOwner`), while done controls use `canTrack`/`trackingReason`/`requireLearner`.
  An owner cookie always wins; a guest token placed in `lms_session` is rejected, and stale/expired guest
  cookies are recovered by bootstrapping a fresh anonymous browser session.
- **Backend:** separate `GuestStudyState` and `GuestContentStudyState` collections keep guest rows isolated
  from owner `StudyState` / `ContentStudyState` (never merged). Added `requireLearner` and
  `studyScope`; owner and guest progress routes now share the learner scope while owner-only fields stay
  untouched. Added owner-only `GET /api/admin/guests` and `DELETE /api/admin/guests/:guestId/progress`;
  reset deletes both question and file guest rows. Question deletion now also cascades guest question rows.
  Owner backup compatibility is unchanged (anonymous guest rows are intentionally not exported).
- **Admin UI:** new `/admin/learners` page (reusing the `admin-dashboard` page identity to keep frozen theme
  snapshots unchanged) shows the owner’s own progress across database skills and every file course, plus
  each anonymous guest browser with last activity, completed-item links and an inline confirmation/reset
  flow. `AdminShell` adds the **Learner progress** nav item under Overview. Pre-existing owner edits in
  `client/src/components/ExportMenu.jsx` / `client/e2e/layout-overlap.spec.js` remain untouched.
- **Files:** server `config/env.js`, `services/authService.js`, `services/guestService.js`,
  `middleware/requireOwner.js`, new `middleware/requireLearner.js`, new `services/studyScope.js`, new
  `models/GuestStudyState.js`, new `models/GuestContentStudyState.js`, `controllers/studyController.js`,
  `controllers/contentStudyController.js`, `services/contentStudyService.js`, new
  `controllers/guestController.js`, `controllers/questionController.js`, `routes/study.js`,
  `routes/admin.js`, `routes/index.js`, new `tests/guestStudy.phase18.test.js`; client
  `context/StudyContext.jsx`, `api/lms.js`, `api/client.js`, `api/admin.js`, checkbox consumers
  (`CoursesPage`, `ModulePage`, `SkillPage`, `CourseSyllabus`, `ModuleTypeReader`, `PromptCard`),
  `components/StudyControls.jsx`, `components/course/ArticleReader.jsx`, new
  `pages/admin/AdminLearnersPage.jsx`, `layouts/AdminShell.jsx`, `routes/AppRoutes.jsx`,
  `config/pages.js`, `tests/pages.test.js`, rewritten `e2e/study-checkboxes.spec.js`; docs in
  `PROGRESS.md`, `client/README.md`, `docs/api.md`, `docs/database.md`,
  `docs/authentication-and-security.md`, `docs/architecture.md`, `docs/project-requirements-document.md`,
  `docs/readme.md`, `docs/content-testing.md`.
- **Verified:**
  - `npm --prefix server test` → 199 tests / 42 suites, 199 passed, 0 failed (`lms_test` only), including
    new `guestStudy.phase18.test.js` (9 tests: cookie bootstrap/reuse, question+file persistence, bulk
    toggles/delete-on-uncheck, guest/owner isolation, owner-only boundaries, tampered cookies, admin
    listing/reset and question-delete cleanup).
  - `npm --prefix client test` → 47 tests, 47 passed, 0 failed.
  - `npm run lint` → passed (client + server).
  - `npm --prefix client run build` → passed (1844 modules; main JS 300.66 kB / gzip 95.66 kB, lazy editor
    436.86 kB / gzip 138.28 kB, CSS 89.95 kB / gzip 17.71 kB).
  - `npm --prefix server run content:validate` → 1384 entities, 0 errors.
  - `npm --prefix client run test:browser -- e2e/study-checkboxes.spec.js` → 7/7 passed (guest block-edge
    click + question and file-article reload persistence, owner persistence + module bulk, failed-save
    optimistic rollback, guest isolation from another browser and owner, admin list/visible own progress/
    reset propagating to guest, and guest owner-only API/admin route boundaries).
  - `npx playwright test --list` → 70 tests in 6 files; `git diff --check` → no whitespace errors.
- **Not verified:** full 70-test Playwright matrix in one run, Firefox/WebKit, physical devices, mobile
  keyboards and screen-reader QA.
- **Next action:** optional full browser-suite/release pass and commit; all changes remain uncommitted.
- **Suggested commit message:** `feat(study): add guest checkbox progress and admin learner progress`

## Clickable study checkbox blocks + persisted progress — 2026-12-25

**Verdict: passed (client unit tests, lint, build, server regression suite and targeted Chromium browser/DB persistence checks); full 67-test browser matrix, Firefox/WebKit, physical devices and screen-reader QA not run.**

- **Diagnosis:** the checkbox worked only when the 16 px native `<input>` was clicked precisely, and the
  controlled input visually reset to its old value until the save request plus full progress refresh
  finished, which made the block feel unclickable and slow.
- **Behaviour:** `StudyDoneCheckbox` now wraps the native checkbox in a `<label class="study-check">`
  click target of `36×36px` on desktop and `44×44px` at `≤639px` / coarse pointers; the whole block
  (including padding around the 20 px checkbox) toggles it. The checked state updates optimistically on
  click, shows a small saving spinner, and rolls back with an error marker if the save fails. Single and
  bulk toggles update the shared done-id lists optimistically in `StudyContext`, then confirm with the
  server and refresh; failures restore the previous ids.
- **Persistence:** progress still writes through the owner-only study endpoints to MongoDB
  (`StudyState` for database questions, `ContentStudyState` for file articles) and loads from
  `GET /api/study/progress` on reload. Added browser tests confirm both single-question and file-article
  toggles survive full page reload and that module bulk checkboxes update descendant topics.
- **Files:** `client/src/components/StudyDoneCheckbox.jsx`,
  `client/src/context/StudyContext.jsx`, `client/src/styles/components/forms.css`, layout alignment in
  `client/src/components/course/CourseSyllabus.jsx`, `client/src/pages/CoursesPage.jsx`,
  `client/src/pages/ModulePage.jsx`, `client/src/components/PromptCard.jsx`,
  `client/src/components/ModuleTypeReader.jsx`; new `client/e2e/study-checkboxes.spec.js`; docs in
  `client/README.md` and `PROGRESS.md`. Existing owner edits in `client/src/components/ExportMenu.jsx`
  and `client/e2e/layout-overlap.spec.js` remain untouched.
- **Verified:**
  - `npm --prefix client test` → 47 tests, 47 passed, 0 failed (run before final e2e addition; unit suite
    unchanged by this pass).
  - `npm run lint` → passed.
  - `npm --prefix client run build` → passed (1843 modules; main JS 297.99 kB / gzip 94.86 kB).
  - `npm --prefix server test` → 190 tests / 38 suites, 190 passed, 0 failed (`lms_test` only).
  - `npm --prefix client run test:browser -- e2e/study-checkboxes.spec.js` → 4/4 passed, covering the
    signed-out disabled state + reason + 36 px block, owner block-edge click + DB API + reload
    persistence + restore (including the module bulk checkbox), failed-save optimistic rollback + error,
    and file-article persistence across reload.
  - `npm --prefix client run test:browser -- e2e/layout-overlap.spec.js e2e/sidebar.spec.js` → 15/15
    passed.
  - `npm --prefix client run test:browser -- e2e/workflows.spec.js e2e/topic-notes.spec.js` → 10/10
    passed.
  - Visual screenshot check of `/courses/file%3Ajava` in light/dark at `1440×900` and mobile `390×844`
    (touch block measured `44×44px`).
- **Not verified:** full 67-test Playwright suite in one run (responsive spec not re-run in this pass),
  Firefox/WebKit, physical devices, mobile keyboards and screen-reader QA.
- **Next action:** optional full browser-suite/release pass and commit.
- **Suggested commit message:** `fix(study): enlarge checkbox targets and optimistically persist progress`

## Collapsible learner sidebar — 2026-12-25

**Verdict: passed (client unit tests, lint, build and targeted Chromium browser checks including light/dark and mobile); full Playwright matrix, Firefox/WebKit, physical devices and screen-reader/touch-keyboard QA not run.**

- **Behaviour:** the learner desktop sidebar now has an open/close button at the top right beside the
  `Learn With Suman` brand. Open mode keeps the existing labels, progress card, question-skill list and
  footer text. Closed mode is a `72px` (`4.5rem`) icon rail with tooltips (`title`) on primary links,
  brand, admin link, theme toggle and compact API status; section titles, progress card, question-skill
  list, brand text and footer labels are hidden. The main grid column expands/shrinks with a `200ms`
  transition. The choice persists in `localStorage['lms-sidebar-collapsed']` (`true`/`false`) across
  refresh. Mobile behaviour is unchanged: the desktop sidebar is hidden below `lg`, and the existing
  header/bottom-bar menu buttons open the full expanded sidebar in the drawer. All chrome uses existing
  page/semantic tokens, so both themes are supported without token changes.
- **Client files:** `client/src/components/Sidebar.jsx`, `client/src/components/ApiStatus.jsx`
  (optional `compact` prop), `client/src/layouts/AppShell.jsx`, `client/src/styles/layouts/shell.css`,
  new `client/src/utilities/sidebarStorage.js`, new `client/tests/sidebarStorage.test.js`, new
  `client/e2e/sidebar.spec.js`, plus docs in `client/README.md` and `docs/design.md`.
  Existing owner edits in `client/src/components/ExportMenu.jsx` and
  `client/e2e/layout-overlap.spec.js` remain untouched. `AdminShell` was intentionally left unchanged.
- **Verified:**
  - `npm --prefix client test` → 47 tests, 47 passed, 0 failed (2 new sidebar-storage tests).
  - `npm run lint` → passed.
  - `npm --prefix client run build` → passed (1843 modules; main JS 297.91 kB / gzip 94.83 kB, lazy
    editor 436.86 kB / gzip 138.29 kB, CSS 88.80 kB / gzip 17.56 kB).
  - Chromium Playwright against isolated `lms_browser_test`:
    `npm --prefix client run test:browser -- e2e/sidebar.spec.js e2e/layout-overlap.spec.js` → 15/15
    passed (3 new sidebar checks: desktop collapse/expand/persistence/tooltips/width/transition,
    dark short-viewport icon-rail overflow/overlap checks, mobile drawer; 12 existing layout-overlap
    checks). After adding the transition-property assertion, `e2e/sidebar.spec.js` was re-run → 3/3
    passed.
  - `npm --prefix client run test:browser -- e2e/responsive.spec.js -g "drawers contain focus|accessibility scans"`
    → 2/2 passed (drawer focus/Escape/restore/resize and axe learner/admin/editor/login/modal scans in
    both themes).
  - Visual screenshot inspection in Chromium at 1440×900 for open and closed states in light and dark
    themes confirmed no brand truncation and no clipping.
- **Not verified:** full 63-test Playwright suite (responsive route matrix, workflows and topic-note
  specs were not re-run in this pass), Firefox/WebKit, physical devices, mobile keyboards and
  screen-reader QA.
- **Next action:** none required for this request; optional follow-up is a full browser-suite/release
  pass and commit.
- **Suggested commit message:** `feat(sidebar): add persisted collapsible desktop navigation`

## Module/topic study checkboxes — 2026-12-25

**Verdict: passed (server, client, build, lint, content validation and Chromium browser checks); real-device/Firefox/WebKit/screen-reader QA not run.**

- **Behaviour:** native `StudyDoneCheckbox` checkboxes appear beside parts, modules/submodules and
  markable learning topics in the course syllabus and course overview, beside each saved item on Q&A
  module pages, beside item headings in notes/cheatsheet/roadmap readers, on prompt cards and beside
  modules on skill pages. Owner ticks persist privately (`done` only); part/module checkboxes derive
  checked/indeterminate state from descendant topics and toggle them in one bulk request. Signed-out
  visitors see disabled checkboxes labelled/titled with the sign-in reason. References, pending and
  draft file topics remain unmarkable and excluded from totals.
- **Server:** new owner-only `PUT /api/study/progress/bulk` (`{ ids, done }`) validates up to 2000 mixed
  `file:` article and Mongo question ids before writing, rejects malformed/missing/unpublished ids without
  partial writes, and preserves favourite/note/revision fields through `$setOnInsert`; route is declared
  before dynamic `/:questionId` routes and listed in `/api`. Files:
  `server/src/controllers/studyController.js`, `server/src/routes/study.js`,
  `server/src/routes/index.js`, `server/tests/contentStudy.phase17.test.js`.
- **Client:** new `client/src/components/StudyDoneCheckbox.jsx`; markable helpers in
  `client/src/utilities/contentTree.js`; bulk API/context wiring in `client/src/api/lms.js` and
  `client/src/context/StudyContext.jsx`; checkbox integration in
  `client/src/components/course/CourseSyllabus.jsx`, `client/src/pages/CoursesPage.jsx`,
  `client/src/pages/ModulePage.jsx`, `client/src/components/ModuleTypeReader.jsx`,
  `client/src/components/PromptCard.jsx` and `client/src/pages/SkillPage.jsx`; tests in
  `client/tests/contentTree.test.js`. Docs updated: `docs/api.md`, `PROGRESS.md`. Existing owner edits in
  `client/src/components/ExportMenu.jsx` and `client/e2e/layout-overlap.spec.js` were preserved untouched.
- **Verified:**
  - `node --test --test-concurrency=1 tests/contentStudy.phase17.test.js` from `server/` → 9/9 passed.
  - `npm --prefix server test` → 190 tests / 38 suites, 190 passed, 0 failed (~167 s, `lms_test` only).
  - `npm --prefix client test` → 45 tests, 45 passed, 0 failed.
  - `npm --prefix client run build` → passed (1842 modules; main JS 295.20 kB / gzip 94.17 kB, lazy editor
    436.86 kB / gzip 138.29 kB, CSS 87.88 kB / gzip 17.42 kB).
  - `npm run lint` → passed; `git diff --check` → no whitespace errors;
    `npm --prefix server run content:validate` → 1384 entities, 0 errors.
  - Chromium Playwright against isolated `lms_browser_test`: `workflows.spec.js` +
    `layout-overlap.spec.js` → 16/16 passed; ad-hoc checkbox spec (removed after run) → 3/3 passed,
    covering bulk module toggle persistence, checkboxes on all five module types plus course
    overview/syllabus, and the disabled signed-out state with sign-in reason.
- **Not verified:** full 60-test Playwright suite (responsive/topic-notes files were not re-run), Firefox/WebKit,
  physical devices, mobile keyboards and screen-reader QA.
- **Next action:** none required for this request; optional follow-up is a full browser-suite/release pass
  and commit.
- **Suggested commit message:** `feat(study): add owner progress checkboxes to course modules and topics`

## Admin login cross-site cookie fix + Vercel API proxy — 2026-12-20

**Verdict: fixed in code and unit/browser tested locally; production confirmation blocked (needs the owner password and a Vercel redeploy).**

- **Diagnosis:** the deployed frontend (`client-five-tawny-26.vercel.app`) was built with
  `VITE_API_URL=https://learn-with-suman.onrender.com/api`. Live probes showed `/api/health` ok
  (database connected) and `/api/auth/login` returning `401 Incorrect username or password` for a
  deliberate wrong credential, so the API, database and CORS preflight are healthy. The session
  cookie is `HttpOnly` + `SameSite=Lax`, so a browser on `vercel.app` never sends it on XHR to
  `onrender.com` (a different site), and third-party cookie blocking can drop it entirely: login
  appeared to work but the owner was never retained.
- **Fix:** `client/vercel.json` now rewrites `/api/:path*` to the Render API before the SPA fallback;
  new `client/src/utilities/apiBase.js` resolves the base URL (loopback alignment preserved, HTTPS
  pages use the same-origin `/api` even if a cross-origin URL was configured, plain-HTTP LAN dev keeps
  an explicit URL); `client/src/api/client.js` uses it.
- **Verified:** client **38/38** tests (4 new `apiBase` cases), workflow Playwright suite **4/4**
  (real UI login, session, CRUD, study, import, backup/restore), production build passed.
- **Action needed:** redeploy the Vercel frontend from this branch/main so the rewrite and client
  code go live (optionally set `VITE_API_URL=/api` in the Vercel dashboard), then verify owner login
  in a browser. The Render API needs no change.

## Documentation, config and CI refresh — 2026-12-19

**Verdict: documentation/config updated; automated checks passed; browser/visual QA remains unverified.**

- Refreshed the product/app documentation set to match the current code and dark redesign, without
  editing course content under `server/content/` or preserved sources under `docs/sources/`:
  `README.md`, `client/README.md`, `client/src/pages/admin/README.md`, `LMS_Agent_Guide.md`, `docs/agents.md`,
  `docs/readme.md`, `docs/design.md`, `docs/architecture.md`, `docs/database.md`, `docs/api.md`,
  `docs/integration.md`, `docs/setup.md`, `docs/deployment.md`, `docs/authentication-and-security.md`,
  `docs/testing-and-qa-debugging.md`, `docs/feature-development.md`, `docs/project-implementation.md`,
  `docs/project-requirements-document.md`, `docs/content-architecture.md`, `docs/content-schema.md`,
  `docs/content-testing.md`, `docs/content-authoring-rules.md`, `docs/adding-learning-answers.md`,
  `docs/java-material-import.md`, `docs/java-skeleton-verification.md`, `docs/syllabus-implementation.md`
  and `docs/mcp-connection.md`.
- Documented the current state: 185 server tests / 37 suites (`lms_test`), 29 client tests in 5 files,
  content validation 1384 entities / 0 errors (1204 published learning articles, 112 references, 0 pending),
  client build 1834 modules; post-14 hybrid courses/Content Manager, content study and optional backup
  state, lazy syntax highlighting, admin API status, owner display-name/username behaviour, and the
  charcoal dark-theme contract (five token layers, frozen light snapshot, centralized dark primitives,
  16-token `--pg*` blocks, shared admin foundation, dark code palette, contrast/luminance/blue-channel
  safeguards, no hardcoded JS/JSX colour literals, no new `!important`, Tailwind `<alpha-value>` and
  `lms-theme` pre-paint contract). Historical phase/audit snapshots are retained with current-state
  banners where needed.
- Security/config hygiene: removed a tracked real MongoDB Atlas connection string from
  `server/.env.production.example` and replaced it with a placeholder plus rotation guidance (the value is
  not reproduced anywhere in this log); updated `server/.env.example` comments to describe the local
  database and file-course split. **Recommendation: rotate the exposed Atlas credential and review Atlas
  access lists — the credential still exists in Git history commit `80adeb8`, so deleting it from the tip
  does not revoke it.** Real `.env` / `.env.production` files and `server/backups/` remain git-ignored and
  no secret values were read into documentation.
- CI/scripts: added `npm test` to the client job in `.github/workflows/ci.yml`; added root
  `test:client` and included client tests in `prod:check` in `package.json`.
- Verified this pass: `npm --prefix server run content:validate` → `{"count": 1384, "errors": []}`;
  `npm --prefix client test` → **29 tests, 29 passed, 0 failed**; `npm --prefix client run build` → passed
  in 9.62 s, **1834 modules** (main JS 535.91 kB / gzip 152.22 kB, lazy editor 436.96 kB / gzip 138.18 kB,
  CSS 83.50 kB / gzip 16.38 kB; existing >500 kB warning only); `git diff --check` → no whitespace errors
  (only CRLF normalization notices). The server suite was separately verified earlier on 2026-12-19:
  **185 tests, 185 passed, 0 failed, 37 suites** (~110 s) against `lms_test`.
- Not verified: real-browser/visual QA for B19–B49, course-reader/study/Content Manager/API status
  walkthroughs, and the charcoal dark theme at 390/768/1024/1440 px. No browser/Playwright/axe/Lighthouse
  tooling is available; manual QA remains pending. Production owner login was verified earlier on
  2026-12-19, but the Vercel frontend still needs a redeploy to pick up the latest hint/theme changes.
- Changes left uncommitted as requested.

## Owner account credentials update — 2026-12-19

- Updated the ignored local env files (`server/.env`, `server/.env.production`) and the owner
  document so the admin username is `Suman` (stored normalised as `suman`) and the display name is
  `Suman Jhanp`. Credentials are intentionally not recorded here.
- Local `lms`: updated the existing single owner document in place (same `_id`, preserving all
  study-state ownership) and verified the new password hash. Backup written under
  `server/backups/owner-backup-local-*.json`.
- Production Atlas `lms`: had zero owner documents; created one owner with the configured username
  and display name and verified the password hash. Backup record written under
  `server/backups/owner-backup-production-*.json`.
- `client/src/pages/admin/AdminLoginPage.jsx`: username placeholder changed from `owner` to
  `Suman`. The `owner:create` script remains generic and tests keep their own `lms_test` fixtures.
- Verified: `owner:create` reports `suman` already exists (no-op) for local and production env;
  local `/api/auth/login` + `/api/auth/me` succeed; server `auth.phase2.test.js` 15/15 passed;
  client tests 29/29 passed. `npm --prefix client run build` passed after the placeholder change.
- If the deployment host (for example Render) stores `OWNER_*` variables in its dashboard, update
  them there too for future `owner:create` runs; login itself uses the database owner document.

## Dark neutral theme redesign — 2026-12-19

**Verdict: passed (automated checks and production build); browser/visual verification unverified.**
Goal: replace the old navy dark theme with accessible charcoal per-page dark palettes, calm reading
surfaces, consistent dark buttons/forms/badges and an independent dark code palette, while keeping
light mode completely unchanged and preserving layout/functionality/JSX structure.

### Completed

- **Light mode frozen:** existing light raw values, `:root` tokens and all 21 light `[data-page]` blocks
  are byte-for-byte unchanged; new light aliases equal existing light colours. Snapshot fixture
  `client/tests/fixtures/lightTheme.snapshot.json` locks them.
- **Centralized dark primitives (`themes/palette.css`):** added `--dc-*` charcoal surfaces/text/teal
  accent states/semantic/code tokens, per-page `--dk-<page>-*` families (bg/sidebar/card/elevated/hover/
  border/identity, sign-in bg-end) and the shared admin foundation plus admin identity tokens; removed the
  old navy `--d-deep`/`--d-night` dark anchors. `--d1`–`--d4` remain only as reference.
- **Global dark theme (`themes/dark.css`):** maps charcoal surfaces, text hierarchy
  (heading/body/secondary/muted/placeholder/disabled), control border `#8A97AD`, teal accent states,
  semantic families (success/danger/warning/info/favorite with soft/hover/pressed where needed), overlay
  and shadow.
- **Page dark blocks (`pages/identities.css`):** all 21 dark blocks now declare 16 `--pg*` roles via
  `var(--dk-* | --dc-*)`; added a dark-only bridge mapping `--bg`, `--surface`, `--surface-2`,
  `--surface-hover`, `--surface-sidebar`, `--divider` and `--border` to the active page. Learner pages
  have unique charcoal families; admin pages share the admin foundation and vary identity colour.
- **Code palette (`tokens.css`, `learning/code.css`, `learning/prose.css`, `admin/editor.css`):** dark
  code surfaces/header/border/text/line numbers and syntax tokens (`#111315`, `#191C20`, `#34383E`,
  `#E3E6EB`, `#C9A7F5`, `#A8D5A2`, `#EDB985`, `#9BA7B4`, `#8DD6CD`, `#D7DCE3`, `#E4C58C`, `#939CA8`);
  dark code header band and prose/editor placeholders; light code untouched.
- **Components/forms:** dark-only overrides in `components/forms.css` (input bg `--pg-input`, placeholder,
  disabled text, autofill), `components/surfaces.css` (dark card hover), `base.css` (focus ring token,
  dark scrollbars), `Button.jsx` (dark hover/pressed/disabled/outline/module states) and `Badge.jsx`
  (dark soft semantic backgrounds); added matching Tailwind color tokens while preserving
  `<alpha-value>`.
- **Metadata/tests:** `config/pages.js` dark metadata is now `foundation: 'charcoal'`,
  `elevation: 'layered'` with updated depth labels. `tests/pageThemes.test.js` now resolves `var()`,
  asserts exact palette/token mappings, centralization, 16-token dark blocks, unique learner/admin
  families, surface luminance hierarchy, blue-channel safeguard and expanded WCAG checks.
  `tests/lightThemeFreeze.test.js` locks light snapshots and scans JS/JSX/CSS for hardcoded colours,
  new `!important`, import order and theme-key/pre-paint contract. `tests/pages.test.js` updated.
- **Docs:** updated `docs/design.md`, `client/README.md`, `client/src/pages/README.md`,
  `client/src/pages/admin/README.md` and root `README.md` to remove stale navy/D4 descriptions and
  document the charcoal palettes, admin foundation, code palette, bridge and verification limits.

### Verification

```powershell
npm --prefix client test
# 29/29 tests passed

npm --prefix client run build
# passed: 1834 modules; CSS 83.50 kB (gzip 16.38 kB), up from 66.86 kB (13.79 kB);
# main JS 535.91 kB (gzip 152.22 kB), up from 535.25 kB; existing >500 kB chunk warning remains.
```

Not verified: browser rendering/screenshots, Playwright, axe, Lighthouse, manual keyboard/theme
walkthrough at 390/768/1024/1440 px, and live backend/MongoDB flows (no browser automation or UI audit
tools available in this session). No server code or database data was changed. No commit, push, merge or
deploy was performed; branch is `design/dark-neutral-theme`.

Suggested commit: `feat(client): redesign dark theme with charcoal per-page palettes`.

## Roadmap completeness audit — 2026-12-18

**Verdict: partially complete content; full answers are not verified.** Compared the newly attached
Java + DSA + Placement roadmap with the file-course registry. All six parts and 61 modules exist,
but 162 learning entries still have empty pending bodies: 100 company prompts, 40 Exception Handling
practice prompts, 20 SQL prompts and two DSA outline entries (Directed and undirected graphs;
Insert, search and delete operations). Published article counts do not establish answer depth.

- Created root `mss.md` with comments/checklists, all 162 pending file links, a 61-module inventory,
  all 632 roadmap requirements (including 42 Part 5 concepts) and text-based answer-detail checks
  for all 350 DSA roadmap topics. Checks are review signals, not correctness certification.
- Archived the exact attachment as `docs/sources/java-placement-roadmap-audit.txt`.
- Added `server/scripts/audit-java-roadmap.js`; rerun with
  `node server/scripts/audit-java-roadmap.js`. It reads course files and writes only `mss.md`.
- Registry unchanged: 1204 learning articles, 1042 published, 162 pending, 112 references.
- Actual validation: `npm.cmd --prefix server run content:validate` returned 1384 entities / 0 errors;
  `node --test --test-concurrency=1 tests/javaSkeleton.test.js tests/javaMaterialImport.test.js`
  from `server/` passed 10/10; audit script syntax check passed; report links and requirement/pending
  row counts checked. No application code or lesson bodies changed; no database access was needed.
- Remaining: supply/review missing answers, expand incomplete explanations and implementations,
  manually review combined-topic/OOP project coverage, compile/check Java examples and perform browser QA.
  The audit did not inspect private MongoDB content or verify all published answers semantically.
- Suggested commit: `docs: audit Java placement roadmap coverage and missing answers`.

Last updated: 2026-12-20 — responsive/performance extension completed (187/187 server tests, 38/38
client tests, 42/42 Playwright tests in Chromium, Lighthouse performance 100 with CLS 0.000), and the
admin-login cross-site cookie issue fixed via the Vercel `/api` proxy. Phases 0–14 complete, plus hybrid
file+DB course reader/study integration, Java material import, Modules 1–12 content, DSA Part 2 Modules
1–23 content and all supplied Java answers (1204/1204 learning topics published). Physical devices,
Firefox/WebKit, screen readers and the older B19–B49 browser walkthroughs remain unverified.

---

## Status overview

| Phase | Feature | Status |
| --- | --- | --- |
| 0 | Documentation set + scaffolding | ✅ complete |
| 1 | Backend verification, MongoDB, read API, React read UI | ✅ complete |
| 2 | Owner login + admin dashboard | ✅ complete |
| 3 | Content management + paste editor | ✅ complete |
| 4 | Learner experience + search | ✅ complete |
| 5 | PDF / Word / PowerPoint export | ✅ complete (UI checks unverified) |
| 6 | Five module types | ✅ complete (UI checks unverified) |
| 7 | Backup and restore | ✅ complete (UI checks unverified) |
| 8 | Progress | ✅ complete (UI checks unverified) |
| 9 | Favorites | ✅ complete (UI checks unverified) |
| 10 | My notes | ✅ complete (UI checks unverified) |
| 11 | Revision mode | ✅ complete (UI checks unverified) |
| 12 | Bulk import | ✅ complete (UI checks unverified) |
| 13 | Prompt library | ✅ complete (UI checks unverified) |
| 14 | Release checks and handoff | ✅ complete (automated checks; browser checks unverified) |
| 15–25 | Hybrid DB + file courses, Java import/Module 1, reader + file study state | 🟡 core reader/study done; mixed-source CRUD/assets/watcher/manual QA pending |

---

## Hotfix 2026-12-17 — login and session persistence

**Symptoms reported:** `401 Unauthorized` on `/api/auth/me`, `/api/study/progress`, `/api/admin/stats`, and
sign-in failing in the browser.

### Root causes

1. **Rate limiter state was exhausted and counted successful logins.** The running API process
   (`node src/index.js`, started 01:39) still had the old in-memory limiter, which incremented on every
   `/api/auth/login` call (even successful ones), never reset after a successful sign-in, and had already
   passed 10 attempts from this IP. Live login returned `429 TOO_MANY_ATTEMPTS` regardless of credentials.
   The counter lives in process memory, so restarting the API clears it.
2. **Wrong credentials were being tried.** The real owner in `lms` is `owner` (one document) and its bcrypt
   hash matches the local `server/.env` `OWNER_PASSWORD` (verified with `bcrypt.compare`, no secrets
   printed). The old sample credentials that used to be in `.env.example` are not the account in `lms`.
   A failed check correctly returns `401 UNAUTHORIZED` with the generic message.
3. **Loopback host mismatch dropped the session cookie.** The cookie is host-only and `SameSite=Lax`.
   Opening the UI at `http://localhost:5173` while `VITE_API_URL` is `http://127.0.0.1:5000/api` makes the
   browser store the cookie for `127.0.0.1` but never send it from a `localhost` page, so a `200` login was
   followed by `401` on `/api/auth/me`, `/api/study/progress` and `/api/admin/stats`.

### Fixes

- `server/src/middleware/loginRateLimit.js`: only `401` credential failures count toward the 10-per-15-min
  limit; a successful sign-in clears that IP's counter; blocked requests return `429` plus `Retry-After`.
  Exports `recordFailedLogin` / `clearFailedLogins` for the login controller.
- `server/src/controllers/authController.js`: records a failure for an unknown username or wrong password
  (same generic `401` message) and clears failures on success.
- `client/src/api/client.js`: aligns a loopback API base URL with the browser page host
  (`localhost` ↔ `127.0.0.1`) when resolving `apiBaseUrl`, so the `SameSite=Lax` cookie stays same-site on
  either loopback spelling. CORS/CSP/cookie flags unchanged; `withCredentials: true` was already set.
- `server/tests/auth.phase2.test.js`: added regression test — 9 failures then success clears the quota,
  then 10 failures are 401 and the 11th attempt is `429` with `Retry-After` (auth suite 14 → 15 tests).

### Verification (live API against `lms`, 2026-12-17)

- Owner check: 1 owner document, username `owner`, env password matches stored bcrypt hash; counts
  skills 1, modules 1, questions 1, study states 0 (no content changed).
- API restarted: old process stopped, new `node src/index.js` on `127.0.0.1:5000`; `/api/health` 200,
  version `0.14.0`, db connected/`lms`.
- Anonymous GET `/api/auth/me`, `/api/study/progress`, `/api/admin/stats` → `401 UNAUTHORIZED`.
- Wrong password → `401 UNAUTHORIZED` `Incorrect username or password.`, no `Set-Cookie`.
- Valid `.env` credentials (`Origin: http://127.0.0.1:5173`) → `200` + HttpOnly/SameSite=Lax cookie; with
  cookie: `/api/auth/me` 200, `/api/study/progress` 200 (`0/1`), `/api/admin/stats` 200
  (`skills 1, modules 1, questions 1`).
- Same flow through `http://localhost:5000` with `Origin: http://localhost:5173` (what the aligned client
  uses when the page is opened on `localhost`) → login 200 and all three protected GETs 200.
- `POST /api/auth/logout` → 204 and clears the cookie. (The JWT is stateless and not revoked server-side;
  replaying an old cookie value still works until expiry — existing documented limitation; browsers drop
  the cookie on logout.)
- Single-suite auth test: **15/15 passed** (`node --test --test-concurrency=1 tests/auth.phase2.test.js`).
- Full suite: **153 tests, 153 passed, 0 failed, 33 suites (~116 s)** via
  `node --test --test-concurrency=1 "tests/**/*.test.js"` from `server/` (includes the new
  `content.phase16.test.js`). Two earlier full-suite attempts failed only because a concurrent process
  cleared `lms_test` mid-run (`DocumentNotFoundError` on `Owner.save()` and duplicate owner inserts); the
  isolated rerun passed.
- Client production build: passed (1,810 modules; learner JS 443.57 kB / gzip 130.71 kB).
- Docs updated: `README.md` (counts, rate-limit semantics, troubleshooting rows), `docs/integration.md`
  (loopback host alignment), `docs/authentication-and-security.md` (limiter semantics, 15 tests).
- `.env.example` placeholders were scrubbed earlier in the README update; `server/.env` untouched.

**How to sign in:** open <http://127.0.0.1:5173> (or `http://localhost:5173`; the client now adapts), go
to `/admin/login`, and use the `OWNER_USERNAME` / `OWNER_PASSWORD` values from local `server/.env`.
If the API returns `429 TOO_MANY_ATTEMPTS`, wait for the 15-minute window or restart the API.

---

## Phase 0 — Documentation and scaffolding

**Completed**

- Created the full documentation set in `docs/`:
  `project-requirements-document.md`, `design.md`, `architecture.md`, `database.md`, `api.md`,
  `agents.md`, `project-implementation.md`, `setup.md`, `feature-development.md`,
  `authentication-and-security.md`, `mcp-connection.md`, `integration.md`,
  `testing-and-qa-debugging.md`, `readme.md`.
- Root `README.md`, `PROGRESS.md`, `.gitignore`, convenience `package.json`.
- `server/` and `client/` package manifests (JavaScript, npm, ESM).

**Notes**

- Real `.env` files were created locally from the `.env.example` files and are git-ignored.

---

## Phase 1 — Verify the backend and connect React ✅ PASSED

### Implemented behaviour

**Server** (`server/`)

- Express 4 app on `127.0.0.1:5000`, `helmet`, allow-listed CORS with credentials, 2 MB JSON limit,
  `x-request-id` on every response.
- MongoDB connection at boot with a 5 s selection timeout, visible failure (no in-memory fallback).
- Models with the documented indexes:
  - `Skill` — unique normalised name, ordered list index.
  - `Module` — `skillId`, type enum (`qa|notes|cheatsheet|roadmap|prompt`), unique title per skill,
    ordered child index.
  - `Question` — `moduleId`, tags, ordered child index, tags index, text index (`question_search`).
  - `StudyState` — unique `(ownerId, questionId)`. It was not registered in Phase 1; Phase 2 registers it
    because the admin dashboard counts it, so an **empty** `studystates` collection with its indexes exists
    now. No documents are written until Phases 8–10.
- Read endpoints:
  `GET /api/health`, `/api/skills`, `/api/skills/:id`, `/api/modules?skillId=`, `/api/modules/:id`,
  `/api/questions?moduleId=`, `/api/questions/:id`, plus `GET /api`.
- Counts computed with one aggregation per request (`utils/counts.js`) — no per-row queries.
- Stable error envelope `{ error: { code, message, requestId } }`; 400/404/409/413/503 mapping.
- **No write endpoints.** `POST /api/skills` returns `404 ROUTE_NOT_FOUND` (asserted in tests).

**Client** (`client/`)

- Vite + React 18 + React Router + Tailwind (CSS-variable colour tokens, `darkMode: 'class'`).
- `AppShell`: fixed desktop sidebar, mobile drawer (Escape + overlay close, scroll lock), skip link,
  focus moved to `<main>` on navigation.
- Pages: Home (real counts), Skill (ordered modules), Module (question sidebar + answer pane with
  `?q=` selection kept in the URL), Question (direct link with breadcrumbs), 404.
- `useApiResource`: abort on unmount/dep change, ignores cancellations, `reload()` for Retry.
- `AnswerRenderer`: DOMPurify allow-list + DOM-based enhancement adding a Copy button per code block
  (copies original text incl. indentation), language label and table scroll wrapper.
- Explicit loading (skeletons), empty, error + Retry states; `ApiStatus` indicator in the sidebar.
- Light/dark theme remembered in `localStorage`, applied before first paint.

**Demo data**

- `server/scripts/seed-sample.js` — idempotent upserts by normalised name/title. Never overwrites or
  deletes. Creates `Java` → `Java Fundamentals` → `What is Java?` with the exact sample answer
  (heading, list, table, fenced Java code).

### Files created (main)

```
server/src/index.js, app.js
server/src/config/{env.js, db.js}
server/src/models/{Skill,Module,Question,StudyState}.js
server/src/controllers/{skill,module,question}Controller.js
server/src/routes/{index,health,skills,modules,questions}.js
server/src/middleware/{asyncHandler,errorHandler,notFound,requestId}.js
server/src/utils/{logger,httpError,normalize,serialize,counts}.js
server/scripts/seed-sample.js
server/tests/helpers/testDb.js, server/tests/api.phase1.test.js
server/.env.example, server/package.json

client/src/{main.jsx,App.jsx}
client/src/api/{client.js,lms.js}
client/src/components/{AnswerRenderer,ApiStatus,Badge,Breadcrumbs,Button,EmptyState,ErrorState,
  LessonArticle,LessonView,LoadingState,NotFoundBlock,PageHeader,Sidebar,ThemeToggle,TypeBadge}.jsx
client/src/context/{ThemeContext,SkillsContext}.jsx
client/src/layouts/AppShell.jsx
client/src/pages/{HomePage,SkillPage,ModulePage,QuestionPage,NotFoundPage}.jsx
client/src/routes/AppRoutes.jsx
client/src/styles/index.css
client/src/utilities/{useApiResource,enhanceAnswer,format,moduleTypes}.js
client/{index.html,vite.config.js,tailwind.config.js,postcss.config.js,.env.example,package.json}
```

### Commands used

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install
npm --prefix client install
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
npm --prefix server run dev        # API on 127.0.0.1:5000
npm --prefix client run dev        # UI on 127.0.0.1:5173
npm --prefix server run seed:sample
npm --prefix server test
npm --prefix client run build
```

Environment: MongoDB already running as a local service on `127.0.0.1:27017`. Node 24.18.0, npm 12.2.0.
npm blocked esbuild's install script, fixed with `npm --prefix client install-scripts approve esbuild`.

### Checks run — actual results

| Check | Result |
| --- | --- |
| `npm --prefix server test` | **18 tests, 18 passed, 0 failed** (3.4 s) against `lms_test` |
| `npm --prefix client run build` | **passed** — 1662 modules, CSS 19.78 kB, JS 298.35 kB (gzip 99.97 kB) |
| `GET /api/health` | `200`, `db.state = connected`, `db.name = lms` |
| `GET /api/skills` on empty DB | `200`, `data: []` (empty state is real, not mocked) |
| `seed:sample` (first run) | created Java / Java Fundamentals / What is Java? |
| `GET /api/skills` after seed | 1 skill, `moduleCount 1`, `questionCount 1` |
| `GET /api/skills/:id` | skill + 1 module (`type: qa`, `questionCount: 1`) |
| `GET /api/modules?skillId=…` | 1 module, `skillName: Java` |
| `GET /api/questions?moduleId=…` | 1 question, **no `answer` field** in the list |
| `GET /api/questions/:id` | full HTML answer, module, skill, `navigation {previousId, nextId}` |
| `GET /api/skills/000000000000000000000000` | `404 NOT_FOUND` |
| `GET /api/questions/nope` | `400 INVALID_ID` |
| `POST /api/skills` | `404 ROUTE_NOT_FOUND`, `skills` count unchanged |
| Cross-origin `GET` with `Origin: http://127.0.0.1:5173` | `200`, `Access-Control-Allow-Origin` echoed, credentials `true` |
| `OPTIONS` preflight | `204`, methods `GET,POST,PATCH,PUT,DELETE,OPTIONS` |
| Vite dev server | `200` at `/`, `/src/main.jsx` transformed |
| MongoDB indexes | `normalizedName_1`, `order_1__id_1`, `skillId_1_normalizedTitle_1`, `skillId_1_order_1__id_1`, `moduleId_1_order_1__id_1`, `tags_1`, `question_search` |
| API stopped then restarted, question re-fetched | content still returned from MongoDB |

### Bug found and fixed during verification

`GET /api/modules?skillId=…` and `GET /api/questions?moduleId=…` returned
`400 INVALID_ID ("_id" is not a valid id)` **only in the dev server**. Cause:
`mongoose.set('sanitizeFilter', true)` rewrote the internal `$in` operator into `$eq`, so the cast to
ObjectId failed. The test suite did not catch it because tests connected with `mongoose.connect` directly
and never ran that configuration line.

Fix:
- Removed `sanitizeFilter` (all filters in this codebase are built from validated values, never raw user
  objects).
- Added `configureMongoose()` in `server/src/config/db.js` and called it from **both** `connectToDatabase`
  and `tests/helpers/testDb.js`, so test and production configuration can no longer diverge.
- Re-ran the suite: 18/18 still passing, and both filtered endpoints verified manually with real data.

### Checks still unverified (need a browser — no browser tool was connected in this session)

The desktop browser automation tool reported "no desktop browser connected", so these were **not** executed
automatically and must be done by hand:

1. Home empty state appears before seeding.
2. Skill card → module list → answer rendering with table and code block.
3. Copy button copies the Java snippet with indentation (`textContent`, not rendered HTML).
4. Stop API → error state with Retry → restart → Retry recovers.
5. Theme toggle persists after reload.
6. 360 px layout: drawer opens/closes, no page-level horizontal scroll.
7. Keyboard: skip link, Tab order, visible focus ring, Escape closes the drawer.

Manual path is in `README.md` §7 and `docs/testing-and-qa-debugging.md` §5.

### Remaining issues / notes

- `StudyState` is defined but not registered with Mongoose yet (no collection/index until Phase 8). This is
  intentional to avoid an empty collection.
- The seeded answer starts with `<h2>What is Java?</h2>`, so the page shows the title twice. That is the
  exact pasted content from the guide and is preserved verbatim by design.
- No lint script is configured yet; Phase 14 adds it.
- The client has no automated tests; verified by production build + manual browser checks.

### Suggested commit message

```
feat(phase-1): add read-only LMS API, MongoDB models, and React learner read UI

- Express 4 API on 127.0.0.1:5000 with health, skills, modules, questions reads
- Mongoose models and indexes for skills, modules, questions, study state
- React/Vite/Tailwind app with sidebar, breadcrumbs, themes and retry states
- 18 API tests against lms_test; idempotent sample seed script
- Fix $in filtering broken by sanitizeFilter; share mongoose config with tests
```

### Next action

**Phase 2 — Owner login and admin layout.** Add the `owners` collection and `owner:create` script, JWT
session cookie (`lms_session`, HttpOnly, SameSite=Lax, 12 h), login/me/logout endpoints,
`requireOwner` + `requireTrustedOrigin`, `/admin/login` and a protected `/admin` dashboard with real
MongoDB counts.

---

## Phase 2 — Owner login and admin dashboard ✅ PASSED

### Implemented behaviour

**Server** (`server/`)

- `Owner` model: normalised unique `username`, `passwordHash` (bcrypt cost 12, `select: false` so it is
  never returned by a query by default), optional `displayName`, `lastLoginAt`.
- `scripts/create-owner.js` (`npm --prefix server run owner:create`):
  reads `OWNER_USERNAME` / `OWNER_PASSWORD` / `OWNER_DISPLAY_NAME` from `server/.env`, hashes with bcrypt,
  and **refuses to overwrite an existing owner** unless `-- --force` is passed. It never prints the password.
- Session:
  - `POST /api/auth/login` → verifies bcrypt, updates `lastLoginAt`, signs an HS256 JWT
    (`iss: learn-with-suman`, `sub: owner id`, 12 h) and sets it in an **HttpOnly, SameSite=Lax** cookie
    named `lms_session` (`Path=/`, `Max-Age=43200`). `Secure` is off only because local dev is HTTP on
    loopback; it switches on when `NODE_ENV=production`.
  - `GET /api/auth/me` → current owner or `401`.
  - `POST /api/auth/logout` → `204` and an expiring cookie.
- `requireOwner` middleware: missing token → `401 UNAUTHORIZED`; expired → `401 SESSION_EXPIRED` and the
  cookie is cleared; valid token whose owner row is gone → `401`. The owner document is re-read on every
  request, so deleting the owner invalidates live sessions immediately.
- `requireTrustedOrigin`: every non-GET/HEAD/OPTIONS request that carries an `Origin` header must match
  `ALLOWED_ORIGINS`, otherwise `403 FORBIDDEN_ORIGIN` (second CSRF layer behind CORS + SameSite).
- `loginRateLimit`: 10 attempts / 15 minutes per IP, in-memory, returns `429 TOO_MANY_ATTEMPTS`.
- Unknown username and wrong password take the same bcrypt work (dummy hash) and return the identical
  message `Incorrect username or password.`
- `GET /api/admin/stats` (owner only): real `countDocuments` for skills, modules, questions, done,
  favorites and notes, plus the 5 most recently updated questions with skill/module context.
- `JWT_SECRET` is validated at boot: a secret shorter than 32 characters disables sign-in with a clear
  log warning and `503 AUTH_NOT_CONFIGURED` from the login route — the API still serves reads.

**Client** (`client/`)

- `AuthContext`: session state comes only from `GET /api/auth/me` (the cookie is HttpOnly, so nothing is
  stored in `localStorage`). `login()`, `logout()`, `refresh()`; a `401` from any protected call dispatches
  `lms:unauthorized`, which drops the owner state and sends the UI back to sign-in.
- `/admin/login`: real form (username, password, show/hide, disabled while submitting), inline error panel
  with hints for `AUTH_NOT_CONFIGURED` and `TOO_MANY_ATTEMPTS`, redirect back to the page you asked for.
- `RequireOwner` guards `/admin`; while the session check runs it shows a spinner rather than flashing the
  sign-in page.
- `AdminShell`: separate admin chrome (desktop sidebar + mobile drawer), owner name, **View as learner**,
  **Log out**, theme toggle. Only the Dashboard is listed — no dead menu items.
- `/admin` dashboard: six live count tiles, recently updated questions with links, empty state that is
  honest about an empty database, error + Retry, and a short "what this phase added" note.
- Admin 404 page for unknown `/admin/*` routes.

### Files created / changed

```
server/src/models/Owner.js
server/src/services/{passwordService,authService}.js
server/src/middleware/{requireOwner,requireTrustedOrigin,loginRateLimit}.js
server/src/controllers/{authController,adminController}.js
server/src/routes/{auth,admin}.js
server/scripts/create-owner.js
server/tests/helpers/testEnv.js, server/tests/auth.phase2.test.js
server/src/config/env.js            (JWT/session/owner settings, authConfigured)
server/src/app.js                   (cookie-parser, origin check, auth + admin routers)
server/src/routes/index.js          (mounts, endpoint list, version 0.2.0)
server/src/index.js                 (auth boot log)
server/src/utils/httpError.js       (unauthorized / authNotConfigured helpers)
server/src/utils/serialize.js       (serializeOwner)
server/package.json                 (owner:create script, jsonwebtoken/bcryptjs/cookie-parser)

client/src/api/{auth,admin}.js
client/src/context/AuthContext.jsx
client/src/components/RequireOwner.jsx
client/src/layouts/AdminShell.jsx
client/src/pages/admin/{AdminLoginPage,AdminDashboardPage}.jsx
client/src/routes/AppRoutes.jsx     (admin routes)
client/src/App.jsx                  (AuthProvider)
client/src/api/client.js            (401 → lms:unauthorized event)
```

### Commands used

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install jsonwebtoken bcryptjs cookie-parser
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"   # → JWT_SECRET in server/.env
npm --prefix server run owner:create
npm --prefix server test
npm --prefix client run build
```

The real owner credentials live only in `server/.env` (git-ignored). To rotate the password, edit
`OWNER_PASSWORD` there and run `npm --prefix server run owner:create -- --force`.

### Checks run — actual results

| Check | Result |
| --- | --- |
| `npm --prefix server test` | **32 tests, 32 passed** (18 Phase 1 + 14 Phase 2) against `lms_test` |
| `npm --prefix client run build` | **passed** — 1669 modules, CSS 21.55 kB, JS 319.57 kB (gzip 104.80 kB) |
| `owner:create` | created 1 owner; second run reports "already exists" and changes nothing |
| `POST /api/auth/login` (correct) | `200`, owner payload, **no** `passwordHash`, `Set-Cookie: lms_session=…; Max-Age=43200; Path=/; HttpOnly; SameSite=Lax` |
| `POST /api/auth/login` (wrong password / unknown user) | `401 UNAUTHORIZED`, identical message, no cookie |
| `POST /api/auth/login` with missing fields | `400 VALIDATION_ERROR` with per-field messages |
| `POST /api/auth/login` from `http://evil.test` | `403 FORBIDDEN_ORIGIN` |
| 11 failed logins in a row | first 10 → `401`, 11th → `429 TOO_MANY_ATTEMPTS` |
| `GET /api/auth/me` without cookie | `401 UNAUTHORIZED` |
| `GET /api/auth/me` with cookie | `200` — `{ id, username, displayName, lastLoginAt }` |
| forged token (wrong secret) | `401 UNAUTHORIZED` |
| expired token | `401 SESSION_EXPIRED` + cookie-clearing header |
| `GET /api/admin/stats` without cookie | `401` |
| `GET /api/admin/stats` with cookie | `200` — skills 1, modules 1, questions 1, done 0, favorites 0, notes 0 + real recent question |
| `POST /api/auth/logout` | `204`, `lms_session=; Expires=Thu, 01 Jan 1970…` |
| `GET /api/auth/me` after logout | `401` |
| Owner row deleted while a session is live | next request → `401` |
| Phase 1 read endpoints after the change | unchanged, still `200` with real data |

### Bugs found and fixed during this phase

1. **Build failure — wrong relative import depth.** `pages/admin/AdminLoginPage.jsx` imported
   `../components/Button.jsx`; from `pages/admin/` it needs `../../`. Vite failed to resolve it, which is
   exactly why the build is part of every phase check. Fixed and rebuilt.
2. **Dev watcher hit `EADDRINUSE` while files were being edited.** `node --watch` restarted before the old
   listener released port 5000 and then waited for the next change, so the running process could have been
   older than the new routes. Restarted the API deliberately and confirmed `/api/health` reports `0.2.0`
   and auth routes exist before running any manual check.

### Checks still unverified (no browser tool connected this session)

The browser automation tool again reported no connected desktop browser, so these are manual:

1. `/admin` while signed out → redirected to `/admin/login`, and after signing in lands back on `/admin`.
2. Sign-in form: labels, error panel, show/hide password, button disabled while submitting.
3. Refreshing `/admin` keeps the session (cookie is sent automatically).
4. **Log out** → return to `/admin/login`; pressing Back does not restore the dashboard.
5. Dashboard numbers visually match `/api/admin/stats`.
6. 360 px admin drawer opens, closes on overlay/Escape, no horizontal scroll.
7. Keyboard: Tab order, visible focus, error announced (`role="alert"`).

Manual path is in `README.md` §7 and `docs/testing-and-qa-debugging.md`.

### Remaining issues / notes

- The rate limiter is in-memory and per process: restarting the API clears it. Deliberate for a
  single-owner local app (documented in `docs/authentication-and-security.md`).
- `Secure` cookies require HTTPS, which is out of scope for loopback-only local development; the flag is
  already environment-driven for a future deployment.
- The owner account exists in `lms` now. `owners` is not seeded by `seed:sample`, and no test touches `lms`.
- Registering `StudyState` for the dashboard counts created an **empty** `studystates` collection with
  indexes (`ownerId_1`, `questionId_1`, unique `ownerId_1_questionId_1`). No documents exist; Phases 8–10
  will write to it. The two single-field indexes are redundant next to the compound one and can be dropped
  in Phase 8 if they bother you.
- Admin content editors do not exist yet, so the admin menu intentionally has one item.

### Suggested commit message

```
feat(phase-2): add owner authentication and protected admin dashboard

- owners collection + owner:create script (bcrypt cost 12, no password echo)
- login/me/logout with 12h HS256 JWT in HttpOnly SameSite=Lax cookie
- requireOwner, trusted-origin check and 10/15min login rate limit
- GET /api/admin/stats with real MongoDB counts and recent items
- /admin/login, guarded /admin shell and dashboard, 401 auto sign-out
- 14 new API tests on lms_test (32 total); admin UI build passes
```

### Next action

**Phase 3 — Content management and paste editor.** Owner-only writes for skills, modules and questions
(`POST`/`PATCH`/`DELETE`), paste-an-answer editor with preview and sanitisation, reorder support, delete
confirmation, and admin list/detail screens — all behind `requireOwner`, with tests on `lms_test` and a
backup before any change to real content.

---

## Phase 3 — Content management and paste editor ✅ PASSED

### Implemented behaviour

**Server** (`server/`)

- Owner-only write endpoints (every one behind `requireOwner`; the global trusted-origin check already
  covers non-GET requests):
  - `POST /api/skills`, `PATCH /api/skills/:id`, `DELETE /api/skills/:id`,
    `PATCH /api/skills/reorder`
  - `POST /api/modules`, `PATCH /api/modules/:id`, `DELETE /api/modules/:id`,
    `PATCH /api/modules/reorder` (`{ skillId, orderedIds }`)
  - `POST /api/questions`, `PATCH /api/questions/:id`, `DELETE /api/questions/:id`,
    `PATCH /api/questions/reorder` (`{ moduleId, orderedIds }`)
- Validation: trimmed required text with the same maximum lengths as the models, optional descriptions,
  module type enum, tags normalised/deduplicated/capped at 20, and a PATCH with no recognised field
  rejected as `400 VALIDATION_ERROR` instead of silently doing nothing.
- Duplicate protection uses the existing unique indexes **and** an explicit pre-check, so creating
  `" java "` next to `Java` returns `409 DUPLICATE` with a field message. Unknown parents return
  `404 NOT_FOUND`; malformed ids return `400 INVALID_ID`.
- Delete guards: a skill with modules and a module with questions return `409 HAS_CHILDREN` with the real
  child count and change nothing. Deleting a question also deletes that question's private `StudyState`
  rows (cascade), so a later progress feature cannot inherit orphaned state.
- Reorder is an explicit full-list operation: the payload must contain every current sibling exactly once
  (otherwise `400 INVALID_ORDER`), then `order` is rewritten to the array index in one `bulkWrite`.
  Creation without `order` appends at the end.
- **Server-side answer sanitisation** (`services/answerSanitizer.js`, `sanitize-html`):
  allow-list `p, br, h1–h4, strong, b, em, i, u, s, del, ul, ol, li, blockquote, hr, a, code, pre,
  table, thead, tbody, tfoot, tr, th, td, img`; attributes limited per tag (`a[href,title,target,rel]`,
  `img[src,alt,title,width,height]`, `code/pre[class]`, `th/td[colspan,rowspan,scope]`, `ol[start]`).
  Only `http`, `https`, `mailto` and relative links survive; external links get
  `target="_blank" rel="noopener noreferrer nofollow"`. A `<code>` keeps at most one `language-*` class.
  Images allow `http(s)` and `data:` (the JSON body limit caps their size). Every other tag, attribute and
  `javascript:` URL is discarded. Code whitespace inside `<pre>` is preserved byte-for-byte.
- A blank answer, a script-only answer (empty after sanitisation) and an answer over 300 000 characters
  are rejected with `400 VALIDATION_ERROR` naming the `answer` field.
- API version is now `0.3.0`; `GET /api` lists the new endpoints.

**Client** (`client/`)

- Admin menu now has **Dashboard, Skills, Modules, Questions** — every item opens a working screen, no
  dead links. The editor screen is lazy-loaded so TipTap is not in the learner bundle.
- `/admin/skills`: create form, inline edit, delete confirmation, up/down reordering, live module and
  question counts, links into modules, honest empty/error/loading states.
- `/admin/modules`: skill filter kept in the URL, create/edit with the five module types, question counts,
  delete confirmation, reordering, links to the module's questions and "Add question".
- `/admin/questions`: skill → module filters kept in the URL, ordered list, tags and updated date, delete
  confirmation that requires typing the exact question title, reordering, links to the learner view.
- `/admin/questions/new` and `/admin/questions/:id/edit`: one editor screen.
  - **TipTap 2** with the contract toolbar: H2/H3, bold, italic, underline, strikethrough, bullet and
    numbered lists, blockquote, code block, link, image, table (with add/delete row/column/table controls),
    horizontal rule, undo/redo, clear formatting.
  - **Paste Markdown** opens a real dialog, converts Markdown (headings, lists, tables, fenced code) with
    `marked`, sanitises it client-side and inserts it at the cursor. No clipboard permission required.
  - **Preview** uses the exact same sanitised `AnswerRenderer` as the learner page.
  - Save (create or update), Cancel (confirms when dirty), "View as learner", inline saved banner, field
    validation, server error messages mapped to a readable alert, and a `beforeunload` guard while there
    are unsaved changes.
- Shared `ConfirmDialog` (focus handling, Escape, scroll lock, inline error) and `RowControls`
  (accessible arrow/edit/delete buttons with record-specific labels).
- Learner empty states no longer mention a future phase; they point at Admin → Skills / Modules /
  Questions. The dashboard lists the new screens and describes the phase that actually shipped.

### Files created / changed (main)

```
server/src/services/answerSanitizer.js
server/src/utils/contentHelpers.js
server/src/controllers/{skill,module,question}Controller.js   (write handlers)
server/src/routes/{skills,modules,questions}.js                (owner-only writes)
server/src/routes/index.js, server/src/config/env.js           (0.3.0, endpoint list)
server/tests/crud.phase3.test.js, server/tests/api.phase1.test.js (write surface now 401)
server/package.json                                            (sanitize-html)

client/src/api/admin.js
client/src/components/{ConfirmDialog,RichTextEditor}.jsx
client/src/components/admin/RowControls.jsx
client/src/pages/admin/{SkillsAdminPage,ModulesAdminPage,QuestionsAdminPage,QuestionEditorPage}.jsx
client/src/layouts/AdminShell.jsx                              (admin nav)
client/src/routes/AppRoutes.jsx                                (lazy editor routes)
client/src/utilities/apiMessages.js
client/src/pages/{HomePage,SkillPage,ModulePage}.jsx, components/Sidebar.jsx
client/src/pages/admin/AdminDashboardPage.jsx
client/src/styles/index.css                                    (TipTap typography/placeholder)
client/package.json                                            (TipTap 2.x, marked)
```

### Commands used

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install sanitize-html
npm --prefix client install "@tiptap/react@^2.11.5" "@tiptap/pm@^2.11.5" "@tiptap/starter-kit@^2.11.5" `
  "@tiptap/extension-underline@^2.11.5" "@tiptap/extension-link@^2.11.5" `
  "@tiptap/extension-table@^2.11.5" "@tiptap/extension-table-row@^2.11.5" `
  "@tiptap/extension-table-cell@^2.11.5" "@tiptap/extension-table-header@^2.11.5" `
  "@tiptap/extension-image@^2.11.5" "@tiptap/extension-placeholder@^2.11.5" "marked@^12"
npm --prefix server test
npm --prefix client run build
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `npm --prefix server test` | **53 tests, 53 passed, 0 failed** (18 Phase 1 + 14 Phase 2 + 21 Phase 3) against `lms_test` |
| `npm --prefix client run build` | **passed** — 1794 modules; learner JS 348.68 kB (gzip 110.88 kB); lazy editor chunk 438.26 kB (gzip 138.41 kB); CSS 23.47 kB (gzip 5.59 kB) |
| Anonymous `POST /api/skills` | `401 UNAUTHORIZED`, database unchanged |
| Create skill with hostile duplicate `"  phase 3 verification "` | first create `201`; duplicate `409 DUPLICATE` |
| Delete skill while it has a module | `409 HAS_CHILDREN`; nothing deleted |
| Create question with hostile HTML | `201`; script, `onclick`, `javascript:`, iframe, `onerror` and the extra `hljs` class all removed |
| Sanitised answer kept | `<table>`, `<th>`, `<pre><code class="language-java">`, exact code newlines/indentation, hardened external link |
| Anonymous `GET /api/questions/:id` | `200`; returns the same sanitised HTML |
| PATCH answer `<p>Clean</p><script>…</script>` | stored as `<p>Clean answer</p>` |
| Counts with temporary records | skills 2, modules 2, questions 2 |
| Cleanup (question → module → skill) | all `204`; deleted question read now `404` |
| Final live `lms` counts | **skills 1, modules 1, questions 1** — the seeded content is unchanged |
| Tags `['Java',' java ','OOP']` | stored as `['java','oop']` |
| `GET /api/health` after restart | `200`, version `0.3.0`, database `lms` connected |

The live checks used temporary records named "Phase 3 Verification" and removed them afterwards. No real
skill, module, question, owner or study state was edited, reordered or deleted.

### Bug found and fixed during this phase

**`ReferenceError: iso is not defined`** in `moduleController.getModule`. While adding imports for the
write handlers, the `iso` helper was accidentally dropped from the `../utils/normalize.js` import even
though the read handler still used it. Two tests failed (`GET /api/modules/:id` and the public-read test).
The error handler logged it as a 500 and the tests pinpointed the stack line; restoring `iso` made the
suite 53/53. This is why every phase runs the full suite before the build and manual checks.

### Checks still unverified (no browser tool connected this session)

The desktop browser automation tool still reports no connected browser, so these UI checks must be done by
hand:

1. Admin menu shows Dashboard / Skills / Modules / Questions with correct active states, desktop and
   360 px drawer.
2. Create a skill in the UI; confirm validation messages, duplicate-name message, inline edit, and that the
   new skill appears in the learner sidebar.
3. Create/edit a module, change its type, and confirm the delete guard message when it has questions.
4. Question editor toolbar: headings, bold/italic/underline/strike, lists, quote, code block, link, image,
   table controls, undo/redo, clear formatting.
5. Paste Markdown dialog converts a heading/list/table/fenced code correctly and Preview matches the
   learner rendering (including Copy buttons on code blocks).
6. Unsaved-changes guard: browser reload prompts; Cancel asks before discarding; Save then "View as
   learner" opens the new question.
7. Deleting a question requires typing the exact title; the confirm button stays disabled until it matches.
8. Reorder arrows persist after a reload; keyboard focus is visible in the dialogs and Escape closes them.
9. First visit to the editor downloads the lazy chunk (`QuestionEditorPage-*.js`) without blocking the
   learner pages.

Manual steps are in `docs/testing-and-qa-debugging.md`; browser checks are listed as B19–B27.

### Remaining issues / notes

- Toolbar link and image buttons use the browser's native prompt for a URL. It works everywhere but is
  deliberately the smallest honest implementation; a styled popover can replace it in Phase 14 polish.
- A question cannot be moved to another module after creation: the server PATCH intentionally ignores
  `moduleId` and the editor locks the skill/module selects once the question exists (the UI says so).
  Moving requires delete + recreate; add a move endpoint if it becomes annoying.
- Reordering is arrow-button based, not drag-and-drop, so it stays keyboard accessible.
- A `401` during a save redirects to `/admin/login` and unsaved editor text is lost (the `beforeunload`
  guard only covers reload/close). Save often; preserving drafts across re-authentication is a later polish
  item.
- The server sanitises again on every save; the browser sanitises again before preview/render. Both layers
  are intentional.
- `sanitize-html` allows `data:` images so a pasted diagram is not silently lost; the 2 MB JSON body limit
  caps the payload.
- `StudyState` cascade delete is implemented and tested, even though Phases 8–10 are what will create
  those rows in real use.
- No `lms` restore point is needed because no real content was modified this phase; the verification
  records were temporary.

### Suggested commit message

```
feat(phase-3): add owner content CRUD, answer sanitisation and paste editor

- owner-only POST/PATCH/DELETE and full-list reorder for skills, modules, questions
- sanitize-html allow-list with safe links, language classes and blank-answer rejection
- 409 HAS_CHILDREN delete guards; deleting a question cascades its study state
- admin screens for skills, modules and questions with confirmations and reordering
- TipTap 2 editor with toolbar, Paste Markdown dialog, live preview and unsaved guard
- lazy editor chunk keeps TipTap out of the learner bundle
- 21 new API tests on lms_test (53 total); live API checks left seeded data at 1/1/1
```

### Next action

**Phase 4 — Learner experience and search.** Add `GET /api/search?q=` over the existing
`question_search` text index with skill/module/tag filters, a debounced search screen with honest empty
and error states, and connect search results to the module reader. Keep the same rules: tests on
`lms_test`, no change to real content without a backup, update this file, then report.

---

## Phase 4 — Learner experience and search ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- `GET /api/search?q=&skillId=&moduleId=` — public read, no session required.
  - `q` is trimmed, whitespace-collapsed and limited to 200 characters. Missing, blank, overlong or
    repeated `q` returns `400 VALIDATION_ERROR` with `details.fields.q`.
  - Optional `skillId` / `moduleId` are validated (`400 INVALID_ID`), and unknown ids return `404 NOT_FOUND`.
    Contradictory but valid filters return an honest empty result.
  - Matching is a case-insensitive **substring** search (so `HashMap`, `hashmap` and `c++` work), split on
    whitespace with **every** term required. Terms may appear in the title, tags or the visible answer text.
  - `services/searchService.js` converts sanitised answer HTML to plain text (block tags become spaces,
    entities decoded) before verification, so `strong`, `h2`, `code` and link attribute values never
    match markup. Snippets are plain text with ~90 characters of context.
  - Ranking: title > tags > answer, plus a contiguous-title bonus; ties fall back to newest `updatedAt`,
    then title. The response is capped at 50 with the real `total` and a `truncated` flag.
  - The stored answer HTML is never returned; each result carries skill/module context and `matchedIn`.
- **No schema, index or data migration.** The existing `question_search` text index is left in place for a
  future ranked implementation; the real `lms` library was read only. API version is `0.4.0`.
- 18 new tests in `server/tests/search.phase4.test.js` (validation, ranking, HTML false positives, regex
  escaping, filters, cap, no answer leak, public access).

**Client** (`client/`)

- New `/search` page:
  - 300 ms debounce; the previous request is aborted by `useApiResource` when the debounced query or skill
    filter changes.
  - Query and skill filter are kept in the URL with `replace`, so refresh/share reproduces the search
    without one history entry per keystroke.
  - Highlighted query terms without injecting HTML, idle / typing-skeleton / error+Retry / no-match /
    results states, `aria-live` result count and a real "showing 50 of N" notice.
  - Result cards link to `/questions/:id` and show title, skill / module context, plain-text snippet, tags
    and updated date.
- Search entry points: a **Search** item in the sidebar, a magnifier in the mobile header and a
  “Search answers” action on the Home page.
- `AppShell` now skips its focus-the-main-region step when the destination already focused an element
  (the search input), so auto-focus is not stolen.
- Existing breadcrumbs, prev/next navigation, code Copy buttons, 360 px layout and missing-ID pages were
  re-checked and left unchanged.

### Files created / changed (main)

```
server/src/services/searchService.js
server/src/controllers/searchController.js
server/src/routes/search.js
server/src/routes/index.js                 (mount /search, endpoint list)
server/src/config/env.js                   (0.4.0)
server/src/models/Question.js              (comment: text index retained, Phase 4 path)
server/tests/search.phase4.test.js         (18 tests)

client/src/pages/SearchPage.jsx
client/src/api/lms.js                      (searchLibrary)
client/src/routes/AppRoutes.jsx            (/search)
client/src/components/Sidebar.jsx          (Search item)
client/src/layouts/AppShell.jsx            (mobile search icon, focus guard)
client/src/pages/HomePage.jsx              (Search action; missing Link import fixed)
```

### Commands used

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server test
npm --prefix client run build
Invoke-RestMethod "http://127.0.0.1:5000/api/health"
Invoke-RestMethod "http://127.0.0.1:5000/api/search?q=java"
```

No new dependencies, no `.env` changes, no backups needed (read-only phase).

### Checks run — actual results

| Check | Result |
| --- | --- |
| Full server suite (`lms_test`) | **71 tests, 71 passed, 0 failed** (18 Phase 1 + 14 Phase 2 + 21 Phase 3 + 18 Phase 4) |
| Client production build | **passed** — learner JS 356.04 kB (gzip 112.64 kB), lazy editor chunk 438.29 kB, CSS 23.80 kB |
| `GET /api/health` | `200`, version `0.4.0`, database `lms` connected |
| `GET /api/search?q=java` (live data) | `total: 1`, `matchedIn: "title"`, skill `Java`, module `Java Fundamentals`, plain-text snippet |
| `GET /api/search?q=java&skillId=<seeded skill>` | `total: 1` |
| `GET /api/search?q=bytecode&moduleId=<seeded module>` | `total: 1`, `matchedIn: "answer"` (found only in answer text) |
| `GET /api/search?q=zzzznotfound` | `200`, `total: 0`, `results: []` |
| Unknown module filter | `404 NOT_FOUND` |
| Tests T57 (markup names) | `strong`, `h2`, `code` → zero results |
| Tests T61 (55 matches) | `total: 55`, 50 returned, `truncated: true` |
| Live data after phase | still skills 1, modules 1, questions 1 — nothing written |

### Bug found and fixed during this phase

**`ReferenceError: Link is not defined` in `HomePage.jsx`.** The page rendered `<Link>` for skill cards but
never imported it from `react-router-dom`. The build cannot catch an undefined global, so it survived until
this phase added another `<Link>` to the same file. The import now exists; this also means the Home page
skill grid will stop crashing when it is finally clicked through in a browser.

### Checks still unverified (no browser tool connected this session)

The desktop browser automation tool still reports no connected browser, so these manual checks remain:

1. Search entry points in the sidebar, mobile header and Home all open `/search`.
2. Typing shows results after ~300 ms and the input keeps focus; no layout jump.
3. Answer-only terms (`metaspace`, `bytecode`) find the question, highlight the snippet and open the lesson.
4. No-match state has a working clear action; the skill filter narrows results and survives refresh.
5. The URL uses `replace` (no back-stack spam) and reproduces the search after refresh.
6. 360 px layout has no horizontal scroll; Tab reaches input, filter, clear and result links.

Manual steps are in `docs/testing-and-qa-debugging.md` as B28–B33.

### Remaining issues / notes

- Search uses a regex prefilter plus in-memory plain-text verification rather than the text index. This is
  accurate and needs no migration, but a very large library would eventually benefit from a derived
  `answerText` field and ranked text search.
- Substring matching can return broad results for short terms (`a`); the UI asks the owner to narrow it.
- URL attribute values inside links are intentionally not searchable (only visible text is).
- The first 50 matches are shown; the real total is displayed and the page asks for a narrower query.
- The API already supports `moduleId`, but the search UI filters by skill only.
- No search history, saved searches, fuzzy matching or pagination yet.

### Suggested commit message

```
feat(phase-4): add global answer search and learner search page

- public GET /api/search over titles, tags and plain-text answers
- markup-proof matching, all-terms requirement, title/tag/answer ranking
- 50-result cap with real total and plain-text snippets; no answer HTML leaked
- /search page with 300 ms debounce, abort-on-change, URL-synced query and skill filter
- search entry points in sidebar, mobile header and Home; focus guard for autofocus
- fix missing Link import in HomePage
- 18 new API tests on lms_test (71 total); no schema or data changes
```

### Next action

**Phase 5 — PDF / Word / PowerPoint export.** Add `GET /api/exports/:scope/:id?format=`, a shared ordered
content loader, and PDF/DOCX/PPTX renderers with safe filenames, no remote resources and no private notes.
Keep the same rules: tests on `lms_test`, back up before any real-data change, update this file, then report.

---

## Phase 5 — PDF / Word / PowerPoint export ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- Public read `GET /api/exports/:scope/:id?format=pdf|docx|pptx` — no session required.
  - `scope` is `question`, `module` or `skill`; anything else → `400 UNSUPPORTED_SCOPE`.
  - `format` is `pdf`, `docx` or `pptx`; anything else → `400 UNSUPPORTED_FORMAT`.
  - Malformed id → `400 INVALID_ID`; unknown record → `404 NOT_FOUND`.
- `services/export/contentLoader.js` loads one ordered content model
  (`{ scope, title, subtitle, generatedAt, sections[{ id, title, type, questions[] }] }`) sorted by `order`
  then `_id`. It never loads `StudyState` or the owner, so notes and progress cannot leak into a file.
- Renderers:
  - `services/export/docxRenderer.js` — real `.docx` via `docx`: headings, paragraphs, lists, tables, code
    blocks and both questions in stored order; an empty module still yields a valid file.
  - `services/export/pptxRenderer.js` — real `.pptx` via `pptxgenjs` (16:9): cover slide, one question per
    slide, labelled `(continued n/m)` continuation slides when the body exceeds 1 050 characters or 14
    lines, so nothing is silently truncated.
  - `services/export/pdfRenderer.js` — `puppeteer-core` drives a locally installed Chrome/Edge
    (`CHROME_PATH` override or standard Windows/macOS/Linux paths) with remote resource loading disabled,
    with a `pdfkit` fallback if no browser binary is found.
  - `services/export/htmlBlocks.js` — shared HTML → block model used by the renderers.
- Safe download filename `learn-with-suman-<scope>-<slug>-<yyyymmdd>.<ext>` with a matching
  `Content-Type`, `Content-Length` and `Cache-Control: no-store`.
- New dependencies: `docx`, `pdfkit`, `pptxgenjs`, `puppeteer-core`, `node-html-parser`, `marked` (server);
  `adm-zip` (dev, used by tests to inspect the generated `.docx`/`.pptx` archives).

**Client** (`client/`)

- `components/ExportMenu.jsx` — accessible three-item menu (PDF / Word / PowerPoint) on question, module and
  skill pages, linking directly to the export endpoint so the browser downloads the file.

### Files created / changed (main)

```
server/src/routes/exports.js
server/src/controllers/exportController.js
server/src/services/export/{contentLoader,htmlBlocks,docxRenderer,pptxRenderer,pdfRenderer}.js
server/src/routes/index.js                 (mount /exports, endpoint list)
server/src/config/env.js                   (0.5.0)
server/tests/export.phase5.test.js         (9 tests)

client/src/components/ExportMenu.jsx
client/src/pages/{QuestionPage,ModulePage,SkillPage}.jsx  (Export menu)
client/src/api/client.js                   (apiBaseUrl export)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **80 tests, 80 passed** (71 + 9 export) against `lms_test` |
| Export tests cover | loader order; unknown scope/malformed id/missing record; all nine scope × format combinations as non-empty files with correct MIME; DOCX headings/table/code/order; PPTX cover + question slide + labelled continuations; unsupported format/scope codes; public access without a session; empty-module DOCX |
| `client` production build | passed after every phase (see Phase 12 final build below) |
| Live `lms` data | not modified — no writes were made outside `lms_test` |

### Checks still unverified (no browser tool connected this session)

- Opening each generated PDF/DOCX/PPTX in a desktop viewer and checking page breaks, fonts and slide
  overflow visually. The tests verify file structure (unzipped XML) and MIME types, not printed layout.
- PDF through the local Chrome/Edge path versus the PDFKit fallback on this machine.
- Clicking the Export menu on question, module and skill pages and confirming the browser download filename.

### Remaining issues / notes

- PDF quality depends on the locally installed browser; without Chrome/Edge the PDFKit fallback produces a
  simpler, valid PDF. Set `CHROME_PATH` if the browser lives somewhere non-standard.
- Exports are generated on demand and streamed; very large skills will take longer but are not capped.
- Notes, progress, favourites and revision history are intentionally **never** exported.

### Suggested commit message

```
feat(phase-5): add PDF, DOCX and PPTX export for questions, modules and skills

- public GET /api/exports/:scope/:id?format= with stable validation codes
- shared ordered content loader that never reads owner study state
- DOCX via docx, PPTX via pptxgenjs with labelled continuation slides
- PDF via puppeteer-core + local Chrome/Edge with PDFKit fallback
- ExportMenu on question, module and skill pages
- 9 new API tests on lms_test (80 total)
```

### Next action

**Phase 6 — Five module types.** Add `GET /api/modules/:id/content` and distinct reader layouts for notes,
cheat sheet, roadmap and prompt modules without rewriting stored answers.

---

## Phase 6 — Five module types ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- `Module.type` already accepted `qa | notes | cheatsheet | roadmap | prompt`; existing modules stay `qa`.
- New public read `GET /api/modules/:id/content` returns `{ module, skill, questions }` with each question's
  sanitised `answer`, ordered by `order` then `_id`. `400 INVALID_ID` / `404 NOT_FOUND` as usual.
- The summary endpoint `GET /api/modules/:id` still omits answers, so a non-Q&A reader fetches only what it
  needs.

**Client** (`client/`)

- `components/ModuleTypeReader.jsx` branches on `module.type`:
  - `qa` — existing lesson reader (question sidebar + answer pane, Copy buttons on code blocks).
  - `notes` — article-style reader.
  - `cheatsheet` — compact sections with copyable snippets.
  - `roadmap` — ordered steps with progress.
  - `prompt` — titled prompt cards with tags and a real clipboard **Copy** button.
- `ModulePage` fetches `/api/modules/:id/content` for non-Q&A modules and keeps loading / empty / error +
  Retry states.

### Files created / changed (main)

```
server/src/routes/modules.js               (GET /:id/content)
server/src/controllers/moduleController.js (getModuleContent)
server/src/routes/index.js                 (endpoint list)
server/src/config/env.js                   (0.6.0)
server/tests/moduleTypes.phase6.test.js    (5 tests)

client/src/components/ModuleTypeReader.jsx
client/src/pages/ModulePage.jsx            (reader branching)
client/src/utilities/moduleTypes.js        (labels + hints)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **85 tests, 85 passed** (80 + 5 module types) against `lms_test` |
| Module-type tests cover | every answer returned in stored order for non-Q&A readers; summary endpoint still free of answers; all five types accepted and unknown type rejected; unknown module `404` / malformed id `400`; empty module works |
| Live `lms` data | not modified |

### Checks still unverified (no browser tool connected this session)

- Each of the five layouts in light/dark theme at desktop and 360 px.
- Prompt card **Copy** actually copying plain text with line breaks, `{{placeholders}}` and fences intact.
- Swapping a module's type in admin and seeing the reader change after refresh.

### Remaining issues / notes

- The readers share the stored `answer` HTML; no content is rewritten per type. A `notes` answer is still
  authored in the same TipTap editor.
- Prompt search/tag filtering across prompt modules is Phase 13, not this phase.

### Suggested commit message

```
feat(phase-6): add module type readers and module content endpoint

- public GET /api/modules/:id/content with ordered, sanitised answers
- distinct Q&A, notes, cheat sheet, roadmap and prompt card readers
- prompt cards copy plain text to the clipboard
- 5 new API tests on lms_test (85 total)
```

### Next action

**Phase 7 — Backup and restore.** Add owner-only versioned JSON export, dry-run validation and a
REPLACE-confirmed restore that writes a safety snapshot first.

---

## Phase 7 — Backup and restore ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- Owner-only router (`requireOwner` on every route, including reads).
- `GET /api/backup/export` — versioned JSON snapshot:
  `{ format: "learn-with-suman-backup", schemaVersion: 1, appVersion, exportedAt, counts, data }` with
  `skills`, `modules`, `questions` and the owner's `studyStates`. No owner document, password hash, JWT or
  `.env` value is included. Sent as an attachment `learn-with-suman-backup-YYYYMMDD.json`, `no-store`.
- `POST /api/backup/validate` `{ backup }` — dry run, never writes. Returns
  `{ valid, errors[], counts, destination, replaceRequired }`; validation collects **every** problem
  (format/version, missing arrays, invalid fields, duplicate ids, broken references, orphan modules/questions
  or study states) rather than stopping at the first.
- `POST /api/backup/restore` `{ backup, confirm }`:
  - invalid backup → `400 INVALID_BACKUP` with `details.errors`;
  - `confirm !== "REPLACE"` → `400 CONFIRMATION_REQUIRED` and nothing is written;
  - writes a pre-restore safety snapshot JSON into `BACKUP_DIR` (default `server/backups/`, git-ignored)
    before touching data; failure to write it → `500 SAFETY_BACKUP_FAILED` and no restore;
  - clears content collections and inserts parents → children with original ids preserved, answers
    re-sanitised and study states re-owned to the signed-in owner;
  - re-inserts the previous snapshot on a mid-restore error (best effort), then rethrows;
  - returns `{ restored: { skills, modules, questions, studyStates }, safetyBackup: <path> }`.

**Client** (`client/`)

- `/admin/backup` (`AdminBackupPage`, admin nav **Backup**):
  - **Download backup** saves the JSON file from the API.
  - Choose a `.json` file (25 MB limit, clear parse error), **Validate** shows counts, errors and
    destination counts without writing.
  - Restore requires typing `REPLACE`; the report shows what was restored and where the safety snapshot was
    written.

### Files created / changed (main)

```
server/src/services/backupService.js
server/src/controllers/backupController.js
server/src/routes/backup.js
server/src/routes/index.js                 (mount /backup, endpoint list)
server/src/config/env.js                   (0.7.0)
server/tests/backup.phase7.test.js         (10 tests)

client/src/pages/admin/AdminBackupPage.jsx
client/src/layouts/AdminShell.jsx          (Backup nav item)
client/src/api/admin.js                    (backup functions)
client/src/routes/AppRoutes.jsx            (/admin/backup)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **95 tests, 95 passed** (85 + 10 backup) against `lms_test` |
| Backup tests cover | owner session required; versioned snapshot with content + study state and no secrets; real export accepted and destination counts reported without writing; broken refs, duplicate ids and invalid fields collected; non-object rejected; exact confirmation required and no write on invalid input; replace restores content, sanitises answers, keeps order and restores study state; pre-restore snapshot written first; full export/restore round trip preserves ids and counts; restore into an empty destination |
| Live `lms` backup/restore | **not run** — no destructive exercise against the real database |

### Checks still unverified (no browser tool connected this session)

- Clicking Download backup in `/admin/backup` and checking the downloaded file in a text editor.
- Choosing a broken file, reading the validation errors, typing `REPLACE` and restoring.
- Confirming the pre-restore safety file exists under `server/backups/`.

### Remaining issues / notes

- `mongodump` / `mongorestore` are not installed on this machine; `README.md` still documents them as an
  optional binary layer. The JSON export/restore in the app is the implemented backup path.
- Restore replaces the whole library by design (no merge mode). The safety snapshot is the rollback path
  along with the pre-restore file written to `server/backups/`.
- Task instruction: "best-effort rollback" = re-insert previous snapshot if an insert fails; it is not a
  MongoDB transaction.

### Suggested commit message

```
feat(phase-7): add owner-only JSON backup, validation and confirmed restore

- versioned export with content and study state, no secrets
- whole-file validate endpoint that collects all errors without writing
- REPLACE-confirmed restore with pre-restore safety snapshot and rollback attempt
- /admin/backup screen with download, validate, restore and report
- 10 new API tests on lms_test (95 total)
```

### Next action

**Phase 8 — Progress.** Add field-scoped `done` writes, real aggregate counts and progress UI on home, skill,
module and lesson views.

---

## Phase 8 — Progress ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- `/api/study/*` is owner-only (`requireOwner` on the router).
- `GET /api/study/:questionId` — `{ data: { study } }` with the owner's state or a default
  `{ done: false, favorite: false, note: "", revisionResult: "", lastReviewedAt: null }`.
  `400 INVALID_ID` / `404 NOT_FOUND` for bad or missing questions.
- `PUT /api/study/:questionId/progress` `{ done: boolean }` — field-scoped upsert:
  `$set: { done }` + `$setOnInsert: { ownerId, questionId }`. Favourite, note and revision fields are never
  touched, even when the row is created by this call.
- `GET /api/study/progress` — real aggregates from current content joined with the signed-in owner's state:
  - `overall: { done, total, percent }` (`0 of 0 → 0%`);
  - `doneQuestionIds`, `favoriteQuestionIds` (for sidebar markers/stars);
  - `skills[]` and `modules[]` with `done`, `total`, `percent`.
  - Another owner's study state is never counted; deleted questions drop out because counts derive from the
    current `questions` collection.

**Client** (`client/`)

- `context/StudyContext.jsx` (`StudyProvider`): when an owner is signed in, fetches progress and exposes
  `progress`, `loading`, `error`, `refresh`, `toggleDone`, `toggleFavorite`, `loadState`, `favoriteTick`.
  Writes save first, then refresh; a failed save surfaces an error and leaves the previous state.
- `components/ProgressBar.jsx` and done controls `components/StudyControls.jsx`.
- Progress bars on Home, skill cards/modules and module views; done toggle on the lesson; sidebar shows a
  done marker and a favourite star toggle per question.

### Files created / changed (main)

```
server/src/controllers/studyController.js  (getStudyState, setProgress, getProgress)
server/src/routes/study.js
server/src/routes/index.js                 (mount /study, endpoint list)
server/src/config/env.js                   (0.8.0)
server/tests/progress.phase8.test.js       (7 tests)

client/src/context/StudyContext.jsx
client/src/components/{ProgressBar,StudyControls}.jsx
client/src/components/Sidebar.jsx          (done markers + star toggle)
client/src/pages/{HomePage,SkillPage,ModulePage,QuestionPage}.jsx
client/src/api/lms.js                      (study endpoints)
client/src/App.jsx                         (StudyProvider)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **102 tests, 102 passed** (95 + 7 progress) against `lms_test` |
| Progress tests cover | owner session required; honest default before anything is marked; done/undone leaves favourite, note and revision untouched; non-boolean, malformed id and unknown question rejected; overall/skill/module aggregation with real counts; another owner's state never counted; zero questions → 0% |
| Latest change | `GET /api/study/progress` now also returns `favoriteQuestionIds`; the progress test asserts it |
| Live `lms` data | not modified |

### Checks still unverified (no browser tool connected this session)

- Marking a lesson done and seeing the bar, module count, skill bar, Home bar and sidebar marker update.
- Unmarking it and seeing counts drop back.
- Signed-out view shows no owner study state and no fake percentages.

### Remaining issues / notes

- Progress lives only in MongoDB for the single owner; signing out hides it.
- `GET /api/study/progress` returns id arrays and aggregate counts; `doneQuestionIds` grows with done
  questions, which is fine for a personal library.

### Suggested commit message

```
feat(phase-8): add owner progress tracking and progress UI

- owner-only study routes with field-scoped progress upsert
- real overall/skill/module aggregates plus done and favourite ids
- StudyProvider, progress bars, done controls and sidebar markers
- 7 new API tests on lms_test (102 total)
```

### Next action

**Phase 9 — Favorites.** Add a field-scoped favourite toggle, a searchable `/favorites` page and star
toggles in lists and detail.

---

## Phase 9 — Favorites ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- `PUT /api/study/:questionId/favorite` `{ favorite: boolean }` — field-scoped `$set` upsert; progress,
  note and revision fields are preserved.
- `GET /api/study/favorites?q=` — owner-only list of the owner's favourite questions, newest-favourited
  first, enriched with module/skill context and plain-text snippets. `q` is optional (trimmed, ≤ 200 chars,
  single value); when present the same all-terms substring rules as global search apply (title, tags,
  plain-text answer). Capped at 100 with real `total` and `truncated`.
- Repeating the request after un-starring drops the item; another owner's favourites are never listed.

**Client** (`client/`)

- `/favorites` page (`FavoritesPage`) with search box, result cards showing skill/module context, snippet,
  tags and updated date, plus loading / empty / no-match / error + Retry states.
- Star toggle on the question detail and on list rows; sidebar star toggle uses `favoriteQuestionIds` from
  progress and bumps `favoriteTick` so lists refresh after a toggle.
- Sidebar **Favorites** entry.

### Files created / changed (main)

```
server/src/controllers/studyController.js  (setFavorite, listFavorites)
server/src/routes/study.js
server/src/config/env.js                   (0.9.0)
server/tests/favorites.phase9.test.js      (7 tests)

client/src/pages/FavoritesPage.jsx
client/src/components/Sidebar.jsx
client/src/components/StudyControls.jsx
client/src/pages/{ModulePage,QuestionPage}.jsx
client/src/routes/AppRoutes.jsx            (/favorites)
client/src/api/lms.js
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **109 tests, 109 passed** (102 + 7 favourites) against `lms_test` |
| Favorites tests cover | owner session required; toggling changes only `favorite` and preserves progress/note/revision; bad values and unknown questions rejected; list includes context and plain-text snippets; search inside favourites uses the same rules; another owner's favourites excluded and unstarred items dropped; query validation |
| Live `lms` data | not modified |

### Checks still unverified (no browser tool connected this session)

- Starring from the lesson, seeing the sidebar star and `/favorites` entry appear, un-starring and seeing it
  disappear.
- Searching inside `/favorites`, empty state, and Star toggle failure message.

### Remaining issues / notes

- Favourites list loads at most 100; the real total is reported.
- `favorite` state is owner-private and never appears in public reads or exports.

### Suggested commit message

```
feat(phase-9): add favourites with searchable list and star toggles

- field-scoped PUT /api/study/:questionId/favorite
- owner-only GET /api/study/favorites with plain-text snippets and q search
- /favorites page and star toggles in sidebar, lists and lesson
- 7 new API tests on lms_test (109 total)
```

### Next action

**Phase 10 — My Notes.** Add a private note field with debounced serialised autosave, retry, clear and a
leave warning.

---

## Phase 10 — My notes ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- `PUT /api/study/:questionId/note` `{ note: string }` — plain text up to 20 000 characters; rejects
  non-text, overlong text, malformed ids and unknown questions. Field-scoped `$set` upsert so done,
  favourite and revision fields survive.
- Notes never leak: public reads (`/api/questions/:id`, `/api/modules/:id/content`), search and favourites
  snippets, exports and backup validation output do not include another owner's note text. (The owner's own
  backup snapshot includes the owner's study state by design.)

**Client** (`client/`)

- `components/NoteEditor.jsx` under the answer on the lesson:
  - 800 ms debounce (`AUTOSAVE_DELAY_MS`);
  - requests are serialised — one save in flight, the latest draft is saved next;
  - status chip (saving / saved / error), Retry on failure, Clear note;
  - `beforeunload` guard while text is unsaved or a save is pending/failed.

### Files created / changed (main)

```
server/src/controllers/studyController.js  (setNote)
server/src/routes/study.js
server/src/config/env.js                   (0.10.0)
server/tests/notes.phase10.test.js         (5 tests)

client/src/components/NoteEditor.jsx
client/src/pages/QuestionPage.jsx          (note editor)
client/src/api/lms.js
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **114 tests, 114 passed** (109 + 5 notes) against `lms_test` |
| Notes tests cover | owner session required; save/update/clear without touching other study fields; 20 000 chars accepted, longer and non-text rejected; malformed id and missing question rejected; notes never leak into public reads, search/favorites snippets or module content |
| Live `lms` data | not modified |

### Checks still unverified (no browser tool connected this session)

- Typing a note, waiting ~800 ms, seeing the saved chip; typing during an in-flight save and confirming the
  latest text wins.
- Going offline → error chip → Retry → saved.
- Reload prompt with unsaved note; Clear note empties it; note survives reload after save.

### Remaining issues / notes

- The `beforeunload` guard cannot be triggered when a session expires (redirect); a failed save keeps the
  draft in the box and warns on unload.
- Notes are plain text only (no rich text) by design.

### Suggested commit message

```
feat(phase-10): add private per-question notes with debounced autosave

- field-scoped PUT /api/study/:questionId/note with 20,000-character limit
- serialised 800 ms autosave, status chip, retry, clear and leave guard
- notes excluded from public reads, search, favourites and module content
- 5 new API tests on lms_test (114 total)
```

### Next action

**Phase 11 — Revision mode.** Add revision result persistence and a review session UI with filters,
shuffle, summary and repeat-missed.

---

## Phase 11 — Revision mode ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- `PUT /api/study/:questionId/revision` `{ revisionResult }` — only `""`, `"got-it"` or `"review"`.
  Sets `lastReviewedAt` to now for a non-empty result and `null` when cleared; field-scoped upsert so done,
  favourite and note survive.
- `GET /api/study/revision?skillId=&moduleId=&scope=review|all` — owner-only deck:
  - `scope` defaults to `review` (only questions marked `review`); `all` returns every question in scope
    with its persisted result;
  - optional `skillId` / `moduleId` validated (`400 INVALID_ID`), unknown → `404 NOT_FOUND`, valid but
    contradictory ids → honest empty deck;
  - cards ordered by module order then question order, with `answer`, `tags`, module/skill context,
    `revisionResult`, `lastReviewedAt`;
  - `missedCount` reported; another owner's results never included;
  - repeated query params, invalid scope and bad filters → `400 VALIDATION_ERROR`.

**Client** (`client/`)

- `/revision` page (`RevisionPage`, sidebar entry):
  - shows the count of questions marked "Review again";
  - skill/module filters; start a session over the missed deck or the whole scope;
  - shuffle toggle; answer hidden → **Show answer** → **Got it** / **Review again** → **Previous** / **Next**;
  - summary with counts and **Repeat missed** to start another round with only the missed cards.

### Files created / changed (main)

```
server/src/controllers/studyController.js  (setRevision, listRevisionCards)
server/src/routes/study.js
server/src/config/env.js                   (0.11.0)
server/tests/revision.phase11.test.js      (8 tests)

client/src/pages/RevisionPage.jsx
client/src/components/Sidebar.jsx          (Revision entry)
client/src/routes/AppRoutes.jsx            (/revision)
client/src/api/lms.js
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `server` full suite after this phase | **122 tests, 122 passed** (114 + 8 revision) against `lms_test` |
| Revision tests cover | owner session required; `got-it`/`review` persisted and other study fields preserved; bad results, malformed ids and unknown questions rejected; default query returns only `review` cards with context and answer; `scope=all` returns every question in order with persisted results and missed count; skill/module filters including contradictory pair; another owner's results excluded; scope, filters and repeated params validated |
| Live `lms` data | not modified |

### Checks still unverified (no browser tool connected this session)

- Full revision round: hide → show → Got it / Review again → Next/Previous → summary → Repeat missed.
- Result persisting after reload and the missed count updating on `/revision`.
- Shuffle toggle, skill/module filters, empty deck state at 360 px and dark mode.

### Remaining issues / notes

- Revision is a simple self-rating loop (no spaced-repetition scheduling — explicitly in the backlog).
- Cards include full sanitised answer HTML; they are owner-only responses.

### Suggested commit message

```
feat(phase-11): add revision mode with persisted self-ratings

- field-scoped PUT /api/study/:questionId/revision with lastReviewedAt
- GET /api/study/revision with review/all scopes, skill/module filters and missedCount
- /revision session: flip, Got it / Review again, prev/next, shuffle, summary, repeat missed
- 8 new API tests on lms_test (122 total)
```

### Next action

**Phase 12 — Bulk import.** Add owner-only preview and confirmed commit for JSON, Markdown and plain-text
pastes with duplicate skipping and an import report.

---

## Phase 12 — Bulk import ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server** (`server/`)

- Owner-only `POST /api/import/preview` and `POST /api/import/commit`.
  Body: `{ skillId, moduleId, format: "json" | "markdown" | "text", content }`.
  Limits: 500 rows and 500 000 characters per request; destination skill/module must exist and the module
  must belong to the chosen skill.
- Parsers (`services/importService.js`):
  - **JSON** — a top-level array or `{ questions: [...] }`; each item has `title`, `answer` (HTML or
    Markdown) and optional `tags`; per-row errors are reported, not fatal.
  - **Markdown** — only `##` headings **outside fenced code** start a new item; deeper headings stay inside
    the answer. Each answer is rendered with `marked` and then sanitised by the same answer sanitiser.
    Markdown without any `##` heading returns a clear row error and writes nothing.
  - **Plain text** — items are separated by lines containing `---`; the first line is the title and the
    remaining line breaks survive as paragraphs.
- Every answer is sanitised with the Phase 3 allow-list; blank or script-only answers become row errors.
- Preview is a dry run: returns `destination`, `format`, `summary { total, ready, duplicate, error }` and
  `rows[]` with `row`, `title`, `tags`, `preview`, `status: new|duplicate|error`, duplicate info
  (`existing` with question id, or `in-file` with the earlier row) and `errors[]`. Duplicate detection uses
  normalised titles against the destination module's existing questions **and** within the file.
- Commit requires `confirm: true` (`400 VALIDATION_ERROR` otherwise), revalidates everything, inserts only
  `new` rows with sanitised answers, appends them after the current maximum `order`, skips duplicates, and
  returns `{ summary: { total, created, skipped, failed }, created[], skipped[], failed[] }`. Retrying the
  same commit is idempotent because already-created titles are now detected as duplicates.

**Client** (`client/`)

- `/admin/import` (`AdminImportPage`, admin nav **Import**): destination skill → module selects, explicit
  format selector with per-format help, content textarea, **Preview** showing summary and a row table
  (status, title, tags, errors, duplicate note), then **Import** which sends `confirm: true` and shows the
  created / skipped / failed report. Preview is never destructive; validation and server errors are shown
  inline with Retry/re-preview.

### Files created / changed (main)

```
server/src/services/importService.js
server/src/controllers/importController.js
server/src/routes/import.js
server/src/routes/index.js                 (mount /import, endpoint list)
server/src/config/env.js                   (0.12.0)
server/tests/import.phase12.test.js        (8 tests)

client/src/pages/admin/AdminImportPage.jsx
client/src/layouts/AdminShell.jsx          (Import nav item)
client/src/api/admin.js                    (previewImport, commitImport)
client/src/routes/AppRoutes.jsx            (/admin/import)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| Full `server` suite | **130 tests, 130 passed, 0 failed** across 28 suites in ~130 s (2026-12-17) via `node --test --test-concurrency=1 "tests/**/*.test.js"` from `server/` (18 + 14 + 21 + 18 + 9 + 5 + 10 + 7 + 7 + 5 + 8 + 8) against `lms_test` |
| Import tests cover | owner session required for preview and commit; destination, format, content shape and row limit validated; Markdown `##`-outside-fences splitting with deeper headings kept; no-heading Markdown returns a row error and writes nothing; JSON arrays/objects with row errors and Markdown answers + tags; plain-text `---` splitting with first-line title and preserved line breaks; existing and in-file duplicates via normalised titles; commit creates only new rows, sanitises answers, appends order and is idempotent on retry |
| `client` production build | **passed** — 1 805 modules; learner JS 429.51 kB (gzip 128.68 kB); lazy editor chunk 437.48 kB (gzip 138.26 kB); CSS 28.87 kB (gzip 6.54 kB) |
| Live read-only check (2026-12-17, API started briefly then stopped) | `GET /api/health` → `200`, version `0.12.0`, db `connected`/`lms`; `GET /api/skills` → 1 skill; `GET /api/search?q=java` → `total: 1`; `GET /api` version `0.12.0`; `GET /api/study/progress` and `GET /api/backup/export` without a session → `401`. Port 5000 was free again after the check. |
| Live `lms` data | not modified — all automated writes went to `lms_test`; the live check made read-only GETs only |

### Checks still unverified (no browser tool connected this session)

- Pasting real Markdown with fenced code containing `##` comments — the code must stay in the answer, not
  split the item.
- Preview table showing duplicates/errors, then Import report and a second Import run skipping everything
  (idempotent retry).
- Skill/module selects, format help text and report at 360 px and dark mode.
- Existing manual browser checks B19–B33 from Phases 3–4 also remain unverified because no desktop browser
  was connected.

### Remaining issues / notes

- Import only adds to an existing module (choose or create the destination in admin first); it does not
  create skills/modules.
- Title duplicates are skipped, never overwritten. There is no merge/update mode.
- Answers are capped by the existing 300 000-character answer limit; a row over the limit fails with a row
  error.
- `marked` renders Markdown to HTML before the shared sanitizer, so imported content has the same safety
  guarantees as editor content.

### Suggested commit message

```
feat(phase-12): add owner-only bulk import for JSON, Markdown and plain text

- preview and confirm-required commit endpoints with row/character limits
- Markdown split on ## outside fences; marked + sanitize-html answers
- plain-text --- separators with first-line title
- duplicate detection against module and in-file; idempotent retry
- /admin/import screen with format help, preview table and report
- 8 new API tests on lms_test (130 total)
```

### Next action

**Phase 13 — Prompt library.** Add prompt-module browsing/filtering (title search + tag filter across prompt
modules) and verify the copy flow, then Phase 14 release checks and handoff. UI checks B19–B33 and the
Phase 5–12 browser checks still need a connected desktop browser or manual pass.

---

## Phase 13 — Prompt library ✅ PASSED (UI checks unverified)

### Implemented behaviour

**Server**

- `services/promptService.js`: `answerToCopyText(html)` converts the stored sanitised answer HTML into
  the exact prompt text. Paragraphs/headings/blockquotes become blank-line-separated blocks, `<br>` becomes
  a newline, `<li>` becomes `- item`, table rows become `cell | cell`, `<hr>` becomes `---`, entities are
  decoded, `{{placeholders}}` are left untouched, and `<pre><code>` content keeps its internal newlines,
  indentation and fences byte-for-byte. Constants: `PROMPTS_LIMIT = 200`, query ≤ 200 chars, tag ≤ 60.
- `controllers/promptController.js` + `routes/prompts.js`: public `GET /api/prompts?q=&tag=` across
  modules of type `prompt` only, in module order then item order, with module/skill context, tags, `answer`
  and `plainText`. `q` searches titles only (all whitespace-separated terms, case-insensitive); `tag` is a
  single normalised lower-case tag matched exactly; the tag facet is counted over the title-filtered set
  (selected tag not applied) so chips can be switched without clearing the search. Results are capped at
  200 with the real `total` and `truncated`. Repeated / non-string / overlong params return
  `400 VALIDATION_ERROR`; blank `q`/`tag` means no filter; an empty library returns an honest empty
  payload. No owner session or study state is read.
- `GET /api/modules/:id/content` now also returns `plainText` on every question so prompt cards in module
  pages copy the same exact text.
- Version `0.13.0`; `/api` endpoint list includes `GET /api/prompts?q=&tag=`.

**Client**

- `components/PromptCard.jsx` (shared by prompt-type module pages and the library): title, tag pills,
  skill/module context links, collapsed preview, **Show full prompt / Collapse** (`aria-expanded`),
  **Copy prompt** copying `question.plainText` verbatim with Copied / Copy failed feedback and an
  `aria-live` status, Open link and Export menu.
- `pages/PromptLibraryPage.jsx` at `/prompts` + sidebar **Prompts** entry: 300 ms debounced title search
  and tag chips (All + toggle the active chip) synced to `?q=&tag=` with `replace`; loading skeleton,
  `ErrorState` + Retry, honest "No prompts yet" empty state, "No prompts match these filters" + Clear
  action, real count line with a truncation note, responsive 2-column card grid.
- `utilities/enhanceAnswer.js` exports `copyText` (clipboard API + execCommand fallback);
  `api/lms.js` adds `listPrompts`; `routes/AppRoutes.jsx` registers `/prompts`;
  `ModuleTypeReader.jsx` uses the shared card and no longer copies from `innerText` (which could include
  viewer chrome such as code Copy buttons and language labels).

### Files created / changed (main)

```
server/src/services/promptService.js       (answerToCopyText, limits, tag normalisation)
server/src/controllers/promptController.js (GET /api/prompts logic)
server/src/routes/prompts.js                (public route)
server/src/controllers/moduleController.js  (/content questions include plainText)
server/src/routes/index.js                  (mount /prompts, endpoint list)
server/src/config/env.js                    (0.13.0)
server/tests/prompts.phase13.test.js        (9 tests)
client/src/components/PromptCard.jsx        (new shared card)
client/src/pages/PromptLibraryPage.jsx      (new /prompts page)
client/src/components/ModuleTypeReader.jsx  (uses shared PromptCard)
client/src/utilities/enhanceAnswer.js       (exports copyText)
client/src/api/lms.js                       (listPrompts)
client/src/components/Sidebar.jsx           (Prompts nav item)
client/src/routes/AppRoutes.jsx             (/prompts route)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| `prompts.phase13.test.js` | **9 tests, 9 passed, 0 failed** — cross-module list + order + context; exact `plainText` with placeholders/code; title search rules; tag filter + facet + normalisation + combined filter; clearing restores all; empty payload; validation errors; 205 items → 200 returned with `total: 205`, `truncated: true`; `/content` `plainText` |
| Full `server` suite after Phase 13 | **139 tests, 139 passed, 0 failed** against `lms_test` (Phase 14 final run below: 143/143) |
| `client` production build | **passed** — 1 807 modules; learner JS 437.65 kB (gzip 130.24 kB); lazy editor chunk 437.48 kB (gzip 138.26 kB); CSS 29.38 kB (gzip 6.60 kB) |
| Live `lms` data | not modified — all writes went to `lms_test` |

### Checks still unverified (no browser tool connected this session)

- B46: `/prompts` cards, preview, expand/collapse, empty state.
- B47: typing debounce, URL `?q=&tag=`, tag chips All/toggle/clear, refresh reproduces filters, no-match
  state.
- B48: Copy prompt in a real clipboard (placeholders, line breaks, code indentation; no viewer chrome),
  feedback, and prompt source surviving backup → restore.
- B19–B45 from earlier phases remain unverified as well.

### Remaining issues / notes

- `q` searches titles only (by design for this phase); tag filter is one tag at a time.
- `plainText` is generated on read by the server for each returned item; the source of truth stays the
  single sanitised `answer` field (no new database column or migration).
- Answer-renderer chrome is never part of the copied text because the client copies server `plainText`
  instead of reading `innerText`.

### Suggested commit message

```
feat(phase-13): add prompt library browsing, title search, tag filter and exact copy

- public GET /api/prompts?q=&tag= across prompt modules with tag facet and context
- server-built plainText keeps {{placeholders}} and code-block bytes; no viewer chrome
- shared PromptCard with preview, expand/collapse and Copy prompt feedback
- /prompts page with URL-synced debounced title search and tag chips
- plainText exposed by /api/modules/:id/content; 9 API tests on lms_test
```

### Next action

**Phase 14 — Release checks and handoff.** Run the full workflow on a clean test DB, backup round trip,
all exports, syntax/build/test checks, live read-only check, and complete the README/handoff docs.

---

## Phase 14 — Release checks and handoff ✅ PASSED (automated; browser checks unverified)

### Implemented behaviour / verification

- Added `server/tests/release.phase14.test.js` (4 end-to-end tests on a clean `lms_test`, owner created and
  content written only through the HTTP API):
  1. **J1 acceptance journey** — health + db state, anonymous write 401, empty admin stats, owner creates
     skill → Q&A module + prompt module → questions (hostile HTML sanitised, tags normalised), public reads
     for skills/skill/module summary (no answers)/module content/question with prev/next, search by answer
     and title, prompt library list/filter/clear, real admin stats.
  2. **Study, privacy and exports** — done, favourite, note and revision writes stay independent; progress
     aggregates (overall/skill/module) and done/favourite ids are real; favourites list + search (private
     note token not searchable); revision default/scope=all lists; notes absent from every public read and
     search; all three export formats for a question plus module PDF, skill DOCX and prompt DOCX are real
     files with correct MIME, safe filename and magic bytes (`%PDF-` / `PK`).
  3. **Import, backup and restore** — Markdown with fenced `##` previews without writing, commits two items
     with the fenced code intact, retries idempotently (skipped 2); backup contains content + study state
     with no secrets and keeps the prompt's original HTML unchanged; validate is a dry run; post-backup
     delete + added question are replaced by `REPLACE`-confirmed restore; pre-restore safety snapshot is
     written with the pre-restore state (including the post-backup question); restored ids, order, prompt
     source, `plainText` and study state match.
  4. **API surface and guards** — `/api` version semver + prompts/exports endpoints, `x-request-id`,
     `404 ROUTE_NOT_FOUND`, `400 INVALID_ID`, `404 NOT_FOUND`, `401 UNAUTHORIZED` on admin, study, backup
     and import routes, `409 HAS_CHILDREN` delete guards, question delete removing its study state, and
     deleting only empty modules/skills afterwards.
- Version bumped to `0.14.0` in `server/src/config/env.js`.
- Static check: `node --check` passed for all 76 server JS files; no `console.log(`, `TODO`, `FIXME` or
  `debugger` in server/client source; no stray temp files; `.gitignore` covers `.env`, backups, `dist/`,
  logs and caches. There is no ESLint config in either package, so syntax check + `vite build` + full
  suite are the lint-equivalent gate.
- Live read-only check against the real `lms` database (API started briefly, then stopped): `/api/health`
  `200` status `ok` version `0.14.0` db `connected`/`lms`; `/api` lists `GET /api/prompts?q=&tag=`;
  `/api/skills` → 1; `/api/prompts` → `total: 0`, limit 200; `/api/search?q=java` → `total: 1`;
  `/api/study/progress`, `/api/backup/export`, `/api/admin/stats` without a session → `401`. Port 5000 was
  free afterwards. The real `lms` data was not modified (no login, only unauthenticated GETs).
- README completed: current status, feature table, API table (`/api/prompts`, `/content` `plainText`),
  prompt-library browser check, import examples (JSON / Markdown with fenced `##` / plain text with `---`),
  export dependencies (Chrome/Edge + `CHROME_PATH`, PDFKit fallback, `docx`/`pptxgenjs`), backup/recovery
  steps, and expanded MongoDB/port troubleshooting. All status/contract/architecture/test/QA docs updated.

### Files created / changed (main)

```
server/tests/release.phase14.test.js   (new, 4 end-to-end release tests)
server/src/config/env.js               (0.14.0)
README.md                              (status, features, API, import examples, export/backup/troubleshooting, tests, roadmap)
PROGRESS.md, LMS_Agent_Guide.md        (phase map, status, this log)
docs/feature-development.md            (Phases 13–14 shipped notes)
docs/api.md                            (/api/prompts contract, /content plainText, 0.14.0)
docs/architecture.md                   (prompt library pipeline)
docs/database.md                       (prompt library query pattern)
docs/integration.md, docs/readme.md    (endpoint map + conventions)
docs/project-implementation.md         (Phases 13–14 exit criteria)
docs/testing-and-qa-debugging.md       (5h table, 5i B46–B49, 5j release verification)
```

### Checks run — actual results

| Check | Result |
| --- | --- |
| Full `server` suite (final release run) | **143 tests, 143 passed, 0 failed, 33 suites, ~126 s** via `node --test --test-concurrency=1 "tests/**/*.test.js"` from `server/` against `lms_test` (18 + 14 + 21 + 18 + 9 + 5 + 10 + 7 + 7 + 5 + 8 + 8 + 9 + 4) |
| `release.phase14.test.js` | **4 tests, 4 passed, 0 failed** |
| Server syntax check | `node --check` on 76 server JS files → 0 failures |
| Client production build | **passed** — 1 807 modules; learner JS 437.65 kB (gzip 130.24 kB); editor 437.48 kB (gzip 138.26 kB); CSS 29.38 kB (gzip 6.60 kB) |
| Live read-only API check | `/api/health` 200 `0.14.0` `connected`/`lms`; `/api` lists prompts endpoint; `/api/skills` 1; `/api/prompts` total 0; `/api/search?q=java` total 1; protected study/backup/admin routes 401; port 5000 free after stop |
| Live `lms` data | not modified — all test writes went to `lms_test`; live check used only unauthenticated GETs |

### Checks still unverified (no desktop browser connected this session)

- Manual browser checklist **B19–B49** in `docs/testing-and-qa-debugging.md`: editor/CRUD flows (Phases
  3–4), exports opened in desktop viewers, module-type readers, backup/restore UI, progress/favourites/notes/
  revision UI, import UI, prompt library UI + real clipboard Copy (B46–B48), and the final responsive /
  theme / keyboard / session-expiry / missing-page walkthrough (B49).
- No real browser automation was possible: the browser tool still reports
  `[browser.disconnected] No desktop browser is connected to this session`.

### Remaining issues / notes

- No ESLint config exists; add ESLint later only if a lint step is wanted.
- No Git repository is initialised in this workspace yet; nothing has been committed or pushed.
- `mongodump`/`mongorestore` are not installed; the JSON backup/restore path is the supported one.
- `GET /api/prompts` on the live `lms` database currently returns `total: 0` because the seeded content
  has no prompt-type module yet — that is an honest empty library, not a failure.

### Suggested commit message

```
chore(phase-14): add release checks, end-to-end workflow tests and handoff docs

- release.phase14.test.js: J1 journey, study/privacy/exports, import + backup round trip, guards
- bump API version to 0.14.0; static syntax check + production build re-verified
- README: import examples, export dependencies, backup recovery, MongoDB/port troubleshooting
- docs: prompt library contract, release verification, remaining manual browser checks B19–B49
```

### Next action

All 14 feature phases are complete. Remaining optional work: run the manual browser checklist B19–B49
with a connected desktop browser (or by hand) to mark UI checks verified, and optionally initialise Git and
make phase commits when the owner asks. Do not push or deploy unless asked.


## Hybrid architecture foundation ? 2026-12-17

**Verdict: partially passed.** This entry supersedes the earlier ?all feature phases complete? statement only for the newly requested hybrid extension. Existing Phases 0?14 remain preserved; the new Phases 15?25 are not all finished.

### Implemented

- Phase 15: additive schema, explicit stable file IDs, optional parts, reusable configuration/Markdown templates, empty course directory and documented migration strategy. Existing MongoDB schema/indexes remain unchanged; no migration was run.
- Phase 16 (partial): scanner, JSON/simple-YAML front matter, marked conversion, server sanitization, duplicate validation, typed file parents, file cache, draft visibility, invalid-update recovery. Local assets and richer YAML remain pending.
- Phase 17 (partial): unified metadata/detail API at `/api/content`, source capabilities, public path privacy and sibling navigation. Existing database APIs remain unchanged. Mixed-source CRUD and external parent validation remain pending.
- Phases 18/19 (partial): `/courses`, syllabus with optional parts/modules, article routes, reused sanitized answer reader and code-copy tools, previous/next links. Professional reader settings, TOC, highlighting, aliases and diagrams remain pending.
- Phase 21 (partial): owner-only `/admin/content`, drafts/published filters, validation/reload and relative source-path copying. Recovery and mixed-source child creation remain pending.
- Phase 22 (partial): modification-time/size parse cache, metadata filtering and actual isolated 100/1,000/10,000 article benchmarks. Watcher, ranked search, bounded lazy bodies and automatic browser refresh remain pending.
- Phase 23 (partial): course/part/module/article draft generators, validate/report/benchmark commands, overwrite refusal. Generator behavior has source inspection but still needs dedicated CLI integration tests.
- Phase 24 (partial): published file question/module/skill exports feed existing PDF/DOCX/PPTX renderers. File export content loader tested. Mixed exports, part scope and backup reference recovery remain pending.
- Phase 20 remains pending: file study state, favourites, notes, revision and reading history. Legacy study tools remain available for database articles.
- Phase 25 remains partial: new fixture/API guards tests and build pass; legacy regression run fails and browser verification is pending.

### Main additions

`server/src/content/contentRegistry.js`, `server/src/services/unifiedContentService.js`, `server/src/routes/content.js`, `server/content/`, `server/scripts/content.js`, `server/scripts/benchmark-content.js`, `server/tests/content.phase16.test.js`, `client/src/api/content.js`, `client/src/pages/CoursesPage.jsx`, `client/src/pages/admin/ContentManagerPage.jsx`, and four `docs/content-*.md` guides. Root/server scripts, navigation, API index, export loader and README updated.

### Verification and environment

- `node --test server/tests/content.phase16.test.js`: **9 passed, 0 failed**. Temporary filesystem fixtures only, including export model, invalid-ID rejection and unauthenticated diagnostics protection.
- `npm.cmd run content:validate`: passed, zero courses and zero errors. No Java syllabus or production sample content was added.
- `npm.cmd run build:client`: passed, 1,810 modules. esbuild required the approved build command outside the restricted sandbox to resolve parent directories. PowerShell blocks npm.ps1, so commands used npm.cmd without changing execution policy.
- `node --check` passed for new unified service, export loader and authoring command.
- `npm.cmd run test:server`: attempted; **failed** with disappearing Owner fixtures, duplicate records and expectation failures. Subsequent `node --test --test-concurrency=1 tests/auth.phase2.test.js` from server reproduced this: **9 passed, 6 failed**. Competing test activity is suspected but unconfirmed. No claim of regression-free release is made; investigate test database contention before another full run.
- `node server/scripts/benchmark-content.js`: measured startup 228/2,191/18,548 ms, metadata listing 0.52/1.63/12.81 ms, cached rescans 14/144/1,055 ms at 100/1,000/10,000 tiny generated articles. RSS 67/90/218 MB. Full method and limits in `docs/content-testing.md`.
- No browser verification performed. Mobile/theme/keyboard/copy/download behavior and earlier B19?B49 remain unverified.
- No credentials read or changed, no production database writes, no destructive migration, no push or deployment. Existing user changes preserved.

### Browser test path and next work

Generate a disposable course/module/article using the authoring guide; publish ancestors and article; open `/courses`; verify syllabus and reader; sign in and open `/admin/content`; invalidate metadata and reload to see a report. Verify themes, mobile navigation and exported files by hand. Add real Java material only after the reusable architecture and the remaining integration are verified.

Next implementation work: complete Phase 16 asset handling, then Phase 17 mixed-source references and owner recovery; extend StudyState and backup compatibility before connecting file study controls. Resolve legacy suite contention and repeat regression checks. Suggested future commit: `feat: add hybrid content architecture foundation and authoring tools`.

## Syllabus-based Step 1 review - 2026-12-17

**Verdict: partially passed; exact outline blocked by missing source.** Latest user instruction replaces
the previous all-phases workflow with small reviewed steps. Stop after the current step; Step 2 requires
additional requirements and explicit user approval. No later step was started.

### Work completed

- Inspected the actual file registry, unified service, content routes, course UI, database models,
  study controller, backup/export services, templates and relevant architecture/progress documentation.
- Recorded the current hierarchy and gaps against Part -> Module -> Topic -> Subtopic -> Lessons,
  Examples and Practice. Documented permanent identity, exact display titles, ordered source mapping,
  compatibility constraints and proposed topic/module/part progress semantics.
- Searched the repository and available text attachments. The six-part syllabus referenced as
  `Pasted text(1).txt` was not found. The older architecture prompt contains illustrative Java examples,
  not the authoritative syllabus. Requested its path or contents; did not infer its six headings.
- Created `docs/syllabus-implementation.md`; updated `README.md` and this log. No application code,
  models, routes, UI, credentials, source course files or database records changed in this step.

### Verification performed

- `node --test server/tests/content.phase16.test.js`: **9 passed, 0 failed**. Temporary filesystem
  fixtures and API guard checks; no MongoDB writes.
- `npm.cmd run content:validate`: **passed**, count 0, errors 0. This confirms the existing empty
  content directory is valid, not that the missing syllabus has been validated.
- No new tests needed for documentation-only changes. No full database suite, client build or browser
  verification rerun. Prior legacy regression failures and browser checks remain unresolved.

### Remaining Step 1 work and proposed Step 2

Obtain the actual syllabus, retain its source and map every original heading with its nesting and order;
compare the full outline against that source. Do not mark Step 1 complete until those checks pass.

Proposed Step 2 (not authorized or started): implement the reviewed syllabus schema and owner management,
with explicit hierarchy validation, backward-compatible identities and backup handling. Reuse existing
authentication. Wait for the user's requirements and approval before starting it.

Suggested eventual commit: `docs: record syllabus architecture review and source requirements`.

## Hotfix 2026-12-17 — backend port 5000 conflict (EADDRINUSE)

### Root cause

- A hidden API instance started earlier while fixing login/session persistence (PID `9868`, `node src/index.js`, started 01:50:48) was still listening on `127.0.0.1:5000` against the real `lms` database. Starting the backend again with `npm run start` from VS Code connected to MongoDB and then failed with `EADDRINUSE`.
- Startup scripts inspected: `server/package.json` `start` is `node src/index.js`, `dev` is `node --watch src/index.js`; root aliases are `start:server` / `dev:server`. Other Node processes were Vite (PID `5204`) and VS Code js-debug watchdog helpers, not duplicate backends.

### Fix (`server/src/index.js` only)

- Preflight probe of `GET /api/health` (800 ms timeout) before connecting to MongoDB: if an existing Learn With Suman API answers, log `A Learn With Suman API is already running ... Not starting a second instance`, print the stop command and exit `0` without a duplicate listener or extra DB connection.
- On `EADDRINUSE`: probe again; if the listener is our API, same graceful `exit 0`; if it is another process, log the PowerShell commands to identify and confirm the PID, close the MongoDB connection, exit `1` and never kill the other process.
- Graceful shutdown for `SIGINT`, `SIGTERM` and `SIGBREAK`: idempotent guard, stop accepting connections, close idle keep-alive sockets, close MongoDB, log `[api] stopped`, and let the event loop exit naturally (`exitCode = 0`); 8 s unref'd force-exit fallback.
- Error paths set `process.exitCode` and let handles drain instead of calling `process.exit()` immediately after `mongoose` close; this avoids a Node 24 Windows libuv assertion (`win\async.c`, `UV_HANDLE_CLOSING`) seen in the async `EADDRINUSE` path.
- Frontend configuration untouched: `client/.env` stays `VITE_API_URL=http://127.0.0.1:5000/api`, and loopback host alignment in `client/src/api/client.js` is unchanged.

### Verification (real `lms`, read-only)

- Stopped verified old backend PID `9868`; port 5000 became free.
- `npm --prefix server run start`: MongoDB connected to `lms`, listener on `127.0.0.1:5000`, `/api/health` `200` (`status: ok`, version `0.14.0`), exactly one listener and one backend Node process.
- Second `npm --prefix server run start` while the first ran: exit `0` in ~3.5 s with `already running ... Not starting a second instance`; still one listener/PID and original health `ok`.
- Unrelated-listener test (temporary dummy HTTP server on port 5000): startup exited `1` cleanly with the other-process message and PowerShell hints, did not kill the dummy, and the dummy still answered afterwards; cleanup left port 5000 free.
- Restart test: stopped listener PID `14204`, verified port 5000 free and no backend Node process; restart via `npm run start` produced new PID `13460`, one listener, DB connected, `/api/health` `200`, old PID gone.
- Frontend connectivity: Vite on `5173` returned HTTP `200`; `GET /api/skills` with `Origin: http://127.0.0.1:5173` and `Origin: http://localhost:5173` returned HTTP `200`, matching `Access-Control-Allow-Origin` and `Access-Control-Allow-Credentials: true`, one skill.
- Final state: test backend stopped so port 5000 is free for the owner's own `npm run start`; Vite remains on `5173`, MongoDB on `27017`. No database writes, auth/API behavior changes or frontend changes. Full test suite not rerun for this startup-only change.


## Java course skeleton and content status - 2026-12-17

**Verdict: supplied part/module structure passed; complete roadmap implementation remains partial.**
The latest master prompt authorizes the real Java skeleton. In response to the clarification, the owner
explicitly selected **Wait for the full roadmap before creating topics**. This is the current boundary:
no topics, sample topic files, invented answers, or practice targets converted into questions.

### Actual deliverables

- One file course, ID `file:java`, title `Java + DSA + Placement Preparation`.
- Six parts in supplied order; module counts **12 + 23 + 2 + 2 + 8 + 14 = 61**.
- **68 JSON configurations**, zero topic Markdown files, zero pending/draft/published articles.
- Every container has an explicit permanent unique ID and explicit source order. No database migrations
  or production data imports were performed. Article bodies remain file-based.
- Authoritative pending/draft/published validation; pending bodies must be empty; published articles
  require meaningful sanitized content. Legacy metadata still infers state from its boolean.
- New owner syllabus/detail endpoints, authenticated pending/draft preview, public draft-body protection,
  and published-only reading navigation. Legacy file study endpoints are not introduced.
- Preparation tracker at `/admin/content`, derived from actual registry descendants, with part/module/
  status/difficulty filters, scope preparation counts, topic links and file-path copying with failure
  feedback. Course page has a dynamic preparation summary for the owner. Personal completion is not
  fabricated; file-based personal study integration remains pending.
- Article template and generator now produce empty pending files, not placeholder explanations.
- `content:java-report` produces the live registry JSON report; `-- --write-doc` regenerates the complete
  module ID/path mapping. Retained supplied prompt and ordered manifest under `docs/sources/`.

### Files and documentation

All 68 course configuration paths and IDs are listed in `docs/java-course-structure.md`.
Added `server/src/content/contentTracker.js`, `server/scripts/report-java-content.js`,
`server/tests/javaSkeleton.test.js`, `client/src/components/learning/ContentStatusBadge.jsx`.
Updated registry, unified service, content routes, authoring generator/template, client content API,
course page, content manager and root/server script entries. Added the four requested Java authoring/
tracker guides plus `docs/java-skeleton-verification.md`; updated README, API/content docs and this log.
See the verification document for the complete implementation inventory and remaining limitations.

### Verification (actual final results)

- Final full suite: **159 tests passed, 0 failed, 33 suites, 116 seconds**, Node process exit **0**.
  Ran Node directly via Python subprocess with stdout/stderr captured in ignored `server-test-latest.log`:
  `node --test --test-concurrency=1 tests/**/*.test.js` from `server/`.
- First npm-wrapped full run reported 158 passed, 0 failed; PowerShell converted npm stderr notices into
  NativeCommandError and produced wrapper exit 1. The clean direct run above includes the final added
  draft-preview/navigation test and resolves that wrapper ambiguity. Previous disappearing-record
  failures were not reproduced; the historical cause is not claimed to have been diagnosed.
- Verified configured test database name is **lms_test** without exposing credentials or connection URI.
- Isolated checks: combined 14 tests passed before the final navigation test; final six-test Java
  skeleton suite passed independently and was included in the final 159-test run.
- `npm.cmd run content:validate`: **68 entities, zero errors**.
- `npm.cmd run content:java-report -- --write-doc`: passed; mapping generated from registry.
- Final `npm.cmd run build:client`: **passed**, 1,811 modules, exit 0 after the dynamic preparation UI.
  Build uses the approved sandbox escalation needed by esbuild on this workstation.
- Node syntax checks passed for registry, tracker, routes, authoring command and report generator.
- No browser verification performed. No connected browser tool discovered. Theme/mobile/keyboard/
  clipboard/owner-preview and downloaded export checks remain unverified. Build success does not prove
  browser behavior.

### Frontend and next input

- `/courses/file%3Ajava`: six expandable parts and 61 modules. No topics yet.
- `/admin/content`: owner-only tracker with 6 parts, 61 modules, 0 planned topics and 0% preparation.
- Full list of missing/ambiguous topics cannot be determined without the actual topic roadmap. Do not
  treat the ten Fundamentals examples as approved syllabus entries; the owner explicitly asked to wait.
- Remaining broader work: topic groups, file learning completion/favourites/notes/revision/history,
  mixed-source CRUD/recovery, ranked body search, TOC/highlighting, local assets, automatic push refresh
  and expanded backup recovery. The entire twelve-phase master prompt is not marked complete.
- Next action: receive full roadmap; extract and verify exact topic headings, groups, problem numbers,
  difficulty and order before creating pending topic files. Then accept the first answer using
  `docs/adding-learning-answers.md`, preserving its existing ID and leaving study data untouched.

No secrets or .env values were read or changed, no production database writes, no push, no deployment.
Suggested future commit: `feat: add six-part Java module skeleton and owner preparation tracker`.


## Supplied Java learning material import - 2026-12-17

**Verdict: source import implemented; missing source and platform limitations remain explicit.** The
latest user request authorizes importing all supplied learning text according to the established syllabus.
This supersedes the earlier wait-for-topics instruction for topics actually present in the new source.

### Source and exact result

- Both attachments are **byte-identical**, 515,743 bytes, SHA-256
  `7cb2f75a8fe76223113b46743a1e4deef5e045fb64a18b8eb5bc277374da8374`. Imported once, not twice.
- Retained the complete source byte-for-byte as `docs/sources/java-learning-material.txt` and recorded
  source lines, IDs, paths, outline occurrences and file/body/source hashes in
  `docs/sources/java-material-import.json`.
- Kept all **6 parts and 61 modules** and their existing permanent IDs. Created **844 Markdown files**:
  **570 published learning articles**, **162 pending unanswered topics/exercises**, and **112 references**
  (111 published, one owner-only draft containing the incomplete opening excerpt).
- Preparation counts **732 learning topics/exercises**, excluding references. Published availability is
  **570 / 732 = 77.87%**, not personal learning completion. No personal study progress was changed.
- All nonblank source learning lines **1-20,490** map to articles/reference excerpts. Later chat about
  sharing links and generating a PDF remains archived, not treated as course topics. No PDF was attached.
- Input begins midway through Exception Handling. Core Java modules **1-7** have no supplied source and
  remain empty: Java Fundamentals, Control Flow, Basic Java Programming Questions, Pattern Programming,
  Methods, Object-Oriented Programming, Strings. No missing explanations were invented.
- The 162 pending entries comprise the supplied 100 representative company prompts, 40 exception practice
  prompts, 20 SQL placement prompts, and two outline entries without a standalone mapped answer:
  Directed and undirected graphs; Insert, search and delete operations. Related source chapters are retained.
- Kept original outline titles/order, LeetCode numbers, Easy/Medium/Hard and DP group labels. Exception
  practice levels retain beginner/intermediate/advanced metadata. Reviewed explicit aliases/shared source
  sections resolve heading variations without approximate matching or redundant supplemental pages.
- Retained supplied practice targets/checklists as references; no 950 artificial questions. Copied
  widget labels are static reference text, not working quizzes, charts or recovered hidden answers.

### Implementation and files

- `server/scripts/import-java-material.py`: checksum-pinned preview/apply, explicit IDs, source-only
  formatting, metadata/source manifest, duplicate prevention, preflight overwrite refusal and idempotent
  rerun. A reviewed initial reconciliation only replaced/deleted unchanged generated files after path
  containment and hash checks; no authored user files or unrelated content were removed. Optimized
  cleanup to precompute destination paths once instead of repeatedly resolving the entire inventory.
- Added Markdown articles under existing module folders; updated only module/course outline-status
  metadata. Existing container IDs, titles and ordering preserved. File bodies remain on disk.
- `server/src/content/contentTracker.js`: exclude source references from preparation; count separately.
- `server/src/services/unifiedContentService.js`: separate reference navigation from learning navigation.
- `client/src/pages/CoursesPage.jsx`: grouped syllabus, title/group/LC filtering, separate collapsible
  reference sections, missing-source notice and preparation counts excluding references.
- `client/src/pages/admin/ContentManagerPage.jsx`: exclude references from topic filters/counts, show
  separate reference count and direct users to source material in the course sidebar.
- `server/scripts/report-java-content.js`: generated complete current mapping, status/role columns and
  actual source limitations. `docs/java-course-structure.md` lists all IDs and source paths.
- Added `server/tests/javaMaterialImport.test.js`; updated skeleton assertions for actual imported content.
- Added `docs/java-material-import.md`; updated README, architecture, tracker, syllabus and authoring
  guides. Earlier zero-topic reports are retained as historical logs, superseded by this entry.

### Verification

- `python server/scripts/import-java-material.py --apply`: clean idempotent rerun, same final file inventory.
- Independently checked **all 844 final file hashes** and exact inventory against the computed manifest.
- `npm.cmd run content:validate`: **912 entities, zero errors** (68 containers + 844 articles/references).
- `npm.cmd run content:java-report -- --write-doc`: regenerated complete ID/path/status mapping.
- Final targeted import+skeleton run: **10 tests passed, 0 failed**. Checks exact retained source checksum,
  source-line coverage, all file/body hashes, explicit IDs, pending-body emptiness, outline occurrences,
  problem numbers, source groups/difficulties, sanitized Java/tables, draft privacy and reading navigation.
- Full server suite before final alias reconciliation: **163 passed, 0 failed, 33 suites**, direct Node
  exit 0 (~111 seconds). A final full regression run on reconciled content is in progress; record its
  actual result below when finished.
- Frontend production build: **passed**, 1,811 modules, exit 0. No frontend code changed after this build;
  subsequent changes reconcile content, source-group metadata, import tooling and documentation only.
- Educational Java/SQL/Spring snippets were **not individually compiled or executed**. They are imported
  supplied material, not newly tested Java programs. No external technical research was performed.
- Browser UI verification **not performed**. Source diagrams, widgets and hidden questions cannot be
  reconstructed from copied labels. Mobile/theme/keyboard/copy/download walkthrough remains pending.
- Automated database tests use `lms_test`; production database records/schema untouched. No credentials
  or .env values read/changed, no destructive database migration, no push or deployment.

### Use and remaining work

Open `/courses/file%3Ajava`; sign in to see pending/draft entries and `/admin/content`. Search the syllabus
by title, group or LC number. Supply an answer with its exact existing permanent ID/path to publish the
pending file without duplicating it. Supply Core Java modules 1-7 separately; do not infer them from
missing portions of this attachment. Follow `docs/adding-learning-answers.md`.

File-based personal progress/favourites/notes/revision/history, mixed-source child CRUD/recovery, global
body search, richer diagrams/math/TOC and push refresh remain incomplete from the earlier platform plan.
This content import does not mark those features finished. Suggested commit: `feat: import supplied Java
learning material with source audit and grouped syllabus`.


### Import verification follow-up

- Final matching reconciliation resolves reviewed shared sections (including recursive examples, BST
  search/insertion and bit operations) while preserving the original pending topic IDs and titles.
  The two unsolved standalone outline entries remain pending; no approximated answers were published.
- Confirmed all **844 final article hashes** and source mapping, then successfully reran the optimized
  importer idempotently. Article import cleanup now computes destination paths once, avoiding the slow
  repeated path-resolution pass. Reruns also detect moved imported IDs in JSON or simple YAML metadata.
- The first reconciled full regression rerun ended **107 passed, 56 failed** with disappearing Owner
  records and duplicate keys in `lms_test`. Read-only process metadata inspection confirmed **two
  simultaneous Node test runner roots** with different child test files. No unrelated process was stopped.
  After both runs finished, process inspection showed zero test runners, and a clean final run was started.
  Failed-run output is preserved in ignored `server-test-latest.log`; clean-run output is in ignored
  `server-test-final.log`. Do not run multiple suites against the shared lms_test database concurrently.
- Direct real-content export smoke checks passed for an imported article: DOCX **12,180 bytes** (PK),
  PPTX **143,704 bytes** (PK), PDF **75,542 bytes** (%PDF-). Complete-course export content contains
  **61 modules and 681 published learning/reference entries**, with zero pending/draft entries.
  These checks generate actual format buffers but do not verify appearance in desktop viewers.


### Final clean result

**163 tests passed, 0 failed, 33 suites, 90.26 seconds; direct Node exit 0** on the final reconciled
content, after the competing runners had finished. The import/skeleton integrity checks are included.
Final content validation remains 912 entities with zero errors; frontend build passed. Browser and
individual educational Java execution checks remain unverified. No further runtime or content changes
were made after this clean result; only documentation was updated.


## Hybrid study integration, Module 1 content and UI overhaul — 2026-12-17

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Java Fundamentals Module 1

- Recovered the owner's pasted Core Java Module 1 roadmap (10 topics) and full Topic 1 lesson from the
  local session history. Only the supplied lesson was published; no content was invented for the other
  nine topics or Core Java modules 2–7.
- Added 10 explicit files under `server/content/courses/java/01-core-java/01-java-fundamentals/`
  (`001-introduction-to-java.md` … `010-command-line-arguments.md`) with permanent IDs
  `file:java-core-java-java-fundamentals-<slug>`. Topic 1 (`Introduction to Java`) is `published` with the
  full supplied lesson; topics 2–10 are `pending` with empty bodies. `module.json` now records
  `outlineStatus: "partial-source-imported"`.
- Current registry: **922 entities, 0 errors** (68 containers + 854 articles/references), **742 learning
  topics**, **571 published**, **171 pending**, **112 source references**; preparation **571/742 = 76.95%**.

### File-article study state and hybrid APIs

- `ContentStudyState` collection keyed by unique `(ownerId, contentId)` with field-scoped upserts for
  `done`, `favorite`, `note` and `revisionResult` + `lastReviewedAt`; legacy `StudyState` and its indexes
  are untouched.
- Added `/api/study/content/:contentId` and `/progress`, `/favorite`, `/note`, `/revision` routes. Only
  published `file:` articles are accepted; malformed IDs return `400 INVALID_ID`, pending/draft/unknown
  return `404`, and every route requires the owner session.
- Extended `/api/search`, `/api/study/progress`, `/api/study/favorites` and `/api/study/revision`
  additively: results carry `source` and `href`; progress adds `contentOverall`, `doneContentIds`,
  `favoriteContentIds`, `courses`, `parts` and `contentModules` while preserving all existing database
  fields. Reference extracts are excluded from progress/revision totals but remain searchable and
  favoritable.
- Fixed search and revision content paths to load article bodies (`contentRegistry.list({ bodies: true })`)
  so file articles actually match plain-text search and revision cards carry sanitized answer HTML.
- `backupService.js` keeps `schemaVersion: 1`; `contentStudyStates` and its count are optional and only
  included when file study state exists. Validation rejects malformed content IDs; restore preserves them.
- Bumped API version to **`0.15.0`** (`server/src/config/env.js`).

### Client/UI overhaul

- Theme/typography: emerald/teal accent tokens with warm subtle page gradients, Inter/JetBrains Mono
  stacks, `rounded-card` 1rem surfaces, card/lift shadows and `max-w-prose`/`max-w-reader` measures;
  rewrote `client/src/styles/index.css` and updated Tailwind config.
- Course reader: `CoursesPage.jsx` rewritten as a hybrid catalog/overview/reader; added
  `CourseSyllabus.jsx` and `ArticleReader.jsx` with sticky syllabus, generated `h2`/`h3` table of contents,
  article-scroll progress bar, breadcrumb, status/reference badges, exports, prev/next and signed-in
  Done/Favorite/notes/revision controls. `AnswerRenderer` client DOMPurify now allows heading `id`
  attributes so TOC anchors survive.
- Study layer: `client/src/api/lms.js` auto-routes `file:` IDs to `/study/content/:id`; `StudyContext`
  exposes `saveRevision`; `StudyControls` supports review buttons; `NoteEditor` works for file IDs.
- Hybrid pages: `HomePage` shows both database and course content/progress; `Sidebar` is grouped into
  Learn/Study with a course-progress mini-card; `SearchPage`, `FavoritesPage` and `RevisionPage` render
  source badges/`href` links and file-course filters; `AppShell` widened to `max-w-7xl`.
- Admin: rewrote `ContentManagerPage.jsx` with overall totals, preparation bar, validation errors,
  filters/search, paginated topics, copyable authoring commands and scope rows; grouped `AdminShell`
  navigation into Overview/Code content/Database library/Data.

### Verification (actual results)

- Targeted new suite `server/tests/contentStudy.phase17.test.js`: **6/6 passed** (content state
  defaults/isolation/validation/privacy, merged progress, merged favorites/revision/search, backup
  export/validate/restore).
- Updated `javaSkeleton.test.js` and `javaMaterialImport.test.js` expectations for the intentional Module 1
  supplement: **10/10 passed**.
- Full server suite: **169 tests, 169 passed, 0 failed, 37 suites, ~111.6 s** against `lms_test`
  (PowerShell/npm wrapper reported exit 1 due to npm notice output; the Node test summary contains zero
  failures).
- `npm.cmd run content:validate`: **922 entities, 0 errors**.
- `npm.cmd run content:java-report -- --write-doc`: regenerated `docs/java-course-structure.md` with
  742 topics / 571 published / 171 pending / 854 articles and the Module 1 update note.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed (`dist` built); npm wrapper
  exit code 1 came from npm notice output, Vite ended with `✓ built`.
- Live read-only API check (API at `0.15.0`, MongoDB connected to `lms`): `/api/content` returned 753
  public entities (750 file entities + 3 database entities), `/api/search?q=bytecode` returned 7 mixed
  results, and the Introduction to Java article returned 8,369 chars of sanitized HTML with reading
  fields and no pending sibling navigation. `server-test-*.log` files and real `.env` files remain ignored.
- No browser was connected (`browser.tabs.list()` reported disconnected), so visual/manual UI checks
  B19–B49 and the new course-reader/study/Content Manager walkthroughs remain unverified.
- No paid services or new dependencies. No real `lms` data was reset or seeded; tests used `lms_test`
  and the content-study test used a temporary fixture root.

### Remaining work

Core Java modules 2–7 and the nine remaining Module 1 topics have no supplied source and stay
pending/empty. Broader hybrid phases still pending: mixed-source child CRUD/recovery and orphan checks,
complete-part/mixed-source exports, local assets, syntax highlighting, math/diagrams, watcher/push
refresh, and manual browser/desktop-viewer verification.

Per the owner's instruction to upload after finishing, the repository changes are committed and pushed
to `origin` (`main`).


## Core Java Modules 2–3 content — 2026-12-17

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- Core Java Module 2 **Control Flow** (`02-control-flow/`): 27 published lessons under permanent IDs
  `file:java-core-java-control-flow-<slug>`, covering control-flow fundamentals, if/if-else/else-if/nested
  if, traditional and modern switch (including fall-through, String switch, switch expressions and
  `yield`), all loop forms, break/continue/return, nested loops, pattern examples, loops in DSA, labeled
  break/continue, loop complexity, comparison tables, common mistakes, 25 interview questions, 10
  output-based questions, 70 placement practice prompts, 18 LeetCode recommendations and a completion
  checklist.
- Core Java Module 3 **Basic Java Programming Questions** (`03-basic-java-programming-questions/`):
  27 published lessons under permanent IDs `file:java-core-java-basic-java-programming-questions-<slug>`.
  Includes the 20 detailed programming questions, the standalone "Important Concept Before Questions
  6–12" digit-extraction lesson, 8 reusable programming patterns, the complete complexity revision table,
  15 interview questions, 50 additional placement practice prompts, 20 LeetCode recommendations and the
  completion checklist. The duplicated Module 3 source copy in the supplied message was ignored.
- Archived the separately supplied sources as `docs/sources/core-java-module-2-control-flow.md` and
  `docs/sources/core-java-module-3-basic-java-programming-questions.md`. The original bulk-import
  manifest and hashes remain untouched; the new files are intentionally outside that manifest.
- Updated `outlineStatus` to `"source-imported"` in Module 2 and Module 3 `module.json`. No existing IDs,
  ordering, statuses or API contracts changed. All new lessons use schema v1, `role: lesson`,
  `contentStatus: published`, `published: true`, `tags: ["Java", "Control Flow"]` or
  `["Java", "Programming Questions"]`, and difficulty `beginner`/`intermediate`.
- Current registry: **976 entities, 0 errors** (68 containers + 908 articles/references), **796 learning
  topics**, **625 published**, **171 pending**, **112 source references**; preparation
  **625/796 = 78.52%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for Modules 1–3 (27 published lessons in each of Modules 2 and 3, plus table/code/mermaid rendering
  assertions).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md`.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring.md`,
  `docs/content-authoring-rules.md`, `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites, ~150 s** against `lms_test`.
- `npm.cmd --prefix server run content:validate`: **976 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 796 topics / 625 published / 171 pending / 908 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

Core Java modules 4–7 (Pattern Programming, Methods, Object-Oriented Programming, Strings) and the nine
remaining Java Fundamentals topics still have no supplied source and remain pending/empty. Await the next
supplied module content; do not fabricate it.


## Core Java Module 4 content — 2026-12-17

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- Core Java Module 4 **Pattern Programming** (`04-pattern-programming/`): 22 published lessons under
  permanent IDs `file:java-core-java-pattern-programming-<slug>`, covering nested-loop fundamentals and
  the five-step method, square/hollow square, right-angled/inverted triangle, pyramid/inverted pyramid,
  diamond/hollow diamond, butterfly, Pascal's triangle, Floyd's triangle, number patterns (including the
  advanced concentric number square), alphabet patterns, zigzag, additional placement patterns, Scanner
  input, the formula cheat sheet, common mistakes, 10 interview questions, placement practice levels and
  the completion checklist.
- Archived the separately supplied source as `docs/sources/core-java-module-4-pattern-programming.md`.
  The original bulk-import manifest and hashes remain untouched; the new files are intentionally outside
  that manifest.
- Updated `outlineStatus` to `"source-imported"` in Module 4 `module.json`. No existing IDs, ordering,
  statuses or API contracts changed. All new lessons use schema v1, `role: lesson`,
  `contentStatus: published`, `published: true`, `tags: ["Java", "Pattern Programming"]`, topic group
  `Pattern Programming`, and difficulty `beginner` (orders 1–14) / `intermediate` (orders 15–22).
- Current registry: **998 entities, 0 errors** (68 containers + 930 articles/references), **818 learning
  topics**, **647 published**, **171 pending**, **112 source references**; preparation
  **647/818 = 79.10%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for Modules 1–4 (22 published lessons in Module 4, plus table/code rendering assertions).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md`.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring.md`,
  `docs/content-authoring-rules.md`, `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test`.
- `npm.cmd --prefix server run content:validate`: **998 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 818 topics / 647 published / 171 pending / 930 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

Core Java modules 5–7 (Methods, Object-Oriented Programming, Strings) and the nine remaining Java
Fundamentals topics still have no supplied source and remain pending/empty. Await the next supplied module
content; do not fabricate it.


## Core Java Module 5 content — 2026-12-17

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- Core Java Module 5 **Methods** (`05-methods/`): 14 published lessons under permanent IDs
  `file:java-core-java-methods-<slug>`, covering method declaration and calling, parameters and return
  types, static and non-static methods, method overloading, pass by value, varargs, recursion
  fundamentals, 65 practice programming questions, 13 LeetCode problems, 20 interview questions, 5
  output-based questions, 10 MCQs, common mistakes and the completion checklist.
- Archived the separately supplied source as `docs/sources/core-java-module-5-methods.md`. The original
  bulk-import manifest and hashes remain untouched; the new files are intentionally outside that
  manifest.
- Updated `outlineStatus` to `"source-imported"` in Module 5 `module.json`. No existing IDs, ordering,
  statuses or API contracts changed. All new lessons use schema v1, `role: lesson`,
  `contentStatus: published`, `published: true`, `tags: ["Java", "Methods"]`, topic group `Methods`,
  and difficulty `beginner` (orders 1–4) / `intermediate` (orders 5–14).
- Current registry: **1012 entities, 0 errors** (68 containers + 944 articles/references), **832
  learning topics**, **661 published**, **171 pending**, **112 source references**; preparation
  **661/832 = 79.45%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for Modules 1–5 (14 published lessons in Module 5, plus table/code/mermaid rendering assertions).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md`.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring.md`,
  `docs/content-authoring-rules.md`, `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test`.
- `npm.cmd --prefix server run content:validate`: **1012 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 832 topics / 661 published / 171 pending / 944 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

Core Java modules 6–7 (Object-Oriented Programming, Strings) and the nine remaining Java Fundamentals
topics still have no supplied source and remain pending/empty. Await the next supplied module content; do
not fabricate it.


## Core Java Module 6 content — 2026-12-17

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- Core Java Module 6 **Object-Oriented Programming** (`06-object-oriented-programming/`): 26 published lessons under permanent IDs
  `file:java-core-java-object-oriented-programming-<slug>`, covering OOP fundamentals, classes and objects,
  constructors and constructor overloading, `this`/`super`/`static`/`final`, encapsulation, inheritance and
  its types, polymorphism, method overloading and overriding, abstraction, abstract classes, interfaces,
  access modifiers, association/aggregation/composition, the `Object` class, SOLID principles, seven practice
  programs, output-based questions, 35 interview questions, 45 additional coding practice questions, the
  final revision checklist and placement preparation priority.
- Archived the separately supplied source as `docs/sources/core-java-module-6-object-oriented-programming.md`.
  The original bulk-import manifest and hashes remain untouched; the new files are intentionally outside
  that manifest.
- Updated `outlineStatus` to `"source-imported"` in Module 6 `module.json`. No existing IDs, ordering,
  statuses or API contracts changed. All new lessons use schema v1, `role: lesson`,
  `contentStatus: published`, `published: true`, `tags: ["Java", "Object-Oriented Programming"]`, topic
  group `Object-Oriented Programming`, and difficulty `beginner` (orders 1–12) / `intermediate` (orders 13–26).
- Current registry: **1038 entities, 0 errors** (68 containers + 970 articles/references), **858
  learning topics**, **687 published**, **171 pending**, **112 source references**; preparation
  **687/858 = 80.07%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for Modules 1–6 (26 published lessons in Module 6, plus table/code/mermaid rendering assertions).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md`.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring.md`,
  `docs/content-authoring-rules.md`, `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test` (~147 s).
- `npm.cmd --prefix server run content:validate`: **1038 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 858 topics / 687 published / 171 pending / 970 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

Core Java module 7 (Strings) and the nine remaining Java Fundamentals topics still have no supplied source
and remain pending/empty. Await the next supplied module content; do not fabricate it.


## Core Java Modules 7–12 content — 2026-12-17

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- Core Java Module 7 **Strings** (`07-strings/`): 11 published lessons under permanent IDs
  `file:java-core-java-strings-<slug>`, covering 7.1 String Class through 7.9 String Formatting, practice
  programming questions, important LeetCode questions and the Module 7 placement interview bank.
- Core Java Modules 8–12 retain every original bulk-import file, ID and hash, and gain appended
  published supplement lessons: Exception Handling 14 lessons (8.1–8.12, practice programs, placement
  questions), Collections Framework 27 lessons (9.1–9.21, time-complexity cheat sheet, collection-choice
  guide, practice, LeetCode, placement questions, practical mini projects), Modern Java Features 15
  lessons (10.1–10.13, practice, placement questions), Multithreading and Concurrency 17 lessons
  (11.1–11.15, practice, placement questions) and Advanced Java Fundamentals 21 lessons (12.1–12.17,
  practice, placement questions, final revision priority and Part 1 Core Java syllabus completion).
- Archived the separately supplied sources as `docs/sources/core-java-module-7-strings.md` through
  `docs/sources/core-java-module-12-advanced-java-fundamentals.md` plus
  `docs/sources/core-java-modules-7-9-placement-and-projects.md` and
  `docs/sources/core-java-modules-10-12-placement-and-syllabus.md`. The accidental duplicate Module 5
  block (and its trailing `# Module 5 — Methods in Java` fragment) was excluded; the practice-version
  recommendation sentence was retained with the mini-projects appendix. The original bulk-import manifest
  and hashes remain untouched; all new files are intentionally outside that manifest.
- Updated `outlineStatus` to `"source-imported"` in Module 7 `module.json` (Modules 8–12 already had it).
  No existing IDs, ordering, statuses or API contracts changed. All 105 new lessons use schema v1,
  `role: lesson`, `contentStatus: published`, `published: true`, module-specific tags/topic groups, and
  beginner/intermediate difficulty ranges; existing bulk-import files in Modules 8–12 keep their original
  JSON/YAML metadata and orders, with new orders appended.
- Current registry: **1143 entities, 0 errors** (68 containers + 1075 articles/references), **963
  learning topics**, **792 published**, **171 pending**, **112 source references**; preparation
  **792/963 = 82.24%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for Modules 7–12 (11 Module 7 lessons; 14/27/15/17/21 appended supplement lessons; table/code/mermaid
  rendering assertions; 963 topics / 792 published / 171 pending / 1075 articles).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md`.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring.md`,
  `docs/content-authoring-rules.md`, `docs/content-testing.md`, `docs/content-architecture.md`,
  `docs/adding-learning-answers.md` and `docs/syllabus-implementation.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test` (~145 s).
- `npm.cmd --prefix server run content:validate`: **1143 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 963 topics / 792 published / 171 pending / 1075 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

The nine remaining Java Fundamentals topics still have no supplied source and remain pending/empty; no
Core Java module is empty. Await supplied Java Fundamentals content for those nine topics and publish them
preserving existing permanent IDs and ordering; do not fabricate content.


## DSA Part 2 Modules 1–4 content — 2026-12-18

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- DSA Part 2 Module 1 **Algorithm Fundamentals** (`01-algorithm-fundamentals/`): 9 published supplement
  lessons under permanent IDs `file:java-data-structures-and-algorithms-algorithm-fundamentals-<slug>`
  (orders 904–912), covering 1.1–1.9 including calculation rules, amortized complexity, common Java data
  structure complexities and Module 1 interview questions.
- DSA Part 2 Module 2 **Arrays** (`02-arrays/`): 27 published supplements (orders 28–54), covering 2.1
  Introduction to Arrays and all 26 supplied problems (12 Easy, 10 Medium, 4 Hard) with difficulty and
  topic group metadata matching the module.
- DSA Part 2 Module 3 **Strings** (`03-strings/`): 18 published supplements (orders 19–36), covering 3.1
  Introduction to Strings plus problems and algorithms 1–17 including KMP, Rabin-Karp, Z algorithm and
  the string-searching comparison table.
- DSA Part 2 Module 4 **Sorting Algorithms** (`04-sorting-algorithms/`): 17 published supplements
  (orders 14–30), covering 4.1–4.13, the complete sorting complexity comparison, Module 4 interview
  questions, the Placement Preparation problem-priority appendix, and the Final Module Completion
  Checklist with Overall Coverage.
- Every original bulk-import file, ID and hash in Modules 1–4 was preserved; all 71 supplements use
  schema v1, `role: lesson`, `contentStatus: published`, `published: true`, `tags: ["Java", "DSA"]`, and
  module-appropriate topic groups and difficulty metadata.
- Archived the supplied sources as `docs/sources/dsa-part-2-module-1-algorithm-fundamentals.md` through
  `docs/sources/dsa-part-2-module-4-sorting-algorithms.md` plus
  `docs/sources/dsa-part-2-placement-and-checklists.md`. These files are intentionally outside the
  original 844-file bulk-import manifest.
- Current registry: **1214 entities, 0 errors** (68 containers + 1146 articles/references), **1034
  learning topics**, **863 published**, **171 pending**, **112 source references**; preparation
  **863/1034 = 83.46%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for the DSA Part 2 Modules 1–4 supplements (9/27/18/17 appended lessons, orders, permanent IDs, table
  and code rendering assertions, and 1034/863/171/1146 totals).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md` with all 1146 article rows.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring-rules.md`,
  `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test` (~157 s).
- `npm.cmd --prefix server run content:validate`: **1214 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 1034 topics / 863 published / 171 pending / 1146 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

The nine remaining Java Fundamentals topics still have no supplied source and remain pending/empty. DSA
Part 2 Modules 5–7 were supplied next and are handled in the following section.


## DSA Part 2 Modules 5–7 content — 2026-12-18

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- DSA Part 2 Module 5 **Binary Search** (`05-binary-search/`): 17 published supplement lessons
  (orders 17–33) under permanent IDs
  `file:java-data-structures-and-algorithms-binary-search-<slug>`, covering 5.1 Introduction to Binary
  Search, 5.2–5.10, the Binary Search on Answer pattern section, and 5.11–5.16 including Median of Two
  Sorted Arrays.
- DSA Part 2 Module 6 **Hashing** (`06-hashing/`): 13 published supplements (orders 15–27), covering
  6.1 Introduction to Hashing through 6.13 Subarray XOR Equal to K.
- DSA Part 2 Module 7 **Two Pointers** (`07-two-pointers/`): 13 published supplements (orders 14–26),
  covering 7.1 Introduction to Two Pointers through 7.10 Trapping Rain Water, plus the shared
  Modules 5–7 Placement Revision Sheet, Important Interview Questions and Final learning checklist.
- Every original bulk-import file, ID and hash in Modules 5–7 was preserved; all 43 supplements use
  schema v1, `role: lesson`, `contentStatus: published`, `published: true`, `tags: ["Java", "DSA"]`, and
  module-appropriate topic groups and difficulty metadata.
- Archived the supplied sources as `docs/sources/dsa-part-2-module-5-binary-search.md` through
  `docs/sources/dsa-part-2-module-7-two-pointers.md` plus
  `docs/sources/dsa-part-2-modules-5-7-placement-and-interview.md`. These files are intentionally
  outside the original 844-file bulk-import manifest.
- Current registry: **1257 entities, 0 errors** (68 containers + 1189 articles/references), **1077
  learning topics**, **906 published**, **171 pending**, **112 source references**; preparation
  **906/1077 = 84.12%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for the DSA Part 2 Modules 5–7 supplements (17/13/13 appended lessons, orders, permanent IDs, table
  and code rendering assertions, and 1077/906/171/1189 totals).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md` with all 1189 article rows.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring-rules.md`,
  `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test` (~156 s).
- `npm.cmd --prefix server run content:validate`: **1257 entities, 0 errors**.
- `npm.cmd --prefix server run content:java-report -- --write-doc`: regenerated
  `docs/java-course-structure.md` with 1077 topics / 906 published / 171 pending / 1189 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched.

### Remaining work

The nine Java Fundamentals topics still have no supplied source and remain pending/empty; do not
fabricate them. Await the next supplied DSA Part 2 module batch or Java Fundamentals content, then
preserve existing bulk-import files/IDs/hashes and append new published supplements. Browser-based
visual QA of `/courses`, the course reader and `/admin/content` remains pending until a desktop browser
is connected.


## DSA Part 2 Modules 8–23 content — 2026-12-18

**Verdict:** implemented and automated checks pass; manual browser walkthrough remains unverified.

### Content implemented

- DSA Part 2 Module 8 **Sliding Window** (`08-sliding-window/`): 7 published supplement lessons
  (orders 15–21), covering 8.1 Introduction to Sliding Window through 8.7 Remaining Sliding Window
  Problems.
- Module 9 **Prefix Sum** (`09-prefix-sum/`): 10 published supplements (orders 12–21), covering 9.1
  Introduction through 9.10 2D Prefix Sum.
- Module 10 **Linked Lists** (`10-linked-lists/`): 10 published supplements (orders 24–33), covering
  10.1 Introduction through 10.10 Remaining Linked List Problems.
- Module 11 **Stack and Queue** (`11-stack-and-queue/`): 10 published supplements (orders 24–33),
  covering 11.1 Stack through 11.10 Stack and Queue Practice Problems.
- Module 12 **Recursion and Backtracking** (`12-recursion-and-backtracking/`): 9 published supplements
  (orders 21–29), covering 12.1 Recursion through 12.9 Recursion and Backtracking Problems.
- Module 13 **Binary Trees** (`13-binary-trees/`): 6 published supplements (orders 22–27), covering
  13.1 Introduction through 13.6 Binary Tree Practice Problems.
- Module 14 **Binary Search Trees** (`14-binary-search-trees/`): 6 published supplements (orders 13–18),
  covering 14.1 Introduction through 14.6 BST Practice Problems.
- Module 15 **Heap and Priority Queue** (`15-heap-and-priority-queue/`): 5 published supplements
  (orders 14–18), covering 15.1 Heap through 15.5 Heap Practice Problems.
- Module 16 **Greedy Algorithms** (`16-greedy-algorithms/`): 6 published supplements (orders 16–21),
  covering 16.1 Introduction through 16.6 Greedy Practice Problems.
- Module 17 **Graphs** (`17-graphs/`): 12 published supplements (orders 29–40), covering 17.1
  Introduction through 17.12 Graph Practice Problems.
- Module 18 **Dynamic Programming** (`18-dynamic-programming/`): 12 published supplements (orders
  41–52), covering 18.1 Introduction through 18.12 Longest Increasing Subsequence — LC 300. The
  supplied 18A–18E category headings organize the source but are not standalone lessons.
- Module 19 **Bit Manipulation** (`19-bit-manipulation/`): 6 published supplements (orders 15–20),
  covering 19.1 Bitwise Operators through 19.6 Generate Subsets Using Bitmasking.
- Module 20 **Mathematics and Number Theory** (`20-mathematics-and-number-theory/`): 6 published
  supplements (orders 12–17), covering 20.1 Euclidean Algorithm through 20.6 Permutations and
  Combinations.
- Module 21 **Matrix** (`21-matrix/`): 5 published supplements (orders 12–16), covering 21.1 Matrix
  Traversal through 21.5 Matrix Practice Problems.
- Module 22 **Trie** (`22-trie/`): 3 published supplements (orders 10–12), covering 22.1 Introduction
  through 22.3 Trie Practice Problems.
- Module 23 **Advanced Data Structures** (`23-advanced-data-structures/`): 13 published supplements
  (orders 13–25): 23.1 Segment Tree through 23.10 Rolling Hash plus the three shared appendices —
  DSA Placement Preparation — Priority Order, Important DSA Pattern Recognition Cheat Sheet and
  Standard Format for Every DSA Coding Lesson.
- Every original bulk-import file, ID and hash in Modules 8–23 was preserved. All 126 supplements use
  schema v1, `role: lesson`, `contentStatus: published`, `published: true`, `tags: ["Java", "DSA"]`,
  and module-appropriate topic groups and difficulty metadata.
- Archived the supplied sources as `docs/sources/dsa-part-2-module-8-sliding-window.md` through
  `docs/sources/dsa-part-2-module-23-advanced-data-structures.md`, plus
  `docs/sources/dsa-part-2-modules-8-23-overview.md` and
  `docs/sources/dsa-part-2-modules-8-23-placement-and-authoring.md`. These files are intentionally
  outside the original 844-file bulk-import manifest.
- Current registry: **1383 entities, 0 errors** (68 containers + 1315 articles/references), **1203
  learning topics**, **1032 published**, **171 pending**, **112 source references**; preparation
  **1032/1203 = 85.79%**.

### Tests and docs updated

- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations
  for the DSA Part 2 Modules 8–23 supplements (7/10/10/10/9/6/6/5/6/12/12/6/6/5/3/13 appended lessons,
  module totals, orders, permanent IDs, table/code/mermaid rendering assertions, shared appendix
  assertions, and 1203/1032/171/1315 totals).
- Updated `server/scripts/report-java-content.js` source note and regenerated
  `docs/java-course-structure.md` with all 1315 article rows.
- Updated current counts and module status in `README.md`, `PROGRESS.md`,
  `docs/java-material-import.md`, `docs/java-content-tracker.md`, `docs/content-authoring-rules.md`,
  `docs/content-testing.md` and `docs/content-architecture.md`.

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed** (`javaSkeleton.test.js` +
  `javaMaterialImport.test.js`).
- Full server suite: **169/169 passed, 0 failed, 37 suites** against `lms_test`.
- `npm.cmd run content:validate`: **1383 entities, 0 errors**.
- `npm.cmd run content:java-report -- --write-doc`: regenerated `docs/java-course-structure.md` with
  1203 topics / 1032 published / 171 pending / 1315 articles.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules transformed.
- No browser connected, so manual course-reader/Content Manager walkthroughs remain unverified. No real
  `lms` database data was touched; tests used `lms_test` only.

### Remaining work

The Java Fundamentals module is now complete (11/11 published). The supplied DSA Part 2 Modules 8–23
batch is complete, and all DSA Part 2 modules 1–23 have their preserved bulk-import files plus appended
supplements. Browser-based visual QA of `/courses`, the course reader and `/admin/content` remains
pending until a desktop browser is connected.

---

## Java Fundamentals module completed — 2026-12-18

The supplied Module 1 (Java Fundamentals) material was imported into the existing `file:java-core-java-java-fundamentals` module.

### What changed

- Published the nine pending roadmap topics with complete lesson bodies: JDK/JRE/JVM, compilation and execution, variables and constants, data types, type casting, operators, Scanner input, variable scope and command-line arguments.
- Extended the published Introduction to Java lesson with the new sections it lacked: Java history, editions, output methods and format specifiers, comments, naming conventions and identifiers.
- Added an eleventh topic, `file:java-core-java-java-fundamentals-module-1-practice-interview-questions-and-mini-project`, containing the 45 practical programming questions, 20 interview Q&A, 15 output-based questions, 10 MCQs, the Student Result Calculator mini project and the revision checklist.
- Updated `server/tests/javaSkeleton.test.js` and `server/tests/javaMaterialImport.test.js` expectations (11 Java Fundamentals topics, all published; 1204/1042/162/1316 totals).
- Regenerated `docs/java-course-structure.md` and refreshed current counts in `README.md`, `docs/content-architecture.md`, `docs/content-authoring.md`, `docs/content-authoring-rules.md`, `docs/content-testing.md`, `docs/java-content-tracker.md` and `docs/java-material-import.md`.

### Current registry

- **1384 entities, 0 errors** (68 containers + 1316 articles/references)
- **1204 learning topics: 1042 published, 162 pending**; 112 source references
- Preparation: **1042 / 1204 = 86.54%**
- Java Fundamentals: **11/11 topics published (100%)**

### Verification (actual results)

- Targeted Java integrity tests: **10/10 passed**.
- Full server suite: **169/169 passed, 0 failed, 37 suites** (~144 s) against `lms_test`.
- `npm.cmd run content:validate`: **1384 entities, 0 errors**.
- `npm.cmd run content:java-report -- --write-doc`: regenerated `docs/java-course-structure.md` with all 1316 article rows.
- `npm.cmd --prefix client run build`: **passed**, 1,813 modules.
- Browser walkthroughs of the course reader remain unverified (no desktop browser connected). No real `lms` data was touched.

### Remaining work

All supplied answers are now published, so no learning topic remains pending (see the next entry).

---

## All supplied answers published + topic/module colour foundation — 2026-12-18

### Content completion (owner-authorized)

The 162 remaining learning topics were completed with original answers (100 company prompts,
40 Exception Handling practice prompts, 20 SQL prompts and 2 DSA outline entries). Identity,
provenance and byte-level verification are recorded in `docs/sources/java-authored-completion.json`
and `server/tests/javaAuthoredCompletion.test.js`. Current registry: **1384 entities, 0 errors**,
**1204 learning topics (1204 published, 0 pending)**, 112 source references (111 published + 1 draft),
preparation **100%**.

### Design foundation (this session)

- Split `client/src/styles/index.css` into `tokens.css`, `base.css`, `components.css`, `prose.css`,
  `code.css` and `topics.css`; `index.css` is imports only.
- Added topic (7 families), module (12-colour palette), status, difficulty, callout and syntax tokens
  in both themes, mapped into `tailwind.config.js`.
- Added `client/src/config/` (`topics.js`, `modulePalette.js`, `statuses.js`, `difficulty.js`) and shared
  UI (`TopicBadge`, `DifficultyBadge`, `IconButton`, `ToggleChip`); `ContentStatusBadge` now uses the
  status tokens and icons.
- Server: `contentSchema.js` validates optional `topic`, `color`, `difficulty`, `leetcodeNumber` and
  `estimatedMinutes`; `contentRegistry.topicOf()` resolves inheritance; `contentTracker` reports
  per-topic totals; `assign-module-colors.js` saved a stable colour for all 61 modules; `topic` was set
  on all 6 parts and 3 module overrides.
- Course syllabus and article reader now use inherited context tokens (module dot/icon, progress bar,
  badges, draft callout).

### Verification (actual results)

- Full server suite: **179/179 passed, 0 failed, 37 suites**.
- `content:validate`: **1384 entities, 0 errors**.
- `content:java-report -- --write-doc`: regenerated with 1204 topics / 1204 published / 0 pending / 1316 articles.
- Client production build: **passed, 1,819 modules**.
- Browser QA (360 px layout, visual contrast, drawers) remains unverified: no desktop browser connected.

### Still pending from the redesign brief

Full folder restructure and `CoursesPage` split, home dashboard, command palette and shortcuts,
roadmap and progress pages, practice tracker, code highlighting and callouts, reading settings,
and ESLint/Prettier.

---

## Page-wise pastel colour identities + API status view — 2026-12-18

### What changed

- Added `client/src/config/pages.js`: one identity per route (name, colour, icon, admin/studio flags,
  learner and admin nav groups) and `pageForPath()`.
- Added `client/src/styles/pages.css`: 16 pastel colour sets in light and dark, `[data-page]` mappings for
  all learner, studio and admin screens, plus `page-*` helper classes and the admin strip.
- `AppShell` sets `data-page` from the route and gained the mobile bottom tab bar. `AdminShell` sets
  `data-page` and shows an "Admin"/"Studio" strip. `PageHeader` is now a pastel band with an icon tile.
  Sidebar and admin navigation items use per-page icon tiles and page-coloured active states.
- Added `GET /api/admin/system` (owner-only, read-only) and `/admin/api` (`ApiStatusPage`) with API,
  database, content-registry and auth cards plus an endpoint-group table.
- Added `server/tests/adminSystem.test.js` (owner-only + real values + no secrets).

### Contrast check

All 17 `pg-ink` on `pg-soft` pairs pass WCAG AA in both themes; the lowest is 6.93:1 (API status, light).

### Verification

- `adminSystem` tests: 2/2 passed.
- Full server suite: **181/181 passed**, 0 failed, 37 suites (~128 s) against `lms_test`.
- `content:validate`: 1384 entities, 0 errors.
- Client build: passed, 1,821 modules.
- Not checked: real-browser visuals for each pastel page (light/dark, 360 px); no desktop browser was connected.

---

## Production deployment scaffolding + Atlas database — 2026-12-18

### What changed

- `server/src/config/env.js`: added `TRUST_PROXY` (false by default) and `COOKIE_SECURE` (auto: Secure cookies only when `NODE_ENV=production`, overridable for plain-HTTP checks). `app.js` uses the configured proxy trust; `authService` uses the cookie override.
- Added `server/Dockerfile`, `client/Dockerfile`, `client/nginx.conf`, `server/.dockerignore`, `client/.dockerignore`.
- Added `docker-compose.yml` (local MongoDB container) and `docker-compose.prod.yml` (external MongoDB Atlas).
- Added `server/.env.production.example` and `client/.env.production.example`; `.gitignore` now unignores the production example files while real `.env*` files stay ignored.
- Added `ecosystem.config.cjs` (PM2, single instance because the login limiter is in-memory), `.nvmrc` (Node 22) and `.github/workflows/ci.yml` (server tests + content validation + client build).
- Root `package.json`: `build`, `start`, `prod:check`, `docker:up`, `docker:down`.
- Documentation: `docs/deployment.md` plus README section 22 and docs-table entry.
- Atlas production connection configured locally in `server/.env.production` (git-ignored, values never printed); read-only ping succeeded against database `lms`.

### Verification (actual results)

- Full server suite: **181/181 passed**, 0 failed, 37 suites.
- `docker compose config` for both compose files: valid.
- Atlas read-only `ping`: ok, database `lms`.
- Client build unchanged since the last green run (no client code touched in this step).
- Not run: actual container build/start or a deployment (nothing was deployed).

## Responsive/performance extension — completed (2026-12-19/20)

Owner approved all remaining phases after Phase 0. Branch: `refactor/responsive-performance-cleanup`.
Existing uncommitted documentation/CI/package edits have been preserved; no production database changes.
Full audit and baseline: `docs/responsive-performance-audit.md`.

- Phases 1–7: shared native modal/drawer behavior, explicit Tab wrapping, responsive short-height scrolling,
  resize scroll unlock, safe-area spacing, mobile input/touch sizing, reader TOC breakpoint, wrapping,
  accessible code/table/command scrolling, editor labels and optional backup article-state counts.
- Phases 8–13: confirmed unused bindings removed; identical tree helpers extracted; routes lazy-loaded;
  study-state in-flight reads shared without caching settled data; auth/progress/poll stale-response handling;
  admin skill reads reuse the existing provider; selected article body and duplicate export queries reduced;
  file search uses an internal WeakMap projection and database candidates use a cursor.
- Final fixes from the closing browser pass: the TipTap table overflow at 320 px (the editor now scrolls
  locally and gets its intended full width), a redundant Home skeleton that caused CLS, and the stale
  `.tiptap .tableWrapper` rule. Home layout shifts are now 0 under throttled Lighthouse conditions.
- Final automated checks (2026-12-20): server **187 tests / 187 passed / 0 failed / 37 suites** (~160 s,
  `lms_test`); client **34/34 passed** (7 files); `content:validate` **1384 entities / 0 errors**;
  `npm run lint` clean; production build **1837 modules** in 5.65 s (main JS **294.36 kB / gzip 93.88 kB**,
  lazy editor 437.14 kB / gzip 138.31 kB, CSS 84.85 kB / gzip 16.75 kB, no chunk-size warning).
- Browser checks (Chromium via local Chrome, isolated `lms_browser_test` fixtures): responsive spec
  **38/38 passed** = 24 route examples × 17 widths (320, 360, 375, 390, 414, 430, 600, 768, 820, 1024,
  1280, 1366, 1440, 1536, 1920, 2560, 3840) × both themes with no document-level overflow and no unexpected
  console errors, plus drawer focus/scroll-lock, short-height Markdown dialog, code/table local scrolling
  and axe scans; workflow spec **4/4 passed** (owner create/edit/delete, learner study persistence, all
  module types, theme persistence, search navigation, prompts, exports, import, backup/restore round trip,
  slow/failed API retry, empty results, study-read dedupe).
- Lighthouse lab comparison (390×844 simulated mobile, same fixture API, 3 runs each; `artifacts/performance/`):
  performance **93/80/82 → 100/100/100**, accessibility 100 → 100, LCP ~1.21 s both, **CLS 0.105/0.442/0.375
  → 0.000/0.000/0.000**, TBT 225/14/11 ms → 9/13/13 ms, transfer **1,464,783 → 1,227,668 bytes (−16.2%)**.
  These are lab numbers, not real-user INP or production measurements.
- Not verified: physical iOS/Android devices, Firefox/WebKit engines (not installed), screen readers,
  real mobile keyboards/safe areas, browser zoom percentages, and the older B19–B49 manual walkthroughs.
- Dependency advisories: existing npm audit advisories affect Vite/esbuild and React Router; npm's fixes
  require major upgrades, deliberately outside this compatibility-preserving cleanup.
- Changes remain uncommitted; no push, merge or deployment performed.

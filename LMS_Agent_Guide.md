# LMS_Agent_Guide.md — Master instructions for the coding agent

Personal MERN LMS at `C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman`.
This file is the entry point named in the resume prompt. The detailed documentation lives in [`docs/`](./docs/readme.md).

## Read this before editing

1. `PROGRESS.md` — what is done, what is next, known issues.
2. `docs/project-requirements-document.md` — product contract and acceptance criteria.
3. `docs/feature-development.md` — the 14 phases, post-14 extensions and their status.
4. `docs/architecture.md`, `docs/database.md`, `docs/api.md` — shapes that must not break.
5. `docs/design.md`, `docs/account-settings-and-backgrounds.md`, `client/README.md` — theme/token/background architecture, System mode, 25 page identities, account settings, dark palette rules and client tests.
6. `docs/content-architecture.md`, `docs/content-schema.md`, `docs/content-testing.md` — hybrid file-course registry and study contract.
7. The code: `server/src/**`, `client/src/**`, `server/tests/**`, `client/tests/**`.

Compare what `PROGRESS.md` says with what the code does. **The code wins.**

## Working rules

- Work on **one phase at a time**, starting with the first unfinished phase. If the user says "next", read `PROGRESS.md` and continue. If all phases are explicitly requested, do them in order, testing each.
- Inspect existing instructions, Git changes, package files, environment examples, models, routes and tests first. Preserve existing edits and working endpoints. Never assume sample code from an earlier chat exists.
- Reuse the project language and package manager: **JavaScript + npm**. PowerShell commands with the correct working folder.
- Deliver complete, runnable changes. **No placeholder buttons, fake dashboard counts or hardcoded lessons.**
- Keep database data separate from source. **Never drop, reset or reseed the real `lms` database.** Tests use `lms_test` (and the helper refuses non-`_test` names); never point tests at production. Back up and document rollback before any destructive change. No secrets or personal learning data in Git or tracked docs.
- **Secret hygiene:** real values belong only in ignored `server/.env` / `server/.env.production` or the deployment dashboard. Example files (including `server/.env.production.example`) must contain placeholders only. Never repeat an exposed credential in docs, chat, logs or `PROGRESS.md`; recommend rotation and treat Git history as compromised when something is committed. The `server/backups/` directory is ignored; owner backups are written there.
- Update `PROGRESS.md` after each phase/extension: completed work, file paths, commands, test results, remaining issues, next action, suggested commit message. No passwords, tokens or personal learning content.
- A passing build does not prove a workflow works. Report automated and manual checks separately and honestly. Never push or deploy unless asked. Playwright/axe/Lighthouse exist as dev tooling (Chromium via local Chrome), so browser QA is now partly automated; physical devices, Firefox/WebKit, screen readers and mobile keyboards remain explicit manual/unverified items.
- **Theme contract:** preserve the five-layer token system. Page blocks declare only `--pg*` roles; semantic tokens never derive from page identity; dark primitives are centralized (`--dc-*` / `--dk-*`); no hardcoded colour literals in JS/JSX or CSS (raw RGB triplets stay in palette layers including `themes/background-palette.css`); no new `!important` outside `prefers-reduced-motion`; Tailwind `<alpha-value>` mapping is retained; the `lms-theme` storage key (`light`/`dark`/`system`) and `index.html` pre-paint script are preserved. Light mode is frozen by `client/tests/fixtures/lightTheme.snapshot.json` + `lightThemeFreeze.test.js` — do not change light tokens without an explicit owner decision and intentional snapshot update. Use charcoal per-page dark palettes, the shared admin charcoal foundation and the independent dark code palette; keep WCAG contrast targets, luminance hierarchy and the blue-channel safeguard passing in `pageThemes.test.js`. Background rendering is a separate layer (`themes/background-palette.css`, `pages/background-presets.css`, `pages/background-defaults.css`, `layouts/background-effects.css`, identifiers/defaults in `shared/backgrounds.js`): it owns only `--page-bg-*`/backdrop variables and must never alter card, dialog, semantic or code colours. Root preference attributes (`components/settings.css`) change sizing/spacing/motion only. The four new page identities (`profile`, `settings`, `admin-profile`, `admin-settings`) reuse existing frozen light roles and are validated separately; `prefers-reduced-motion` always wins over optional animation.

## Product contract

The first successful workflow:
**Admin → Java → Module 1 "Java Fundamentals" → Add Question → "What is Java?" → paste a formatted answer → Save → View as learner.** Refresh, restart the server: the answer is still there.

- One source of truth per content kind: MongoDB for website-editable content, owners/registered learners (including additive profile fields, `sessionVersion`, `avatarPresent`/`avatarVersion`), `accountpreferences`, private `accountavatars`, and private study state (including `contentstudystates` for file articles); the Markdown/JSON registry under `server/content/` for the code-authored Java/DSA course. A successful save/registry change is readable on the next fetch/request-driven rescan; no client content cache is authoritative. `shared/` holds ESM preference/background contracts imported by both client and server.
- A login expiring, a browser closing or an agent running out of tokens must **never** delete content.
- Unsaved edits warn before reload/close and when Cancel is pressed. A session-expiry redirect loses text that was never saved (known limit); local disk loss needs a separate backup.
- Public reading for published content (local or hosted Vercel + Render + Atlas); owner login required for every database write, backup, owner content/report, admin status and owner-only controls. Registered learners have private server-side study/account data via `/api/auth/*` and `/api/account/*`; guests keep checkbox progress in a signed cookie and notes in session storage. The admin login username placeholder is only a deployment hint — the single database owner document (normalised username, `OWNER_DISPLAY_NAME` display name) is authoritative. `owner:create` does not rename an existing owner; keep exactly one owner and back up before credential changes.
- Account security: `/api/account/*` always uses `requireAccount` + session `sv` check + `X-LWS-Account` binding (`409 ACCOUNT_CHANGED`) + `Cache-Control: private, no-store`. Profile fields are allow-listed/length/URL validated; preferences use shared validation + optimistic `revision` (`409 PREFERENCE_CONFLICT`); passwords/session revoke require current password, use hash compare-and-swap, increment `sessionVersion` and invalidate other cookies; avatars accept only raw ≤2 MB PNG/JPEG/WebP validated server-side and stored privately; sensitive mutations share a 15/15-min/account limiter. Learner accounts cannot access admin studio or owner dashboard preferences. Personal export contains no hashes/tokens/avatar bytes; owner content backup excludes account credentials/preferences/avatars/guest rows. Notifications, account deletion and device/email delivery are intentionally not enabled.
- No AI API key, external account or paid service. Deployment/CI (Vercel, Render, Atlas, Docker/nginx, PM2, GitHub Actions) is supported; CI runs content validation, server tests, client tests and client build.

## Stack

Express 4 · Node 20+ · Mongoose 8 · MongoDB/Atlas · React 18 · Vite 5 · React Router 6 · Axios ·
Tailwind 3 · Lucide · TipTap 2 + marked (admin editor, lazy chunk) · DOMPurify · highlight.js (lazy syntax highlighting) ·
sanitize-html (server) · PDFKit / puppeteer-core / docx / pptxgenjs (exports). Local fonts/system stack only; no telemetry, CDN or AI provider.

## Ports and defaults

| Thing | Value |
| --- | --- |
| API | `http://127.0.0.1:5000/api` |
| UI | `http://127.0.0.1:5173` |
| Database | `mongodb://127.0.0.1:27017/lms` |
| Test database | `mongodb://127.0.0.1:27017/lms_test` |

## Phase map

| # | Phase | Status |
| --- | --- | --- |
| 1 | Backend + MongoDB + read API + React read UI | ✅ |
| 2 | Owner login + admin dashboard | ✅ |
| 3 | Content management + paste editor | ✅ |
| 4 | Learner experience + search | ✅ |
| 5 | PDF / Word / PowerPoint export | ✅ (UI checks unverified) |
| 6 | Five module types | ✅ (UI checks unverified) |
| 7 | Backup and restore | ✅ (UI checks unverified) |
| 8 | Progress | ✅ (UI checks unverified) |
| 9 | Favorites | ✅ (UI checks unverified) |
| 10 | My notes | ✅ (UI checks unverified) |
| 11 | Revision mode | ✅ (UI checks unverified) |
| 12 | Bulk import | ✅ (UI checks unverified) |
| 13 | Prompt library | ✅ (UI checks unverified) |
| 14 | Release checks and handoff | ✅ (automated checks; browser checks unverified) |
| 15–25 | Hybrid DB + file courses, Java import/Module 1, reader + file study state | 🟡 core reader/study done; mixed-source CRUD/assets/watcher/manual QA pending |
| Post-14 | Charcoal dark theme + frozen light, syntax highlighting, admin API status, resizable split, optional learner accounts, account profile/settings/backgrounds | ✅ automated; manual/device/Firefox/WebKit/screen-reader QA pending |

## Commands

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install
npm --prefix client install
npm --prefix server run dev          # terminal A
npm --prefix client run dev          # terminal B
npm --prefix server test             # 255 tests / 54 suites, lms_test only
npm --prefix client test             # 56 theme/page/background/preference tests
npm --prefix client run test:browser # 83 Playwright suite tests (Chromium/local Chrome; lms_browser_test)
npm --prefix server run content:validate   # 1384 entities, 0 errors expected
npm --prefix client run build        # production build (1862 modules currently)
npm run lint                         # repository lint check
npm run prod:check                   # validate + server tests + client tests + build
npm --prefix server run seed:sample  # idempotent demo data, never deletes
# one-time owner bootstrap (reads ignored env OWNER_USERNAME / OWNER_PASSWORD / OWNER_DISPLAY_NAME):
npm --prefix server run owner:create
npm --prefix server run owner:create -- --force   # reset same normalised username only
```

## Required reply after each phase

1. Phase number and verdict: **passed / partially passed / blocked**.
2. Behaviour implemented + files changed.
3. Exact PowerShell commands and environment changes.
4. Checks run with actual results, and checks still unverified.
5. Short browser test path with expected results.
6. `PROGRESS.md` updated + next phase identified.

## Data safety protocol

```powershell
# back up before any script that writes or deletes
mongodump --uri="mongodb://127.0.0.1:27017/lms" --out="server\backups\dump-$(Get-Date -Format yyyyMMdd-HHmmss)"

# rehearse a restore into a separate database first
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="lms.*" --nsTo="lms_restore.*" "server\backups\dump-YYYYMMDD-HHMMSS\lms"
```

Before owner/content changes also take an owner-only JSON backup (`/api/backup/export`), which includes
skills/modules/questions, database study state and optional file-article `contentStudyStates` (never
owners/users/password hashes/tokens/account preferences/avatars/guest rows). Signed-in accounts can export
their own profile/preferences/study/notes via Settings → Data and Privacy (never hashes, tokens or avatar
bytes). Existing owner backups live under ignored `server/backups/`. Never record their secrets in docs or
`PROGRESS.md`. A full `mongodump` includes credentials/preferences/avatars and needs equivalent protection.
If any real credential was ever committed in an example file, remove it from the tip and recommend
rotating it; history remains compromised until rotated.

## Resume prompt for a fresh session

> Read `LMS_Agent_Guide.md` and `PROGRESS.md`, inspect the repository, and compare the last recorded result
> with the actual code. Preserve existing data and edits. Finish any incomplete checks from the last phase,
> then implement the next unfinished phase. # PROGRESS — Learn With Suman (Personal MERN LMS)

Durable phase log. A new session should read this file first, then compare it with the actual code.
No passwords, tokens or personal learning content belong in this file.

> **Historical entries note:** phase logs below are retained as written at their snapshot dates. Older
> statements such as "client has no automated tests", "181 tests", "1,821 modules" or pending-topic counts
> are superseded by the current entries at the top and by the current code. Current verified totals are
> **255 server tests / 54 suites**, **56 client tests**, **1384/0 content validation errors**, 1204 published
> learning articles / 0 pending topics, a passing client build (**1862 modules**) and **83 Playwright
> browser tests** in Chromium (**83/83 passed** in the last clean run, 22.0 min; see `PROGRESS.md`). The latest account-settings/
> background entry adds private profile/settings routes, System mode, 25 page identities and the
> independent background renderer plus 9 account-settings and 1 background-contrast E2E tests; physical
> touch/pen hardware, Firefox/WebKit and screen readers remain unverified.

## Account profile, settings, preferences and page backgrounds — 2026-12-26

**Verdict: automated verification passed (server 255/255 across 54 suites, client 56/56, lint, production build 1862 modules, `content:validate` 1384/0, full 83-test Chromium Playwright/axe suite 83/83 in 22.0 min); physical devices, Firefox/WebKit, screen readers and deployment QA not run.**

- **Behaviour:** registered learners and the owner get private `/profile`, `/settings/:section?`, `/admin/profile` and `/admin/settings/:section?` screens inside `AppShell` or `AdminShell`. Settings sections: `account`, `appearance`, `backgrounds`, `learning` (learner) or `dashboard` (owner), `security`, `accessibility`, `notifications` and `privacy`. `notifications` shows an honest no-delivery notice (no email/push); notification preferences, device inventory and account deletion are deliberately not enabled. Profile edits, private raster avatar upload/remove, real study stats/recent activity and a personal JSON export live on Profile; password change and session revoke require the current password and invalidate other sessions.
- **Server/account contract:** new private `/api/account/*` routes behind `requireAccount` + session-version checks; protected writes bind `X-LWS-Account: <kind>:<id>` and reject mismatches with `409 ACCOUNT_CHANGED`; responses are `private, no-store`; avatars are validated PNG/JPEG/WebP (2 MB, server signature/dimension checks, re-encoded client PNG max 512 px) stored separately in `accountavatars`; shared-validated preferences live per account with optimistic `revision` (`409 PREFERENCE_CONFLICT`); additive profile/sessionVersion/avatar metadata defaults need no bulk migration. Owner content backup still excludes credentials/preferences/avatars; personal export omits password hashes, tokens and avatar bytes.
- **Theme/backgrounds:** `lms-theme` now supports `light`/`dark`/`system` with live OS listener; 25 page identities add `profile`, `settings`, `admin-profile`, `admin-settings` by reusing frozen light roles and dark families/foundation. The independent background stack (`themes/background-palette.css`, `pages/background-presets.css`, `pages/background-defaults.css`, `layouts/background-effects.css`, `shared/backgrounds.js`) owns only backdrop variables/presets/effects/legacy aliases; preview/cancel/apply/reset-page and confirmed apply-all/reset-workspace never clear progress, notes, profile or the other theme's choices. Account/device preference caches (`lws-preferences:v1:*`), per-tab `sessionStorage` drafts, cross-tab sync and stale-account rejection keep two accounts/tabs isolated; `prefers-reduced-motion` always wins over root preference attributes.
- **Layout regression fixed:** the first clean full browser run after the feature passed 77/83 and failed only the 6 desktop `layout-overlap.spec.js` cases (laptop/large monitor/ultrawide, light/dark). Closed desktop `<details class="account-menu">` panels leaked link boxes into `.sidebar-content` because `.account-menu-panel { display: grid; }` overrode native closed-details hiding. `client/src/styles/components/settings.css` now explicitly hides `.account-menu:not([open]) > .account-menu-panel`, hides summary markers and positions the open panel as a bottom-anchored overlay with bounded width. Rebuilt; targeted layout-overlap 12/12 (1.9 min) and full suite 83/83 (22.0 min).
- **Files:** shared `shared/preferences.js`, `shared/backgrounds.js`; server account routes/controllers/models/middleware/tests (`accountSettings.test.js`); client `pages/ProfilePage.jsx`, `pages/SettingsPage.jsx`, `components/AccountMenu.jsx`, `components/PageColorPicker.jsx`, `components/RequireAccount.jsx`, `components/profile/ProfileAvatar.jsx`, `context/PreferencesContext.jsx`, updated `ThemeContext`/`AuthContext`/`StudyContext`, `utilities/preferencesStorage.js`, `utilities/usePageBackground.js`, `utilities/useUnsavedChanges.js`, `styles/components/settings.css` and background CSS sheets, `tests/backgroundPalette.test.js`, `tests/preferences.test.js`, `e2e/account-settings.spec.js` (9), `e2e/background-contrast.spec.js` (1); docs across root, `docs/` and `client/` guides.
- **Verified:**
  - `npm.cmd run lint` → passed.
  - `npm.cmd --prefix server test` → **255 tests / 54 suites**, 255 passed, 0 failed (`lms_test` only).
  - `npm.cmd --prefix client test` → **56/56 passed**.
  - `npm.cmd --prefix server run content:validate` → **1384 entities, 0 errors**.
  - `npm.cmd --prefix client run build` → passed (**1862 modules**; main JS 321.67 kB / gzip 102.08 kB, lazy editor 436.86 kB / gzip 138.28 kB, CSS 123.38 kB / gzip 22.58 kB).
  - `npm.cmd --prefix client run test:browser` → **83/83 passed** (22.0 min; isolated `lms_browser_test`, port 4175) after the rebuild: layout-overlap 12, resizable 3, responsive/a11y 38, sidebar 3, study-checkbox 7, topic-note 6, workflows 4, account-settings 9 (private routes/profile/avatar, System mode + preferences reload, background preview/apply/reset/theme independence, sync conflict resolution, account isolation + learner blocked from owner settings, workspace/theme a11y, password + safe export, collapsed/mobile menu keyboard focus, two-tab drafts + stale-account rejection) and background-contrast 1 (all presets preserve semantic colours/readable text at max intensity).
- **Not verified / manual QA pending:** physical touch/pen devices, mobile keyboards/safe areas, Firefox/WebKit, screen readers, real displays/hover/focus feel, real avatar picks/crops, desktop opening of personal export, the older B19–B49 walkthroughs and an actual deployment target. The earlier Lighthouse lab numbers were not rerun for this pass. Notifications/email/push/device inventory/account deletion do not exist and must not be claimed.
- **Next action:** manual/device QA and commit when ready; no commit, push or deploy performed.
- **Suggested commit message:** `feat(account): add profile settings, System mode and page backgrounds`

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
  snapshots unchanged) shows the owner's own progress across database skills and every file course, plus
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

## Phase 1 — Verify the backend and connect React ✅ PASSED

[Full phase details omitted for brevity - follows the established format]

### Next action

**Phase 2 — Owner login and admin layout.** Add the `owners` collection and `owner:create` script, JWT
session cookie (`lms_session`, HttpOnly, SameSite=Lax, 12 h), login/me/logout endpoints,
`requireOwner` + `requireTrustedOrigin`, `/admin/login` and a protected `/admin` dashboard with real
MongoDB counts.

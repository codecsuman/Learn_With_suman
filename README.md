# Learn With Suman — Personal MERN LMS

A single-owner learning management system built with the MERN stack (MongoDB, Express, React, Node.js). It combines structured file-backed courses (Markdown/JSON), website-editable content in MongoDB, a documentation-style lesson reader, study progress, revision, favourites, prompts, search, and an owner-only admin studio.

The learner interface uses a five-layer CSS token system with an approved light-theme baseline, a charcoal dark theme and System mode, 25 per-page colour identities, an independent account-selectable background renderer, and a shared resizable syllabus/index split panel. Signed-in accounts get private profiles, avatars and sectioned Settings; preferences sync to MongoDB with optimistic revision checks.

---

## What This Project Includes

### Learner-facing features

- **Home dashboard** — real workspace stats, course/skill access, study tools and question skills.
- **Courses** — course overview, syllabus navigation, lesson/article reading and optional progress. Large modules preview three topics with a Show all control; module/section note editors load when opened.
- **Modules and questions** — module index plus Q&A/notes/cheatsheet-style readers.
- **Skills** — skill landing pages for the database library and file-backed courses.
- **Lesson reader** — sanitised lesson rendering, syntax-highlighted code, TOC, reading progress, side/sticky notes.
- **Search** — unified search across saved answers and merged content.
- **Revision** — card sessions by course/skill/module with missed-card review.
- **Favorites** — saved questions/content for signed-in accounts.
- **Prompt library** — reusable prompt cards with search, tag filters, expandable prompt text and copy.
- **Study tracking** — checkbox progress for everyone (including anonymous guest browsers); favourites/notes/revision require a registered account.
- **Theme support** — persisted light/dark/System mode with pre-paint application, per-page palettes and selectable dark/light page backgrounds with previews.
- **Profile & Settings** — private `/profile` and `/settings/:section` screens: editable profile fields and photo (PNG/JPEG/WebP ≤ 2 MB), study stats, appearance/reading/density preferences, per-page background studio (learner and owner workspaces), security actions (change password / sign out other sessions), personal JSON export and honest privacy/notification notes.
- **Account menu** — sidebar/mobile menu with avatar/initials, profile, settings, theme toggle and sign out; compact `<dialog>` account panel on small screens and a quick per-page background picker.
- **Section colors** - eight coordinated palettes and independent controls for sidebar, banners, summary/course cards, progress panels/bars, search/filter panels, inputs and empty states. Available under Page background > Section colors or Settings > Appearance; learner/admin and light/dark choices save separately.
- **Backgrounds** — custom theme-adapted colors and two-color gradients, six additional presets per mode, and 21 supplied dark palette colours + light pastel families; dark/light presets, effects (Gradient/Aurora/Spotlight/Mesh/Grid/Minimal), position, direction, intensity and glow controls, page defaults, legacy aliases, Neutral/Classic light and reduced-decoration modes. Cards/semantic/code colours stay independent of the backdrop.

### Owner/admin features

- Owner login and owner-guarded admin routes (client + server).
- Dashboard, learner progress review, guest progress management and registered-user study inspection.
- Content Manager for the hybrid database/file content model.
- Read-only code-course cards on the admin dashboard: owners can open and study file-backed courses with normal learner tools, while file courses remain uneditable and undeletable in Admin.
- Skills, Modules and Questions management plus a rich Question Editor. Delete controls are disabled with an explanation while children exist; the API still enforces `409 HAS_CHILDREN`. Create/edit forms flag normalized duplicate names before submit while the server remains authoritative, and question filters/editor links keep the selected skill and module.
- Import preview/commit (JSON, Markdown or text question import), Backup export/validate/restore and API/system status — all owner-only. Backups include owner study-state notes and sticky/side note boards while preserving learner accounts' private rows on restore. Successful imports refresh shared skill/module counts, and a successful restore refreshes the shared library and study progress state.
- Public PDF/DOCX/PPTX exports of published learner content (never private notes or study state).

### Technical highlights

- MERN monorepo: `client/` (React 18 + Vite + Tailwind), `server/` (Express ESM + Mongoose) and `shared/` (ESM preference/background definitions imported by both).
- Hybrid content source: MongoDB content + file-backed Java/DSA courses under `server/content/courses/` with permanent `file:<id>` ids.
- Five-layer design-token architecture with snapshot-checked light mode and charcoal dark mode.
- Auth uses HttpOnly JWT cookies; optional registered learner accounts; signed guest cookie for anonymous checkbox progress. Account sessions carry a `sessionVersion` and `X-LWS-Account` binding header; sensitive account actions are rate-limited.
- Node test runner + supertest API suite, client node:test suites, Playwright + axe browser suites, content validation and CI.

---

## Theme, Colour and Layout Documentation

The complete visual-system reference is **[`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md)**. It covers:

- theme switching and persistence (`lms-theme`, pre-paint script, `.dark` on `<html>`, System mode + OS listener);
- the CSS import pipeline and five token layers (`palette.css`/`background-palette.css` → `light.css`/`dark.css` → `tokens.css` → `identities.css` → background renderer → components/settings);
- every light and dark primitive, global role, module/topic palette, code/syntax palette, semantic status colour and the supplied background palette;
- all 25 page identities, their route mapping, light tokens and dark charcoal families (including `profile`, `settings`, `admin-profile`, `admin-settings`);
- the independent background preset/default/effect renderer and how it stays separated from `--pg*`, surfaces, semantic and code colours;
- the dark bridge and how page colours stay separated from semantic/code colours;
- layout alignment: shell grid, sidebar clamp/collapse, account menu, profile/settings grid, mobile header/drawer/bottom nav, reader container queries, sticky rails, resizable split panel, z-index layers and breakpoints;
- test guardrails and checklists for page identities and backgrounds.

Supporting references:

- [`CSS_STRUCTURE.md`](./CSS_STRUCTURE.md) — quick CSS pipeline and where-to-change map.
- [`client/README.md`](./client/README.md) — detailed frontend architecture and token tables.
- [`client/src/pages/README.md`](./client/src/pages/README.md) and [`client/src/pages/admin/README.md`](./client/src/pages/admin/README.md) — page-by-page screen references.
- [`docs/design.md`](./docs/design.md) — design principles and frozen light-theme contract.
- [`docs/account-settings-and-backgrounds.md`](./docs/account-settings-and-backgrounds.md) — profile/settings routes, preference sync, avatar storage, backgrounds and page identities.

### Theme logic in brief

1. `client/index.html` applies the stored mode (`localStorage["lms-theme"]`: `light`, `dark` or `system`) before first paint; missing/`system` resolves through the OS `prefers-color-scheme`, toggling `.dark` and `color-scheme` on `<html>`.
2. `ThemeContext.jsx` + `themeStorage.js` keep selected mode, resolved theme, the `.dark` class, OS-change listener and storage in sync; `ThemeToggle.jsx` flips light ↔ dark; Appearance settings/`PreferencesProvider` sync the choice to the account record via the `lms:theme-selected` event. Tailwind uses `darkMode: 'class'`.
3. Approved light tokens are checked against a reviewed snapshot; semantic colors and contrast checks remain protected. Dark mode is a charcoal system built from `--dc-*` primitives and per-page `--dk-*` families in `themes/palette.css`; background colours live separately in `themes/background-palette.css` (`--bg-*`).
4. `config/pages.js` maps routes to page keys (25 keys); shells set `data-page` once; `pages/identities.css` holds `[data-page='key']` (light) and `.dark [data-page='key']` (dark) blocks that declare only `--pg*` atmosphere roles.
5. In dark mode the `.dark [data-page]` bridge re-points generic surface roles (`--bg`, `--surface`, `--surface-2`, `--border`, etc.) to the active page's roles so existing components inherit the page family. Accent, danger, success, warning, info and code/syntax colours never derive from page identity.
6. `usePageBackground(page)` reads account/device preferences for the resolved theme and emits `data-bg*` attributes (`data-bg-default`, `data-bg-effect`, `data-bg-position`, `data-bg-direction`, legacy flag) plus intensity variables. `pages/background-presets.css`, `layouts/background-effects.css` and `pages/background-defaults.css` render only the backdrop stack; they never change surfaces or page identities. `components/settings.css` maps root preference attributes (font/reading/density/animation/decorations) without editing colour tokens.

### Page-wise colour changes (summary)

| Page family | Light | Dark |
| --- | --- | --- |
| Home, Courses, Search, Revision, Favorites, Module, Question, Sign-in | Neutral paper chrome with visible banner separation | Neutral charcoal chrome |
| Skill, lesson reader, Prompts, Profile, Settings | Dedicated subtle route tints | Dedicated reading/specialty families |
| Admin dashboard | Blue-tinted neutral chrome | Neutral chrome with admin card surfaces |
| Other admin screens | Subtle route identities | Shared admin foundation with distinct identity accents |
| Account workspace overrides | Eight presets or custom section colors | Independently saved presets or custom section colors |

Page backgrounds are independent of these panel/chrome colors and can be changed per page, including custom solid tints or two-color gradients.

RGB token definitions, background families, preset mappings and renderer rules are in `THEME_AND_LAYOUT_README.md` §6–7 and the corresponding CSS files.

### How the layout aligns

- **Desktop shell:** sidebar column `clamp(15rem, 12vw, 19rem)` (collapsed `4.5rem`) + `minmax(0, 1fr)` workspace; sidebar is sticky at full viewport height. `.app-main` is a `workspace` inline-size container capped at `120rem`.
- **Reader layouts:** CSS container queries — course layout switches to a 17rem sticky syllabus at ≥ 68rem workspace; module/notes layouts switch to 16rem/14rem sticky panels at ≥ 60rem; the topic tools rail becomes a sticky 16rem column at ≥ 44rem topic width.
- **Resizable split:** left panel 260–480 px (default 272 px, saved in `lws-split-width`), right panel flexible with `min-width: 0`; handle is sticky, pointer-draggable, keyboard-resizable (24 px steps, Home/End) and double-click resets; below 640 px the handle hides and panels stack.
- **Mobile:** sticky header (menu, brand, search, compact account menu, theme toggle), drawer (`min(18rem, 85vw)`), fixed bottom nav under 640 px with safe-area padding, and mobile content padding that keeps content clear of the nav.
- **Account & settings:** `ProfilePage` uses a wrapping profile header + auto-fit stats grid; `SettingsPage` uses `minmax(12rem,15rem) minmax(0,1fr)` with a sticky nav, collapsing below 768 px; background preset grids auto-fit and theme cards stack on mobile. Root preference attributes adjust interface/reading size, density, list density, animations and decoration without touching colour tokens.

---

## Resizable Syllabus / Index Panel

The course syllabus panel and module index panel share one resizable split implementation.

### Behaviour

- Drag the always-visible vertical handle to resize the left panel; the handle stays sticky in view and highlights on hover/focus using the active topic context colour.
- Width is clamped to **260–480 px**, default **272 px**, and persisted in `localStorage` under `lws-split-width`; one saved width is shared across pages/components.
- The visible panel width adapts to the available workspace, leaving reading room when a wide desktop preference is restored on a tablet. Drag updates use animation frames and persist once at drag end.
- Double-click resets to the default. Keyboard: focus the separator and use **ArrowLeft / ArrowRight** (±24 px) or **Home / End** (min / max).
- Pointer Events support mouse, touch and pen; ARIA `separator` values track the current width.
- Below 640 px the handle is hidden and both panels stack vertically.
- In the article pane the “On this page” and “Notes” tools stay in a sticky right rail at ≥ 44rem; below that they stack under the article. Code blocks and tables scroll inside their own boxes; course overview topic cards use one column.

### Implementation files

- `client/src/components/ResizableSplit.jsx` — shared component (drag, keyboard, reset, sync, mobile behaviour, ARIA).
- `client/src/utilities/resizableLayout.js` — clamp/persist/event helpers and constants.
- `client/src/styles/learning/reader.css` — `.split-panel*` geometry plus reader container queries.
- `client/src/pages/CoursesPage.jsx` — syllabus left, lesson content right.
- `client/src/pages/ModulePage.jsx` — module index left, content right.
- `client/e2e/resizable-syllabus.spec.js` — handle visibility, drag, persistence, reset, keyboard, viewport and overflow checks; screenshots at 260/272/480 px are saved under `client/test-results/`.

---

## Account, Settings and Page Backgrounds

- **Routes:** `/profile`, `/settings`, `/settings/:section?` (private learner, guarded by `RequireAccount`); `/admin/profile`, `/admin/settings`, `/admin/settings/:section?` (owner, guarded by `RequireOwner`). Both reuse `ProfilePage.jsx` / `SettingsPage.jsx` in learner or admin mode.
- **Settings sections:** `account`, `appearance` (default), `backgrounds`, `learning` or `dashboard` (workspace-dependent), `security`, `accessibility`, `notifications`, `privacy`.
- **Profile:** editable display name, full name, bio, location, education, profession, website, GitHub and LinkedIn URLs (validated on server); private PNG/JPEG/WebP avatar ≤ 2 MB stored in its own collection and served with no-store/nosniff/CSP headers; real study stats and recent activity; unsaved-change guard.
- **Preferences:** one shared validated document (`shared/preferences.js`) covering theme (`light`/`dark`/`system`), interface/reading sizes, line height, density, sidebar mode, animations, decorative backgrounds, dark/light per-page backgrounds (preset, effect, intensity, glow, position, direction), revision learning options and admin table density/rows per page. Stored per account in `accountpreferences` with optimistic `revision`; device/default cache keys are `lws-preferences:v1:device` / `lws-preferences:v1:<kind>:<id>`; dirty per-tab drafts stay in `sessionStorage`; conflicts show explicit keep-local/load-server choices.
- **Backgrounds:** 21 supplied dark RGB colours + light pastel families; 10 dark presets + neutral, 12 light presets + classic/neutral, legacy aliases; Defaults are per page/theme from `shared/backgrounds.js`; effects Gradient/Aurora/Spotlight/Mesh/Grid/Minimal with position/direction/intensity/glow sliders; previews require Apply, workspace apply-all/reset confirm; dark/light can be configured independently.
- **Security:** password change/session revoke increments `sessionVersion` (other tabs/devices signed out), current password required, sensitive routes limited to 15 requests/15 min per account; `X-LWS-Account` rejects stale cross-tab writes with `409 ACCOUNT_CHANGED`; personal JSON export excludes password/tokens.
- **Tests:** server `accountSettings.test.js`; client `backgroundPalette.test.js`, `preferences.test.js`, updated theme/page tests; browser `account-settings.spec.js` (9) and `background-contrast.spec.js` (1).
- Full reference: [`docs/account-settings-and-backgrounds.md`](./docs/account-settings-and-backgrounds.md).

---

## Quick Start

### 1. Install dependencies

```powershell
npm install
npm --prefix client install
npm --prefix server install
```

Or use the root convenience script:

```powershell
npm run install:all
```

### 2. Configure environment

Create `server/.env` and optionally `client/.env` from the tracked examples. Never commit real `.env` files or credentials.

#### Server (`server/.env`, see `server/.env.example`)

```dotenv
NODE_ENV=development
HOST=127.0.0.1
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/lms
MONGODB_URI_TEST=mongodb://127.0.0.1:27017/lms_test
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
JWT_SECRET=<generate a random secret of at least 32 characters>
SESSION_TTL_HOURS=12
OWNER_USERNAME=owner
OWNER_PASSWORD=<your local owner password>
OWNER_DISPLAY_NAME=
```

- `JWT_SECRET` must be at least 32 characters; auth endpoints return `503 AUTH_NOT_CONFIGURED` otherwise.
- Generate a secret locally (for example with Node `crypto.randomBytes(48).toString('hex')`); keep it only in the untracked env file.
- Tests use `MONGODB_URI_TEST`, whose database name must end with `_test`.

#### Client (`client/.env`, see `client/.env.example`)

```dotenv
VITE_API_URL=http://127.0.0.1:5000/api
```

Only the API base URL belongs in `VITE_*` variables; Vite inlines them into the browser bundle. On HTTPS deployments the client uses same-origin `/api` so the `SameSite=Lax` session cookie works; `vercel.json` provides the rewrite.

### 3. Create the owner account

```powershell
npm --prefix server run owner:create
```

This creates the single owner from `OWNER_USERNAME` / `OWNER_PASSWORD`. It is a no-op if that normalised owner already exists. `npm --prefix server run owner:create -- --force` resets the password for that same username only — take a backup first.

### 4. Start development servers

```powershell
npm --prefix server run dev        # API on http://127.0.0.1:5000
npm --prefix client run dev        # UI  on http://127.0.0.1:5173
```

Optional demo data (idempotent, never deletes):

```powershell
npm --prefix server run seed:sample
```

Open `http://127.0.0.1:5173` for the learner app, `/login` for optional learner sign-in/registration, and `/admin/login` for the owner.

The dev servers bind loopback only (`HOST=127.0.0.1`, Vite `host: '127.0.0.1'`). To spot-check the responsive UI on a phone over the same Wi-Fi, opt in explicitly: run the API with `HOST=0.0.0.0`, add `http://<LAN-IP>:5173` to `ALLOWED_ORIGINS`, set `VITE_API_URL=http://<LAN-IP>:5000/api` in the untracked `client/.env`, and start Vite with `npm --prefix client run dev -- --host 0.0.0.0` (restart both). Do not expose that setup to untrusted networks; production deployments use TLS and the exact public origin in `ALLOWED_ORIGINS` (see `docs/deployment.md`).

---

## Root Scripts

From the project root (`package.json`):

```powershell
npm run install:all
npm run dev:server
npm run dev:client
npm run start:server
npm run seed:sample
npm run test:server
npm run test:client
npm run build:client
npm run build
npm run start
npm run prod:check
npm run docker:up
npm run docker:down
npm run content:create-skill
npm run content:create-part
npm run content:create-module
npm run content:create-article
npm run content:validate
npm run content:report
npm run content:benchmark
npm run content:java-report
npm run lint
npm run test:browser
npm run audit:performance
```

Useful direct commands:

```powershell
npm --prefix server test
npm --prefix client test
npm --prefix client run test:browser
npm --prefix server run content:validate
npm --prefix client run build
npm run prod:check
```

---

## Project Structure (High Level)

```text
Learn_With_Suman/
├── client/                       # React + Vite frontend
│   ├── index.html                # Vite entry + pre-paint theme script
│   ├── src/
│   │   ├── api/                  # Axios modules (client, account, auth, lms, content, admin)
│   │   ├── components/           # Reusable UI (includes ResizableSplit.jsx, AccountMenu.jsx, PageColorPicker.jsx)
│   │   ├── config/               # Page identities, topics, module palette, statuses, difficulty
│   │   ├── context/              # Auth, Theme, Preferences, Study, Skills providers
│   │   ├── layouts/              # AppShell.jsx, AdminShell.jsx
│   │   ├── pages/                # Learner + admin pages (includes ProfilePage.jsx, SettingsPage.jsx)
│   │   ├── routes/               # AppRoutes.jsx route table
│   │   ├── styles/               # Five-layer token CSS + background palette/presets/defaults/effects + settings
│   │   └── utilities/            # API/storage/preference/background/tree/request/highlight helpers and hooks
│   ├── tests/                    # Node test-runner suites and compatibility checks
│   └── e2e/                      # Playwright workflow, responsive, accessibility and performance specs
├── shared/                       # Shared background, workspace palette and preference contracts
├── server/                       # Express + MongoDB backend
│   ├── src/                      # app/index, config, routes, controllers, services, models, middleware, content, utils
│   ├── tests/                    # node:test API, privacy and content suites
│   ├── scripts/                  # Owner, seed, content, audit/benchmark scripts
│   ├── content/                  # File-backed courses (Markdown + JSON), templates
│   └── backups/                  # Git-ignored backups/snapshots
├── docs/                         # Detailed product/architecture/API/content/deployment docs
├── .github/workflows/            # CI and publish workflows
├── README.md                     # This file
├── THEME_AND_LAYOUT_README.md    # Detailed theme, colour and layout reference
├── PROJECT_STRUCTURE.md          # Detailed repository map
├── PROJECT_LOGIC.md              # Runtime, login/session, study, content and admin logic
├── CSS_STRUCTURE.md              # Quick CSS architecture guide
├── PROGRESS.md                   # Durable phase/extension log and verified status
└── package.json                  # Root convenience scripts
```

For the full tree, every source/script/test file and feature-to-file mapping, see [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md).

---

## Frontend Overview

- **Framework:** React 18 + Vite.
- **Routing:** React Router; learner routes under `AppShell`, private `/profile` + `/settings` under `RequireAccount` + `AppShell`, public auth routes standalone, owner routes (including `/admin/profile` + `/admin/settings`) under `RequireOwner` + `AdminShell`.
- **Styling:** Tailwind with `darkMode: 'class'` plus layered CSS in `client/src/styles/`; tokens are RGB triplets consumed via `rgb(var(--token) / alpha)`; background renderer uses separate `--page-bg-*` variables.
- **State:** React Context (`Theme`, `Auth`, `Preferences`, `Study`, `Skills`).
- **Theme:** `lms-theme` storage (`light`/`dark`/`system`), pre-paint script, `.dark` on `<html>`, 25 page identities × light/dark roles + independent background renderer and account/device preferences.
- **Testing:** Node test runner (`client/tests`) and Playwright + axe (`client/e2e`).

Key areas: `routes/AppRoutes.jsx`, `layouts/AppShell.jsx`, `layouts/AdminShell.jsx`, `pages/`, `components/`, `utilities/`, `styles/index.css`, `config/pages.js`.

---

## Backend Overview

- **Framework:** Express (ESM, Node ≥ 22.12 per `server/package.json`).
- **Database:** MongoDB + Mongoose.
- **Auth:** HttpOnly JWT session cookie (`lms_session`, HS256, carries `sv` sessionVersion) plus guest cookie (`lms_guest`) for anonymous checkbox progress; bcrypt cost-12 passwords; login/sign-up rate limits; trusted-origin checks; `X-LWS-Account` binding.
- **Accounts:** private profile fields on `owners`/`users`, `accountpreferences` (validated document + revision CAS), `accountavatars` (validated binary ≤ 2 MB), `/api/account/*` shared by owner and learner; shared validation in `shared/preferences.js` and background/page identifiers in `shared/backgrounds.js`.
- **Content:** MongoDB models plus file-backed course registry; validated by `content:validate`.
- **Testing:** `node:test` + supertest against `lms_test`.

Key areas: `server/src/app.js`, `index.js`, `routes/`, `controllers/`, `services/`, `models/`, `middleware/`, `src/content/` and `content/courses/`.

---

## Authentication and Login Flow (Summary)

| Flow | Route | Notes |
| --- | --- | --- |
| Learner sign-in / registration | `/login` → `POST /api/auth/login` or `/api/auth/register` | Optional; creates a `User` and sets the session cookie. Browsing works signed out. |
| Owner sign-in | `/admin/login` → `POST /api/auth/login` | Owner is checked first; a correct owner credential sets `kind: 'owner'`. |
| Session probe | `GET /api/auth/me` | Client source of truth (cookie is HttpOnly); 401 simply means signed out. |
| Logout | `POST /api/auth/logout` | Clears cookie and local account state. |
| Guest checkbox session | `POST /api/study/guest/session` | Signed HttpOnly guest cookie for anonymous progress; no account/personal data. |
| Admin guard | `RequireOwner` (client) + `requireOwner` (server) | Every `/admin` route and owner API requires a verified owner session. |
| Private account guard | `RequireAccount` (client) + `requireAccount` (server) | `/profile` and `/settings` require a signed-in owner or learner; guest tokens are rejected. |
| Account security | `/api/account/password`, `/api/account/sessions/revoke` | Current password required; increments account `sessionVersion`, invalidates other sessions, refreshes the current cookie. |

Key rules: owner checked before learners; generic 401 message with dummy bcrypt verification for unknown usernames; 10 failed logins per IP per 15 minutes; 10 sign-up attempts per IP per hour; guest tokens never satisfy `requireAccount`/`requireOwner`; favourites/notes/revision/note boards require an account, while checkbox progress works for owner, learner and guest. Account sessions are bound to the current tab identity via `X-LWS-Account`; stale cross-tab requests receive `409 ACCOUNT_CHANGED`. Full details are in [`PROJECT_LOGIC.md`](./PROJECT_LOGIC.md) §5–6 and [`docs/authentication-and-security.md`](./docs/authentication-and-security.md).

---

## API Summary (High Level)

REST endpoints under `/api`:

- **Health:** `GET /api/health`.
- **Auth:** `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me`, `POST /api/auth/logout`.
- **Account (private, owner or learner):** `GET/PATCH /api/account/profile`, `GET/PATCH /api/account/preferences`, `GET/PUT/DELETE /api/account/avatar`, `PATCH /api/account/password`, `POST /api/account/sessions/revoke`, `GET /api/account/stats`, `GET /api/account/export`.
- **Library reads:** skills, modules, questions, search, prompts (`GET` public for published content; owner-only mutations).
- **Content:** `GET /api/content`, `/api/content/:id`; owner-only `/api/content/owner*`, `/api/content/report`.
- **Study:** `/api/study/guest/session`; checkbox progress (`/progress`, `/progress/bulk`, `/content/:contentId/progress`) via `requireLearner`; favourites/revision/notes/note boards/content favourites/notes/revision via `requireAccount`.
- **Admin (owner-only):** `/api/admin/stats`, `/system`, `/guests`, `/users`, `/users/:userId/study`; CRUD for skills/modules/questions; import preview/commit; backup export/validate/restore; content manager (`/api/content/owner*`, `/api/content/report`).
- **Content exports:** `GET /api/exports/:scope/:id?format=pdf|docx|pptx` — public read-only downloads of published learner content; never include notes or study state.

Response shape: `{ data }` on success, `{ error: { code, message } }` on failure. Full contracts are in [`docs/api.md`](./docs/api.md).

---

## Documentation Map

### Root docs

- [`README.md`](./README.md) — quick start, overview and entry points (this file).
- [`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md) — detailed dark/light CSS structure, all colours, page-wise colour changes and layout alignment.
- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — detailed repository structure map.
- [`PROJECT_LOGIC.md`](./PROJECT_LOGIC.md) — runtime, auth/login/session, study, content, admin and layout logic.
- [`CSS_STRUCTURE.md`](./CSS_STRUCTURE.md) — quick CSS architecture / where-to-change guide.
- [`PROGRESS.md`](./PROGRESS.md) — verified status and next steps.
- [`LMS_Agent_Guide.md`](./LMS_Agent_Guide.md) — agent resume guide.

### `docs/` (detailed)

- [`docs/readme.md`](./docs/readme.md) — documentation index and reading order.
- [`docs/project-requirements-document.md`](./docs/project-requirements-document.md) — product requirements.
- [`docs/feature-development.md`](./docs/feature-development.md) — phased development/status.
- [`docs/architecture.md`](./docs/architecture.md) — system architecture.
- [`docs/database.md`](./docs/database.md) — schema/model notes.
- [`docs/api.md`](./docs/api.md) — API contracts.
- [`docs/design.md`](./docs/design.md) — design system/theme notes.
- [`docs/account-settings-and-backgrounds.md`](./docs/account-settings-and-backgrounds.md) — account settings, preferences and page backgrounds feature reference.
- [`docs/authentication-and-security.md`](./docs/authentication-and-security.md) — auth, cookies, sanitisation and binding.
- [`docs/testing-and-qa-debugging.md`](./docs/testing-and-qa-debugging.md) — testing/QA guidance.
- [`docs/deployment.md`](./docs/deployment.md) — container/hosted deployment.
- `docs/content-*.md` — hybrid content architecture, schema, authoring rules and testing.

---

## Testing & Verification

```powershell
npm --prefix server test
npm --prefix client test
npm --prefix client run test:browser
npm --prefix server run content:validate
npm --prefix client run build
npm run prod:check
```

- Server tests run against `lms_test`; the helper refuses databases whose name does not end with `_test`.
- Client tests cover the approved light theme snapshot, dark palettes/contrast, background palette, preference validation, page mappings, storage contracts, highlighting and helpers.
- Playwright covers account-settings/profile/avatar/System mode/background flows, rendered background contrast, responsive/a11y/layout overlap, resizable split, sidebar, study checkboxes, topic notes and workflows in Chromium.
- Content validation must pass whenever file-backed content changes.
- Never reset/reseed the real `lms` database or production Atlas; take backups before any destructive operation.

### Whole-project review (2026-12-28)

- Reviewed client routes, API router connections, owner/learner access, shared preferences, deployment configuration and existing performance safeguards.
- Passed **277 server tests across 58 suites**, **67 client tests**, lint, content validation (**1,384 entries; zero errors**) and the production build. The initial JavaScript bundle is **104.22 kB gzip**; admin/editor screens remain separate lazy-loaded chunks.
- The complete Chromium batch passed **77 of 78 checks**, including all **420 route visits** (30 learner/admin route variants at 320, 390, 768, 1024, 1366, 1920 and 3840 pixels, in light and dark modes), accessibility scans, sidebar, settings, notes, publishing, import, backup and export workflows.
- The remaining check assumed a shared owner's file article was initially incomplete. Updated it to verify a change from either saved state, persistence after reload, and restoration of the original state. The entire affected progress suite then passed **7/7**. This was a test-state assumption; no application source change was required in this review.
- Verification used local production assets and disposable test databases. This does not certify every physical device, Firefox/WebKit, hosting cold-start latency or the subsequent hosted deployment.

### Latest deployment verification (2026-12-28)

- Added the admin desktop sidebar toggle beside the brand, using the shared responsive grid and saved sidebar preference. The collapsed icon rail keeps account, theme and appearance controls accessible; mobile retains its navigation drawer.
- Reviewed the new publish/unpublish and safe-deletion flows and verified publishing, preview access, import/export, backup and study behavior through the API/browser suites.
- Verification: **277 server tests**, **67 client tests**, content validation (**1,384 entries, zero errors**) lint and the production build passed (startup JavaScript approximately **104 kB gzip**). Browser checks passed for **13 reader/sidebar/workflow cases**, **four all-route phone/desktop theme sweeps**, and the dedicated admin-sidebar case (including reload and mobile navigation).
- Preserved lazy-loaded admin/editor/appearance chunks and on-demand course notes. Background API-health polling now pauses while the tab is hidden. Existing native-table and responsive syllabus fixes passed their browser regression checks.
- Vercel continues to proxy `/api` to the configured Render backend; SPA routes fall back to `index.html`. A GitHub push can trigger the hosting services' configured automatic deployments; local checks do not establish that a hosted deployment is live or healthy. Physical devices and Firefox/WebKit were not tested in this verification.

### Current implementation status (updated 2027-01-01)

- Server tests: **282/282 across 58 suites**.
- Client tests: **67/67**. The four earlier theme conflicts are resolved against the approved neutral baseline, while primitive/semantic color and contrast checks remain enforced.
- Content validation: **1,519 entries, 0 errors** (137 containers + 1,382 Markdown files: 1,270 published learning articles = 1,204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons).
- Courses: Java 6 parts / 61 modules / 1,204 published learning articles + 112 references; standalone HTML 5 parts / 20 modules / 26 published lessons; standalone CSS 8 parts / 34 modules / 40 published lessons, all 8 phases public and tracker 40/40 = 100%.
- Production build: **passed, 1,870 modules** (CSS 133.84 kB / gzip 23.74 kB; main JS 324.51 kB / gzip 104.21 kB; lazy editor 437.06 kB / gzip 138.41 kB). Repository lint and whitespace checks passed.
- Chromium Playwright/axe suite: **83 tests**, last clean run **83/83 passed** in 22.0 min before the HTML/CSS content additions; not re-run for those content-only changes. Earlier 2026-12-27 audit details below remain historical. Initial full Chromium audit at that time: **69/69 passed**. It visited **30 learner/admin route variants at seven widths (320, 390, 768, 1024, 1366, 1920, 3840 px), in both themes**: 420 route visits with zero horizontal overflow measurements. Interaction tests additionally cover short landscape layouts and module notes up to 5120 px.
- Optimized regression run: **66 passing checks** covering accounts, all settings categories, responsive routes, accessibility, menus, tablet sizing, progress, notes, editor, import/backup/export and color controls. One new performance test had a locator that changed its target after expansion; that locator was corrected, and the final targeted performance/loading suite passed **2/2**. No product assertions were removed or disabled.
- Final Home/course loading checks at 390 and 1366 px: layout-shift values **0.001-0.064**, all below the **0.1** audit budget.
- Large course overview: **73 to 6 startup API requests** and **22,908 to 4,078 initial DOM nodes** in the phone comparison (approximately **92% fewer requests** and **82% fewer nodes**). Module notes load on opening; Show all topics retains access to every lesson.
- Final initial JavaScript: **322.8 kB raw / 103.6 kB gzip**. Admin layout and color controls load on demand. Syllabus dragging persists once at drag end and adapts to tablet reading space.
- Cleanup removed unused components, obsolete CSS placeholders and backup/report files from active source. Recoverable copies are in ignored `.cache/audit-cleanup/`; Docker context excludes local audit artifacts and caches. Learning content and real account records were preserved.
- Verification used local Chromium and disposable test databases. **Firefox/WebKit, physical devices, screen-reader sessions, Docker runtime and the deployed production host were not tested.** These local checks do not guarantee identical performance on every device or network.

See [the website audit](docs/website-audit.md) for coverage, measurements and reproduction commands. Local evidence is saved under ignored `artifacts/website-audit/`.

On Windows PowerShell, use `npm.cmd` in place of `npm` if script policy blocks `npm.ps1`; no policy change is needed.

To repeat the performance measurement, start the disposable server in a separate terminal with `node server/scripts/browser-test-server.js`, then run `npm run audit:performance`. The server resets only `lms_browser_test`; never substitute the real learning database.

---

### Logs and diagnostics

All log files are kept under `artifacts/logs/`, which is excluded from Git and Docker build context:

- `runtime/`: PM2 API output (`api.out.log`) and errors (`api.err.log`). The process config creates this directory automatically and uses absolute paths.
- `archive/root/`: previous test/browser logs moved out of the repository root.
- `archive/website-audit/`: historical audit logs, kept for troubleshooting. JSON audit results remain in `artifacts/website-audit/`.

Archived logs are optional diagnostics and can be deleted when no longer needed. Application logging code remains enabled so real API errors can still be diagnosed. The updated PM2 paths apply when the process is next started or restarted; this cleanup does not restart the application.

## Development Notes / Conventions

- Prefer small, focused changes; preserve existing behaviour, data and uncommitted work unless intentionally changing it.
- Never commit secrets or real `.env` files; example files use placeholders only.
- No placeholder UI, fake counts or dead buttons.
- Keep the theme contract intact: page identities own `--pg*` roles, semantic/code colors remain independent, background renderers own backdrop variables, `lms-theme` (including System mode) and the pre-paint script stay compatible, and approved snapshots/contrast checks protect the baseline. Named backdrop colors live in CSS; shared workspace presets and validated user custom colors are explicit appearance inputs. Avoid hardcoded component colors and new `!important` declarations.
- Shared client/server contracts (background IDs/defaults, preference document validation) live in `shared/`; do not duplicate validation in only one side.
- Reuse shared components/utilities when behaviour appears on multiple pages (for example `ResizableSplit`, `useApiResource`, storage helpers).
- Add/extend automated tests for route, theme, storage or layout-contract changes; run client tests, content validation and build as relevant.
- Follow the working agreement in [`docs/agents.md`](./docs/agents.md).

---

## Troubleshooting

### Frontend can't reach API

- Confirm the server is running on `127.0.0.1:5000` and `MONGODB_URI` points to a reachable MongoDB.
- Confirm `VITE_API_URL` points to the correct API base; for HTTPS/hosted pages use same-origin `/api`.
- If auth/session calls fail with cookies missing, check `ALLOWED_ORIGINS`, the page origin and `withCredentials`.

### Port already in use

- Stop the conflicting process or change the port in env/config.

### Auth returns `503 AUTH_NOT_CONFIGURED`

- `JWT_SECRET` is missing or shorter than 32 characters in `server/.env`; set a valid secret and restart the server.

### Tests failing after UI/CSS changes

- Run `npm --prefix client test` and inspect the failing test; theme/CSS regressions are usually caught by `lightThemeFreeze.test.js` and `pageThemes.test.js`.
- Re-run only against test databases; never point tests at `lms` or production.

### Content issues

- Run `npm --prefix server run content:validate`.
- Review [`docs/content-schema.md`](./docs/content-schema.md) and [`docs/content-authoring-rules.md`](./docs/content-authoring-rules.md).

---

## License

Personal project.


### Verify the deployed frontend version

Open `/build-info.json` on the production frontend. It reports the Git commit and build timestamp. The HTML also includes an `lws-build` meta tag. Compare this commit with the Vercel production deployment and GitHub main before diagnosing missing features. HTML/admin document responses and the build-info file have explicit no-store headers; hashed JavaScript/CSS assets retain normal caching. These safeguards require Vercel to build and promote the new commit; they cannot update an unrelated or disconnected Vercel project.

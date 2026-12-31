# Project Structure

This document is the detailed map of the **Learn With Suman** MERN monorepo: what every top-level folder owns, where each feature lives, how the client and server layers are organised, and where tests, content and documentation sit.

For runtime behaviour and request/data flow, see [`PROJECT_LOGIC.md`](./PROJECT_LOGIC.md). For the CSS/theme/layout reference, see [`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md).

> Local run logs (`*.log`), `.bak` working copies, `.env` files, `node_modules/`, build output and generated `artifacts/`/test-result folders can exist in a working copy but are not application source. Never commit real credentials.

---

## 1. Repository root

```text
Learn_With_Suman/
├── client/                       # React 18 + Vite + Tailwind frontend
├── server/                       # Express + Mongoose API, MongoDB + file-backed content
├── shared/                       # ESM definitions imported by both client and server (preferences, backgrounds)
├── docs/                         # Product, architecture, API, content and design docs
├── .github/workflows/            # CI and publish workflows
├── .dockerignore                 # Docker build context exclusions
├── artifacts/                    # Local generated output/logs (not runtime source)
├── README.md                     # Quick start + project overview
├── THEME_AND_LAYOUT_README.md    # Detailed light/dark CSS, colours, page identities, layout alignment
├── PROJECT_STRUCTURE.md          # This file
├── PROJECT_LOGIC.md              # Runtime, auth/login, data-flow and feature logic
├── CSS_STRUCTURE.md              # Quick CSS architecture / where-to-change map
├── PROGRESS.md                   # Durable phase/extension log and verified status
├── LMS_Agent_Guide.md            # Agent master prompt / resume guide
├── package.json                  # Root convenience scripts
├── package-lock.json
├── docker-compose.yml            # Local container stack
├── docker-compose.prod.yml       # Production container stack
├── ecosystem.config.cjs          # PM2 process configuration
├── eslint.config.mjs             # ESLint configuration
├── .nvmrc / .gitignore
└── *.log / *.bak                 # Local run logs / working backups (not source)
```

### Root file responsibilities

| Path | Purpose |
| --- | --- |
| `package.json` | Convenience scripts: install, dev servers, tests, build, `prod:check`, Docker up/down, content commands, lint, browser tests. |
| `docker-compose.yml`, `docker-compose.prod.yml`, `ecosystem.config.cjs` | Container and PM2 deployment definitions (see `docs/deployment.md`). |
| `eslint.config.mjs` | Lint rules used by `npm run lint`. |
| `.github/workflows/ci.yml` | CI: content validation, server tests, client tests, client build. |
| `.github/workflows/publish.yml` | Publish workflow. |
| `README.md` | Setup, scripts, architecture summary, docs map, troubleshooting. |
| `THEME_AND_LAYOUT_README.md` | Full visual-system reference: theme switching, five CSS layers, all light/dark colours, page-wise tokens, alignment and responsive geometry. |
| `PROJECT_STRUCTURE.md` | Detailed repository map (this file). |
| `PROJECT_LOGIC.md` | Detailed runtime and logic guide, including login/session, study, content, admin and resizable layout. |
| `CSS_STRUCTURE.md` | Short CSS map; points to the detailed theme README. |
| `PROGRESS.md` | Verified status, completed work and next steps. |
| `LMS_Agent_Guide.md` | Entry/resume prompt for agents. |
| `shared/backgrounds.js` | Browser-palette identifiers only: dark/light/legacy preset lists, effects, positions, directions, page-key default triples (`BACKGROUND_PAGES`). No colours. |
| `shared/preferences.js` | Shared default/validation rules for the entire preference document (appearance, backgrounds, learning, admin workspace), used by API validation and client cache. |
| `docs/account-settings-and-backgrounds.md` | Feature reference for profile/settings routes, APIs, preferences storage/sync, avatar storage, four new page identities and background layers. |

---

## 2. Frontend — `client/`

```text
client/
├── index.html                    # HTML shell + pre-paint theme script (lms-theme → .dark)
├── package.json
├── vite.config.js                # Vite config (loopback host, port)
├── tailwind.config.js            # darkMode: 'class' + token-mapped utilities
├── postcss.config.js             # Tailwind + autoprefixer
├── playwright.config.js          # Playwright browser test config
├── vercel.json / nginx.conf      # Hosting / proxy / SPA rewrite config
├── Dockerfile / .dockerignore
├── .env.example                  # VITE_API_URL only (no secrets)
├── tests/                        # Fast Node test-runner suites (no browser)
├── e2e/                          # Playwright browser specs
├── test-results/                 # Generated browser artifacts/screenshots
└── src/
```

### 2.1 Client source tree

```text
client/src/
├── main.jsx                      # React root, BrowserRouter, global CSS import
├── App.jsx                       # Provider composition + <AppRoutes />
├── api/
│   ├── client.js                 # Axios base URL, withCredentials, ApiError, 401/409 event, account header
│   ├── account.js                # Profile, preferences, avatar, password, session revoke calls
│   ├── admin.js                  # Owner-only admin/system/user review/CRUD/import/backup calls
│   ├── auth.js                   # Owner/learner login, register, session probe, logout
│   ├── content.js                # Hybrid file + database content endpoints
│   └── lms.js                    # Public library reads, search/prompts, study/guest/revision/note-board calls
├── config/
│   ├── pages.js                  # PAGES identities + ROUTE_PAGES + pageForPath
│   ├── topics.js                 # Topic families (key, label, icon, order)
│   ├── modulePalette.js          # Module colour/icon palette
│   ├── statuses.js               # Content status labels/values
│   └── difficulty.js             # Difficulty labels/values
├── context/
│   ├── AuthContext.jsx           # Session probe, login/register/logout, owner/learner account
│   ├── ThemeContext.jsx          # selected mode (system), resolved theme, .dark class, persistence/event
│   ├── PreferencesContext.jsx    # Account/device prefs hydration, debounce/sync, conflicts, root attributes
│   ├── SkillsContext.jsx         # Shared skills/catalog resource
│   └── StudyContext.jsx          # Study progress, guest bootstrap, favorites, revision, notes
├── layouts/
│   ├── AppShell.jsx              # Learner shell: sidebar, mobile header/drawer/bottom nav, main, footer
│   └── AdminShell.jsx            # Owner shell: admin sidebar/groups, strip, guarded outlet
├── routes/
│   └── AppRoutes.jsx             # Route table: learner, /login, guarded /admin
├── pages/
│   ├── HomePage.jsx
│   ├── CoursesPage.jsx           # Course overview + article reader (uses ResizableSplit)
│   ├── ModulePage.jsx            # Module index + question reader (uses ResizableSplit)
│   ├── QuestionPage.jsx
│   ├── SkillPage.jsx
│   ├── SearchPage.jsx
│   ├── RevisionPage.jsx
│   ├── FavoritesPage.jsx
│   ├── PromptLibraryPage.jsx
│   ├── LoginPage.jsx             # Optional learner sign-in / sign-up
│   ├── ProfilePage.jsx           # Shared learner/admin profile + edit/avatar/study summary
│   ├── SettingsPage.jsx          # Shared sectioned settings (account, appearance, backgrounds, security, etc.)
│   ├── NotFoundPage.jsx
│   ├── README.md                 # Detailed learner-page reference
│   └── admin/
│       ├── AdminLoginPage.jsx    # Owner sign-in
│       ├── AdminDashboardPage.jsx
│       ├── AdminLearnersPage.jsx # Learner progress (shares admin-dashboard identity)
│       ├── ContentManagerPage.jsx
│       ├── SkillsAdminPage.jsx
│       ├── ModulesAdminPage.jsx
│       ├── QuestionsAdminPage.jsx
│       ├── QuestionEditorPage.jsx
│       ├── AdminImportPage.jsx
│       ├── AdminBackupPage.jsx
│       ├── ApiStatusPage.jsx
│       └── README.md             # Detailed admin-page reference
├── components/
│   ├── AnswerRenderer.jsx        # Sanitised lesson answer renderer
│   ├── LessonArticle.jsx / LessonView.jsx / ModuleTypeReader.jsx
│   ├── NoteEditor.jsx / SideNotes.jsx / TopicStickyNote.jsx
│   ├── RichTextEditor.jsx        # Lazy TipTap editor
│   ├── ResizableSplit.jsx        # Shared resizable syllabus/index split
│   ├── Modal.jsx                 # Accessible dialog / drawer
│   ├── PageHeader.jsx, Breadcrumbs.jsx, ProgressBar.jsx, TypeBadge.jsx
│   ├── Button.jsx, EmptyState.jsx, ErrorState.jsx, LoadingState.jsx, NotFoundBlock.jsx
│   ├── ThemeToggle.jsx, Sidebar.jsx, StudyControls.jsx, StudyDoneCheckbox.jsx
│   ├── AccountMenu.jsx           # Sidebar/mobile account menu with avatar, profile/settings links, theme, sign out
│   ├── PageColorPicker.jsx       # Quick per-page background picker linked to shared preferences
│   ├── ApiStatus.jsx, ExportMenu.jsx, PromptCard.jsx, ConfirmDialog.jsx
│   ├── admin/CodeCoursesPanel.jsx # Read-only file-course cards on admin dashboard
│   ├── RequireOwner.jsx          # Client guard for /admin routes (owner session)
│   ├── RequireAccount.jsx        # Client guard for private learner routes (/profile, /settings)
│   ├── admin/RowControls.jsx     # Admin row reorder/edit/delete controls (disabled delete with reason)
│   ├── course/
│   │   ├── ArticleReader.jsx     # File-backed article reader body
│   │   └── CourseSyllabus.jsx    # Course parts/modules/article links
│   ├── profile/ProfileAvatar.jsx # Private blob avatar with initials fallback and retry
│   ├── learning/ContentStatusBadge.jsx
│   └── ui/
│       └── DifficultyBadge.jsx, TopicBadge.jsx
├── utilities/
│   ├── apiBase.js / apiMessages.js / requestPool.js
│   ├── useApiResource.js         # Loading/error/retry data hook
│   ├── themeStorage.js           # lms-theme contract (light/dark/system)
│   ├── preferencesStorage.js     # Per-device/account caches, dirty drafts, legacy key reader
│   ├── usePageBackground.js      # data-bg*/position/direction/intensity renderer props
│   ├── useUnsavedChanges.js      # Profile unsaved-edit guard + data-profile-dirty flag
│   ├── sidebarStorage.js         # lms-sidebar-collapsed contract
│   ├── resizableLayout.js        # lws-split-width clamp/persistence/event
│   ├── contentTree.js            # File-course tree, group topic count, search visibility and helper functions
│   ├── validation.js             # Normalized duplicate key/finder matching server normalizeKey
│   ├── moduleTypes.js / noteBoard.js / sideNotes.js / topicNotes.js
│   ├── enhanceAnswer.js / format.js / highlightCode.js
└── styles/
    ├── index.css                 # Import-only entry (exact order documented below)
    ├── tokens.css                # Layer 4–5 semantic/topic/syntax/code/layout tokens
    ├── base.css                  # Tailwind directives + global base styles
    ├── themes/
    │   ├── palette.css           # Layer 1 primitives (L/D, neutrals, --dc-*, --dk-*)
    │   ├── background-palette.css # Layer 1 background RGB palette (--bg-*)
    │   ├── light.css             # Layer 2 light roles (frozen)
    │   └── dark.css              # Layer 2 dark roles
    ├── pages/
    │   ├── identities.css        # Layer 3 page identities (25 keys), dark bridge, page helpers
    │   ├── background-presets.css # Preset → --page-bg-* mappings + legacy aliases
    │   └── background-defaults.css # Page default backgrounds + light admin defaults
    ├── layouts/
    │   ├── shell.css             # App/admin shell, sidebar, mobile chrome, auth, page header
    │   └── background-effects.css # Background stack/effects/positions/directions/neutral/classic
    ├── components/
    │   ├── settings.css          # Profile/settings/account menu/previews + root preference attributes
    │   ├── surfaces.css          # Cards, section labels
    │   ├── forms.css             # Control boundaries, native accents, dark input treatment
    │   └── responsive.css        # Layout-only responsive rules (imported last)
    ├── learning/
    │   ├── reader.css            # Reader grids, sticky rails, TOC/syllabus, split panel
    │   ├── prose.css             # .prose-answer typography
    │   ├── code.css              # Dark code shell/copy button
    │   └── topics.css            # [data-topic] / [data-module] → --ctx* mapping
    └── admin/
        ├── admin.css             # Admin strip/list/editor surfaces
        └── editor.css            # TipTap editor styles
```

### 2.2 CSS import order (`client/src/styles/index.css`)

1. `themes/palette.css` — raw primitives and dark/charcoal families
2. `themes/background-palette.css` — independent background RGB palette
3. `themes/light.css` — global light roles (frozen)
4. `themes/dark.css` — global dark roles
5. `tokens.css` — semantic, module/topic, syntax, code, layout tokens
6. `base.css` — Tailwind directives/base layer
7. `pages/identities.css` — 25 page identities, dark bridge, helpers
8. `layouts/shell.css` — shell/sidebar/mobile/auth chrome
9. `pages/background-presets.css` — preset/legacy → `--page-bg-*` mappings
10. `layouts/background-effects.css` — background renderer/effects/positions/directions
11. `pages/background-defaults.css` — per-page default backgrounds
12. `components/settings.css` — account/profile/settings/preferences + admin list density
13. `components/surfaces.css`
14. `components/forms.css`
15. `learning/reader.css`
16. `learning/prose.css`
17. `learning/code.css`
18. `learning/topics.css`
19. `admin/editor.css`
20. `admin/admin.css`
21. `components/responsive.css` — layout-only overrides, imported last

Full token values, page-by-page colours and alignment details are in [`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md).

### 2.3 Frontend routes (`src/routes/AppRoutes.jsx`)

| Area | Routes | Shell / guard | Page file |
| --- | --- | --- | --- |
| Learner | `/` | `AppShell` | `HomePage.jsx` |
| Learner | `/courses`, `/courses/:courseId` | `AppShell` | `CoursesPage.jsx` |
| Learner | `/courses/:courseId/articles/:articleId` | `AppShell` | `CoursesPage.jsx` |
| Learner | `/skills/:skillId` | `AppShell` | `SkillPage.jsx` |
| Learner | `/modules/:moduleId` | `AppShell` | `ModulePage.jsx` |
| Learner | `/questions/:questionId` | `AppShell` | `QuestionPage.jsx` |
| Learner | `/search` | `AppShell` | `SearchPage.jsx` |
| Learner | `/prompts` | `AppShell` | `PromptLibraryPage.jsx` |
| Learner | `/favorites` | `AppShell` | `FavoritesPage.jsx` |
| Learner | `/revision` | `AppShell` | `RevisionPage.jsx` |
| Account (private) | `/profile` | `RequireAccount` → `AppShell` | `ProfilePage.jsx` |
| Account (private) | `/settings`, `/settings/:section` | `RequireAccount` → `AppShell` | `SettingsPage.jsx` |
| Learner | `*` inside shell | `AppShell` | `NotFoundPage.jsx` |
| Public account | `/login` | standalone `auth-page` | `LoginPage.jsx` |
| Owner | `/admin/login` | standalone `auth-page` | `admin/AdminLoginPage.jsx` |
| Owner | `/admin` | `RequireOwner` → `AdminShell` | `admin/AdminDashboardPage.jsx` |
| Owner | `/admin/learners` | `RequireOwner` → `AdminShell` | `admin/AdminLearnersPage.jsx` |
| Owner | `/admin/profile` | `RequireOwner` → `AdminShell` | `ProfilePage.jsx` (admin mode) |
| Owner | `/admin/settings`, `/admin/settings/:section` | `RequireOwner` → `AdminShell` | `SettingsPage.jsx` (admin mode) |
| Owner | `/admin/content` | `RequireOwner` → `AdminShell` | `admin/ContentManagerPage.jsx` |
| Owner | `/admin/skills`, `/admin/modules`, `/admin/questions` | `RequireOwner` → `AdminShell` | `SkillsAdminPage`, `ModulesAdminPage`, `QuestionsAdminPage` |
| Owner | `/admin/questions/new`, `/admin/questions/:questionId/edit` | `RequireOwner` → `AdminShell` | `admin/QuestionEditorPage.jsx` |
| Owner | `/admin/import`, `/admin/backup`, `/admin/api` | `RequireOwner` → `AdminShell` | `AdminImportPage`, `AdminBackupPage`, `ApiStatusPage` |
| Owner | `*` under `/admin` | inside `AdminShell` | `NotFoundBlock` |

All pages except `HomePage` are lazy-loaded with `React.lazy` + a `Suspense` loading status.

### 2.4 Client tests

| File | Covers |
| --- | --- |
| `client/tests/lightThemeFreeze.test.js` + `fixtures/lightTheme.snapshot.json` | Frozen light tokens/page blocks; CSS/JS hygiene; new page keys permitted separately. |
| `client/tests/pageThemes.test.js` | Dark palettes, 16-token dark blocks, contrast, luminance and blue-channel safeguards across 25 keys. |
| `client/tests/backgroundPalette.test.js` | All 21 supplied dark background RGB colours and background palette ownership. |
| `client/tests/preferences.test.js` | Shared background/preference validation/sanitisation, defaults, page-key agreement and storage helpers. |
| `client/tests/pages.test.js` | Route → page identity mapping (including profile/settings routes). |
| `client/tests/themeStorage.test.js` | `lms-theme` light/dark/system contract and toggling. |
| `client/tests/sidebarStorage.test.js` | `lms-sidebar-collapsed` preference. |
| `client/tests/highlightCode.test.js` | Syntax highlight classes, escaping and language coverage. |
| `client/tests/topicNotes.test.js` | Topic note helpers. |
| `client/tests/apiBase.test.js` | API base resolution. |
| `client/tests/requestPool.test.js` | Request pool concurrency helper. |
| `client/tests/contentTree.test.js` | File-course tree helpers, group-nested topic counts and search visibility/container semantics. |
| `client/tests/validation.test.js` | Normalized duplicate key/finder parity with the server rules. |

Playwright specs live in `client/e2e/`: `account-settings.spec.js` (profile/avatar, System mode, backgrounds, conflict/storage, owner guard, security actions, compact menu, account-switch/draft isolation), `background-contrast.spec.js` (rendered gradient contrast and token isolation for all presets), `layout-overlap.spec.js`, `resizable-syllabus.spec.js` (including syllabus search visibility), `responsive.spec.js`, `sidebar.spec.js`, `study-checkboxes.spec.js`, `topic-notes.spec.js`, `workflows.spec.js` (including admin delete guards, duplicate validation and editor return links), with helpers in `client/e2e/helpers/preferences.js`.

---

## 3. Backend — `server/`

```text
server/
├── package.json                  # ESM, Node >= 22.12.0, scripts (dev/start/test/content/owner)
├── Dockerfile / .dockerignore
├── .env.example                  # Placeholders only (copy to .env)
├── src/
├── tests/                        # 31 node:test + supertest suites
├── scripts/                      # Content, owner, seeding, benchmark and audit scripts
├── content/                      # File-backed course content + templates
└── backups/                      # Git-ignored backup/snapshot output
```

### 3.1 Server source tree

```text
server/src/
├── index.js                      # DB connect + HTTP listen + graceful shutdown
├── app.js                        # Express app: middleware chain + /api router + 404/error handlers
├── config/
│   ├── env.js                    # Env parsing/validation (Mongo URIs, JWT, cookies, origins, owner, port)
│   └── db.js                     # Mongoose connection open/close helpers
├── routes/
│   ├── index.js                  # /api root endpoint list + mounts all routers
│   ├── health.js                 # GET /api/health
│   ├── auth.js                   # /api/auth/* (owner-first login, learner register, me, logout)
│   ├── account.js                # /api/account/* (private profile, preferences, avatar, password, session revoke)
│   ├── admin.js                  # /api/admin/* (stats, system status, guest reset, learners)
│   ├── skills.js / modules.js / questions.js
│   ├── search.js / prompts.js
│   ├── study.js                  # /api/study/* (progress, favorites, revision, notes, content study)
│   ├── content.js                # /api/content/* (hybrid published reads + owner content/report)
│   ├── exports.js / backup.js / import.js
├── controllers/
│   ├── authController.js         # Owner-first login, learner register/login, me, logout
│   ├── accountController.js      # Profile fields/study summary, preferences optimistic revision, avatar, password/session revoke
│   ├── guestController.js        # Guest session cookie + guest checkbox study
│   ├── studyController.js, contentStudyController.js, noteBoardController.js
│   ├── skillController.js, moduleController.js, questionController.js
│   ├── searchController.js, promptController.js
│   ├── adminController.js, adminUsersController.js
│   ├── exportController.js, backupController.js, importController.js
├── services/
│   ├── authService.js            # JWT sign/verify (owner/user/guest), cookie options, TTLs, sessionVersion check
│   ├── avatarService.js          # Avatar MIME/signature/size checks and binary serialization
│   ├── passwordService.js        # bcrypt hash/verify + password length constants
│   ├── guestService.js           # Guest id generation/validation
│   ├── unifiedContentService.js  # Merged database + file-backed reads/owner views
│   ├── contentStudyService.js    # File-article study state + context helpers
│   ├── studyScope.js             # Resolves owner/learner/guest study scope and writes
│   ├── noteBoardService.js       # Shared sticky/side note-board validation and limits
│   ├── searchService.js, promptService.js
│   ├── importService.js, backupService.js
│   ├── answerSanitizer.js        # Server-side HTML sanitisation
│   └── export/                   # contentLoader + htmlBlocks + pdf/docx/pptx renderers
├── middleware/
│   ├── requireOwner.js           # Owner-only guard (admin, backup, import, owner content/study/report)
│   ├── requireAccount.js         # Signed-in account guard (owner or learner)
│   ├── requireLearner.js         # Resolves owner, learner or guest for checkbox study
│   ├── requireTrustedOrigin.js   # Origin/referer check for unsafe methods
│   ├── loginRateLimit.js         # Login failure limiter + sign-up limiter
│   ├── asyncHandler.js, errorHandler.js, notFound.js, requestId.js
├── models/                       # Mongoose models
│   ├── Owner.js, User.js         # Single owner + registered learners (password hashes, profile fields, sessionVersion, avatar metadata)
│   ├── accountFields.js          # Shared profile/sessionVersion/avatarPresent/avatarVersion schema fragment
│   ├── AccountPreference.js      # Unique (accountKind, accountId) preferences + optimistic revision
│   ├── AccountAvatar.js          # Unique (accountKind, accountId) binary avatar (contentType + bytes, bytes select:false)
│   ├── Skill.js, Module.js, Question.js
│   ├── StudyState.js             # Per-account question study state
│   ├── GuestStudyState.js        # Per-guest checkbox progress
│   ├── ContentStudyState.js      # Per-account file-article study state
│   ├── GuestContentStudyState.js # Per-guest file-article checkbox progress
│   └── NoteBoard.js              # Per-account note boards (owner/learner)
├── content/
│   ├── contentRegistry.js        # Loads/caches file-backed courses, parts, modules, articles
│   ├── contentSchema.js          # Content validation schema/helpers
│   ├── contentTracker.js         # Coverage/tracker helpers
├── config/ (above)
└── utils/
    ├── httpError.js, async helpers, normalize.js, serialize.js, counts.js, logger.js
    └── contentHelpers.js
```

### 3.2 File-backed content — `server/content/`

```text
server/content/
├── categories.json               # Category metadata
├── templates/
│   ├── skill.template.json
│   ├── part.template.json
│   ├── module.template.json
│   └── article.template.md
├── shared-assets/                # Shared media/assets (gitkeep in fresh repo)
└── courses/
    ├── .gitkeep
    └── java/
        ├── skill.json            # Java course root skill (file-backed id)
        ├── 01-core-java/
        ├── 02-data-structures-and-algorithms/
        ├── 03-java-technical-interview-preparation/
        ├── 04-java-development/
        ├── 05-placement-computer-science-fundamentals/
        └── 06-company-wise-coding-preparation/
```

Each course folder contains `part.json`, module folders with `module.json`, and Markdown article files (for example `001-introduction-to-java.md`, `002-jdk-jre-and-jvm.md`). The registry maps these into permanent `file:<id>` ids; the database side owns editable skills/modules/questions and all study state.

### 3.3 Server scripts (`server/scripts/`)

| Script | npm script | Purpose |
| --- | --- | --- |
| `create-owner.js` | `owner:create` | Create/refresh the single owner from `OWNER_*` env values; cost-12 bcrypt; `-- --force` resets the same normalised username only. |
| `seed-sample.js` | `seed:sample` | Idempotent demo data; never deletes. |
| `content.js` | `content:create-skill`, `content:create-part`, `content:create-module`, `content:create-article`, `content:validate`, `content:report` | Scaffold, validate and report file-backed content. |
| `benchmark-content.js` | `content:benchmark` | Content read benchmarks. |
| `report-java-content.js` | `content:java-report` | Java content coverage report. |
| `assign-module-colors.js`, `audit-java-roadmap.js`, `import-java-material.py`, `measure-browser-performance.js`, `browser-test-server.js` | direct use | Maintenance/audit/performance/helper tooling. |

### 3.4 Server tests (`server/tests/`)

35 test files (58 node:test suites / 282 tests) run with `node --test --test-concurrency=1 "tests/**/*.test.js"` against `lms_test` (the test helper refuses databases whose name does not end with `_test`):

`accountSettings`, `adminSystem`, `adminUsers`, `answerSanitizer`, `api.phase1`, `auth.phase2`, `backup.phase7`, `content.phase16`, `contentMetadata`, `contentStudy.phase17`, `crud.phase3`, `cssCourse`, `export.phase5`, `favorites.phase9`, `guestStudy.phase18`, `htmlCourse`, `import.phase12`, `javaAuthoredCompletion`, `javaMaterialImport`, `javaSkeleton`, `moduleColors`, `moduleTypes.phase6`, `noteBoards`, `notes.phase10`, `progress.phase8`, `prompts.phase13`, `release.phase14`, `revision.phase11`, `search.phase4`, `trackerTopics`, `unifiedContentRead`, `userAccounts`, `userStudy`.

---

## 4. Documentation — `docs/`

| Group | Files |
| --- | --- |
| Product / process | `project-requirements-document.md`, `feature-development.md`, `project-implementation.md`, `readme.md`, `agents.md`, `agent-workflow.md`, `feature-agent.md` |
| Architecture / setup | `architecture.md`, `setup.md`, `integration.md`, `mcp-connection.md`, `deployment.md` |
| Backend contracts | `api.md`, `database.md`, `authentication-and-security.md`, `testing-and-qa-debugging.md`, `responsive-performance-audit.md` |
| Design / account | `design.md`, `account-settings-and-backgrounds.md` |
| Content | `content-architecture.md`, `content-schema.md`, `content-authoring.md`, `content-authoring-rules.md`, `content-testing.md`, `adding-learning-answers.md` |
| Java course material | `java-content-tracker.md`, `java-course-structure.md`, `java-dsa-placement-roadmap.md`, `java-material-import.md`, `java-skeleton-verification.md`, `syllabus-implementation.md` |

The root docs (`README.md`, `THEME_AND_LAYOUT_README.md`, `PROJECT_STRUCTURE.md`, `PROJECT_LOGIC.md`, `CSS_STRUCTURE.md`, `PROGRESS.md`) are the entry points; `docs/readme.md` is the detailed reading-order index.

---

## 5. Where features live

| Feature | Client | Server |
| --- | --- | --- |
| Theme switching (light/dark/system) | `index.html` pre-paint, `ThemeContext.jsx`, `themeStorage.js`, `ThemeToggle.jsx`, `PreferencesContext.jsx`, `styles/themes/*` | — |
| Page identities / colour | `config/pages.js`, `styles/pages/identities.css`, `layouts/*Shell.jsx` | — |
| Background presets / renderer | `shared/backgrounds.js`, `utilities/usePageBackground.js`, `PageColorPicker.jsx`, `styles/themes/background-palette.css`, `pages/background-presets.css`, `pages/background-defaults.css`, `layouts/background-effects.css` | — |
| Profile / settings / preferences | `ProfilePage.jsx`, `SettingsPage.jsx`, `RequireAccount.jsx`, `ProfileAvatar.jsx`, `AccountMenu.jsx`, `api/account.js`, `PreferencesContext.jsx`, `preferencesStorage.js`, `components/settings.css` | `routes/account.js`, `accountController.js`, `AccountPreference.js`/`AccountAvatar.js`, `shared/preferences.js`, `requireAccount.js` |
| App/admin shell + mobile nav | `layouts/AppShell.jsx`, `AdminShell.jsx`, `Sidebar.jsx`, `styles/layouts/shell.css`, `components/responsive.css` | — |
| Resizable syllabus/index split | `components/ResizableSplit.jsx`, `utilities/resizableLayout.js`, `styles/learning/reader.css`, `CoursesPage.jsx`, `ModulePage.jsx` | — |
| Reader grids/sticky rails/TOC | `styles/learning/reader.css`, `LessonArticle.jsx`, `LessonView.jsx`, `ModuleTypeReader.jsx` | `content` routes/services |
| Lesson prose + code highlighting | `AnswerRenderer.jsx`, `utilities/highlightCode.js`, `learning/prose.css`, `learning/code.css`, `tokens.css` | `answerSanitizer.js` |
| Auth / login / guest | `api/auth.js`, `AuthContext.jsx`, `RequireOwner.jsx`, `LoginPage.jsx`, `AdminLoginPage.jsx` | `routes/auth.js`, `authController.js`, `guestController.js`, `authService.js`, `passwordService.js`, `loginRateLimit.js`, `require*` middleware |
| Study progress / revision / favorites / notes | `StudyContext.jsx`, `api/*`, `StudyControls.jsx`, `StudyDoneCheckbox.jsx`, `RevisionPage.jsx`, `FavoritesPage.jsx`, `NoteEditor.jsx` | `routes/study.js`, `studyController.js`, `contentStudyController.js`, `noteBoardController.js`, study models |
| Hybrid content registry | `api/content.js`, `utilities/contentTree.js`, `ContentManagerPage.jsx` | `content/contentRegistry.js`, `unifiedContentService.js`, `routes/content.js` |
| CRUD admin | `pages/admin/*AdminPage.jsx`, `QuestionEditorPage.jsx`, `RichTextEditor.jsx` | `routes/skills|modules|questions.js`, controllers, Mongoose models |
| Search / prompts | `SearchPage.jsx`, `PromptLibraryPage.jsx`, `api/lms.js` | `searchService.js`, `promptService.js`, `routes/search.js`, `routes/prompts.js` |
| Import / export / backup | `AdminImportPage.jsx`, `AdminBackupPage.jsx`, `ExportMenu.jsx` | `importService.js`, `backupService.js`, `exportController.js`, `routes/import.js`, `routes/exports.js`, `routes/backup.js` |
| API status | `ApiStatusPage.jsx`, `ApiStatus.jsx` | `adminController.js`, `routes/admin.js` |

---

## 6. Build, test and verification map

| Check | Command | What it covers |
| --- | --- | --- |
| Server tests | `npm --prefix server test` | 282 tests / 58 suites on `lms_test` (API, auth, account/preferences, content, study, admin, backup). |
| Client tests | `npm --prefix client test` | 67 tests: theme freeze, dark palettes, background palette, preferences, pages, highlighting, storage, helpers. |
| Content validation | `npm --prefix server run content:validate` | 1519 entities, 0 errors (1270 published learning articles, 112 Java references, 0 pending CSS lessons). |
| Client build | `npm --prefix client run build` | Vite production build (1870 modules in latest recorded run). |
| Browser tests | `npm --prefix client run test:browser` | 83 Playwright Chromium tests in `client/e2e` (83/83 passed in the last clean run before HTML/CSS content additions; 22.0 min). |
| Full gate | `npm run prod:check` | Content validate + server tests + client tests + client build. |
| Lint | `npm run lint` | ESLint for `client/src` and `server/src`. |

Unverified in automation: Firefox/WebKit, physical touch/pen devices and screen-reader walkthroughs.

---

## 7. Reading order for contributors

1. [`README.md`](./README.md) — how to run and what exists.
2. [`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md) — visual system, colours, page identities, layout alignment.
3. [`PROJECT_LOGIC.md`](./PROJECT_LOGIC.md) — runtime flow, login/session logic, data flow and feature logic.
4. [`docs/architecture.md`](./docs/architecture.md), [`docs/database.md`](./docs/database.md), [`docs/api.md`](./docs/api.md) — contracts.
5. [`client/README.md`](./client/README.md), [`client/src/pages/README.md`](./client/src/pages/README.md), [`client/src/pages/admin/README.md`](./client/src/pages/admin/README.md) — detailed frontend references.
6. [`docs/content-architecture.md`](./docs/content-architecture.md), [`docs/content-schema.md`](./docs/content-schema.md), [`docs/content-testing.md`](./docs/content-testing.md) — hybrid content.
7. [`PROGRESS.md`](./PROGRESS.md) and [`docs/agents.md`](./docs/agents.md) — current state and working rules.

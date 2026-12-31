# Learn With Suman — Frontend

React 18 + Vite 5 + Tailwind CSS 3 single-page application for the personal LMS.
This document describes the **frontend structure**, the **CSS architecture** and the
**colour system** used by the client.

---

## 1. Stack at a glance

| Concern | Choice |
| --- | --- |
| UI runtime | React 18 (`react`, `react-dom`) |
| Build tool | Vite 5 (`@vitejs/plugin-react`) |
| Routing | React Router 6 (`react-router-dom`) |
| Styling | Tailwind CSS 3 + a layered global stylesheet tree (`src/styles/`) |
| HTTP | Axios (`src/api/client.js`) |
| Icons | `lucide-react` |
| Rich text | TipTap 2 (admin editor only, lazy-loaded) |
| Code highlighting | `highlight.js` (lazy-loaded languages + sanitised span output) |
| Markdown → HTML | `marked` (imports / paste preview) |
| Sanitising | Server-side; `dompurify` is available on the client for rendered content |
| Fonts | System/self-hosted stacks declared in Tailwind (no font download at runtime) |

There are **no CSS modules, styled-components or per-component stylesheets**. Every
component is styled with Tailwind utility classes; shared visual patterns live in
`src/styles/**/*.css` as small semantic classes.

---

## 2. Running and building

```powershell
npm --prefix client install
npm --prefix client run dev      # http://127.0.0.1:5173 (strict port)
npm --prefix client test         # 56 route/theme/background/preference/sidebar/highlight tests
npm --prefix client run test:browser  # Playwright Chromium suite (lms_browser_test, port 4175)
npm --prefix client run build    # production build into client/dist
npm --prefix client run preview  # http://127.0.0.1:4173
npm run lint                     # run from the repository root
```

`vite.config.js` binds to loopback only and uses `strictPort: true`, so a occupied port
fails loudly instead of silently moving.

The client test command is plain Node's test runner over `client/tests/*.test.js`. There are **16 test
files / 67 tests**: `apiBase.test.js`, `backgroundPalette.test.js`, `contentTree.test.js`,
`customBackground.test.js`, `highlightCode.test.js`, `lightThemeFreeze.test.js`, `pages.test.js`,
`pageThemes.test.js`, `preferences.test.js`, `requestPool.test.js`, `resizableLayout.test.js`,
`sidebarStorage.test.js`, `themeStorage.test.js`, `topicNotes.test.js`, `validation.test.js` and
`workspaceColors.test.js`. `lightThemeFreeze.test.js` compares against
`tests/fixtures/lightTheme.snapshot.json`; updating any light-mode token or page block is intentionally a
failing change unless the light freeze is explicitly revisited. The latest verified production build
transformed **1870 modules** (CSS 133.84 kB / gzip 23.74 kB). `account-settings.spec.js` (9) and
`background-contrast.spec.js` (1) extend the Chromium Playwright + axe suite to **83 tests**; the latest
clean full run passed **83/83** in 22.0 min before the HTML/CSS content additions (details in
[`PROGRESS.md`](../PROGRESS.md)). Firefox/WebKit, physical devices and screen readers remain unverified.

The API base URL comes from `VITE_API_URL` (for example `http://127.0.0.1:5000/api`).
Loopback pages default to `http://127.0.0.1:5000/api`; HTTPS pages use the same-origin
`/api` proxy (see `vercel.json`) because the session cookie is `SameSite=Lax` and cannot
cross sites.

---

## 3. Directory structure

```text
client/
├─ index.html                  # Vite entry + pre-paint theme script
├─ package.json
├─ postcss.config.js           # tailwindcss + autoprefixer
├─ tailwind.config.js          # design tokens mapped to CSS variables
├─ vite.config.js              # loopback host, strict ports
├─ tests/                     # 12 node --test files / 56 tests
│  ├─ apiBase.test.js          # API base resolution / loopback alignment
│  ├─ backgroundPalette.test.js # background palette ownership and 25-page registry
│  ├─ contentTree.test.js      # hybrid content tree helpers
│  ├─ highlightCode.test.js    # syntax highlight classes, escaping, language coverage
│  ├─ lightThemeFreeze.test.js # frozen light snapshot, CSS/JS hygiene guards
│  ├─ pages.test.js            # route -> page identity mapping (25 identities)
│  ├─ pageThemes.test.js       # dark palettes, 16-token blocks, contrast and safeguards
│  ├─ preferences.test.js      # shared preference validation/defaults/migration
│  ├─ requestPool.test.js      # shared GET request pool
│  ├─ sidebarStorage.test.js   # lms-sidebar-collapsed preference helper
│  ├─ themeStorage.test.js     # lms-theme light/dark/system contract
│  ├─ topicNotes.test.js       # local sticky-note board helpers
│  └─ fixtures/lightTheme.snapshot.json
└─ src/
   ├─ main.jsx                 # ReactDOM root, BrowserRouter, global CSS import
   ├─ App.jsx                  # provider composition
   ├─ api/                     # Axios modules (one per resource group)
   │  ├─ client.js             # base URL, ApiError, account/unauthorized events
   │  ├─ lms.js                # public library reads + study calls
   │  ├─ content.js            # hybrid / file content endpoints
   │  ├─ auth.js               # owner + learner login / register / session
   │  ├─ account.js            # private profile/preferences/avatar/security/export
   │  └─ admin.js              # owner-only admin operations
   ├─ config/                 # topics, module palette/icons, pages, statuses, difficulty
   │  ├─ topics.js            # 7 topic families (key, label, icon, order)
   │  ├─ modulePalette.js     # 12 module colours + keyword icon map
   │  ├─ pages.js             # route -> page identity (colour, icon, nav groups)
   │  ├─ statuses.js          # published / pending / draft / reference
   │  └─ difficulty.js        # easy / medium / hard pills
   ├─ components/
   │  ├─ ui/                  # shared primitives (TopicBadge, DifficultyBadge)
   │  ├─ admin/RowControls.jsx
   │  ├─ course/
   │  │  ├─ ArticleReader.jsx
   │  │  └─ CourseSyllabus.jsx
   │  ├─ learning/ContentStatusBadge.jsx
   │  ├─ profile/ProfileAvatar.jsx # compact/full private avatar with cache-busting version
   │  ├─ AccountMenu.jsx       # desktop details popover / compact account dialog
   │  ├─ AnswerRenderer.jsx    # sanitised lesson HTML + copy buttons
   │  ├─ ApiStatus.jsx
   │  ├─ Badge.jsx
   │  ├─ Breadcrumbs.jsx
   │  ├─ Button.jsx
   │  ├─ ConfirmDialog.jsx
   │  ├─ EmptyState.jsx
   │  ├─ ErrorState.jsx
   │  ├─ ExportMenu.jsx
   │  ├─ LessonArticle.jsx
   │  ├─ LessonView.jsx
   │  ├─ LoadingState.jsx
   │  ├─ Modal.jsx             # native focus-managed modal dialog
   │  ├─ ModuleTypeReader.jsx
   │  ├─ NoteEditor.jsx
   │  ├─ NotFoundBlock.jsx
   │  ├─ PageColorPicker.jsx   # quick per-page background preset/effect picker
   │  ├─ PageHeader.jsx
   │  ├─ ProgressBar.jsx
   │  ├─ PromptCard.jsx
   │  ├─ RequireAccount.jsx    # private learner profile/settings guard
   │  ├─ RequireOwner.jsx
   │  ├─ ResizableSplit.jsx    # shared syllabus/index resizable panel
   │  ├─ RichTextEditor.jsx
   │  ├─ Sidebar.jsx
   │  ├─ SideNotes.jsx / TopicStickyNote.jsx
   │  ├─ StudyControls.jsx
   │  ├─ StudyDoneCheckbox.jsx  # optimistic clickable progress checkbox
   │  ├─ ThemeToggle.jsx       # explicit light/dark flip; System mode in settings
   │  └─ TypeBadge.jsx
   ├─ context/                 # React context providers
   │  ├─ AuthContext.jsx       # session + X-LWS-Account binding/events
   │  ├─ PreferencesContext.jsx # account/device cache, sync, conflicts, root attributes
   │  ├─ SkillsContext.jsx
   │  ├─ StudyContext.jsx
   │  └─ ThemeContext.jsx      # light/dark/system + OS listener
   ├─ layouts/
   │  ├─ AppShell.jsx          # learner shell (sidebar + mobile drawer)
   │  └─ AdminShell.jsx        # owner/admin shell (grouped admin nav)
   ├─ pages/
   │  ├─ HomePage.jsx
   │  ├─ SkillPage.jsx
   │  ├─ ModulePage.jsx
   │  ├─ QuestionPage.jsx
   │  ├─ SearchPage.jsx
   │  ├─ CoursesPage.jsx
   │  ├─ PromptLibraryPage.jsx
   │  ├─ FavoritesPage.jsx
   │  ├─ RevisionPage.jsx
   │  ├─ NotFoundPage.jsx
   │  ├─ LoginPage.jsx         # /login, optional sign-in / sign-up
   │  ├─ ProfilePage.jsx       # /profile and /admin/profile (shell-aware)
   │  ├─ SettingsPage.jsx      # /settings/:section? and /admin/settings/:section?
   │  └─ admin/
   │     ├─ AdminLoginPage.jsx
   │     ├─ AdminDashboardPage.jsx
   │     ├─ AdminLearnersPage.jsx   # /admin/learners, owner + guest progress
   │     ├─ ContentManagerPage.jsx
   │     ├─ SkillsAdminPage.jsx
   │     ├─ ModulesAdminPage.jsx
   │     ├─ QuestionsAdminPage.jsx
   │     ├─ QuestionEditorPage.jsx   # lazy-loaded (TipTap ≈500 kB)
   │     ├─ AdminImportPage.jsx
   │     ├─ AdminBackupPage.jsx
   │     └─ ApiStatusPage.jsx    # /admin/api, owner-only system status
   ├─ routes/
   │  └─ AppRoutes.jsx          # every route in one place
   ├─ styles/                  # index.css imports these 21 sheets in order
   │  ├─ index.css             # imports only (order below)
   │  ├─ tokens.css            # semantic, topic, syntax and component tokens
   │  ├─ base.css              # Tailwind layers + global element styles
   │  ├─ themes/
   │  │  ├─ palette.css        # L1–L4 / D1–D4 reference + dark --dc-*/--dk-* primitives
   │  │  ├─ background-palette.css # independent --bg-* background rgb primitives
   │  │  ├─ light.css          # global light theme tokens
   │  │  └─ dark.css           # global dark theme tokens
   │  ├─ pages/
   │  │  ├─ identities.css     # [data-page] light/dark page environments
   │  │  ├─ background-presets.css # per-theme presets/effects/legacy aliases
   │  │  └─ background-defaults.css # per-page/theme default backgrounds
   │  ├─ layouts/
   │  │  ├─ shell.css          # app shell, sidebar, mobile bars, auth, page header
   │  │  └─ background-effects.css # backdrop foundations, opacity limits, effects
   │  ├─ components/
   │  │  ├─ settings.css       # account/settings screens + root preference attributes
   │  │  ├─ surfaces.css       # .surface-card, .section-label, .animate-rise
   │  │  ├─ forms.css          # control boundaries + native accent colours
   │  │  └─ responsive.css     # dialog/drawer/table/touch responsive refinements
   │  ├─ learning/
   │  │  ├─ reader.css         # reader progress, TOC, syllabus links, .skeleton
   │  │  ├─ prose.css          # rendered lesson typography
   │  │  ├─ code.css           # code shell, copy button, syntax tokens
   │  │  └─ topics.css         # [data-topic] / [data-module] context mapping
   │  └─ admin/
   │     ├─ editor.css         # .tiptap editor styles
   │     └─ admin.css          # admin strip, admin lists, editor page surfaces
   └─ utilities/
      ├─ apiBase.js            # VITE_API_URL/loopback resolution
      ├─ apiMessages.js        # user-facing error copy
      ├─ contentTree.js        # hybrid content tree helpers
      ├─ enhanceAnswer.js      # post-process rendered answers (code shells, tables)
      ├─ format.js             # dates, counts and labels
      ├─ highlightCode.js      # lazy highlight.js + sanitised span output
      ├─ moduleTypes.js        # five module type labels/hints
      ├─ noteBoard.js          # shared sticky/side board hook (server or session mode)
      ├─ preferencesStorage.js # identity-namespaced caches, per-tab drafts, legacy reads
      ├─ requestPool.js        # shared GET request deduplication
      ├─ resizableLayout.js    # lws-split-width constraints/persistence/events
      ├─ sidebarStorage.js     # lms-sidebar-collapsed read/write helpers
      ├─ sideNotes.js          # side-note parse/create helpers + storage key
      ├─ themeStorage.js       # shared lms-theme light/dark/system helpers
      ├─ topicNotes.js         # local sticky-note board helpers
      ├─ useApiResource.js     # loading / error / empty / data hook
      ├─ usePageBackground.js  # current page background to renderer attributes/vars
      └─ useUnsavedChanges.js  # link interception + beforeunload guard
```

Shared contracts in `../shared/` are plain ESM imported by both client and server:
`preferences.js` (defaults + validation) and `backgrounds.js` (preset/effect/position/
direction identifiers and per-page background defaults; no colour literals).

---

## 4. Routing map

Routes are declared in `src/routes/AppRoutes.jsx`.

### Learner routes (inside `AppShell`)

| Path | Page | Notes |
| --- | --- | --- |
| `/` | `HomePage` | Dashboard |
| `/courses` | `CoursesPage` | Course catalogue |
| `/courses/:courseId` | `CoursesPage` | Course detail / syllabus |
| `/courses/:courseId/articles/:articleId` | `CoursesPage` | Article reader |
| `/skills/:skillId` | `SkillPage` | Skill detail |
| `/modules/:moduleId` | `ModulePage` | Module reader |
| `/questions/:questionId` | `QuestionPage` | Question detail |
| `/search` | `SearchPage` | Global search |
| `/prompts` | `PromptLibraryPage` | Cross-module prompt library |
| `/favorites` | `FavoritesPage` | Starred items |
| `/revision` | `RevisionPage` | Revision mode |
| `/profile` | `ProfilePage` (guarded by `RequireAccount`) | Private profile, avatar, stats and personal export |
| `/settings/:section?` | `SettingsPage` (guarded by `RequireAccount`) | Private settings; default section is `appearance` |
| `*` | `NotFoundPage` | Learner 404 |

### Public account routes (outside `AppShell`)

| Path | Element | Notes |
| --- | --- | --- |
| `/login` | `LoginPage` | Optional sign-in / sign-up; the owner lands on `/admin`, a learner on their destination or `/` |

### Owner routes

| Path | Element | Notes |
| --- | --- | --- |
| `/admin/login` | `AdminLoginPage` | Public login screen |
| `/admin` | `AdminShell` behind `RequireOwner` | Dashboard |
| `/admin/learners` | `AdminLearnersPage` | Owner progress + registered learner accounts + guest browser progress / reset |
| `/admin/profile` | `ProfilePage` | Owner profile/avatar/settings inside the admin shell |
| `/admin/settings/:section?` | `SettingsPage` | Owner personal settings plus admin `dashboard` workspace preferences |
| `/admin/content` | `ContentManagerPage` | File-course tracker |
| `/admin/skills` | `SkillsAdminPage` | DB CRUD |
| `/admin/modules` | `ModulesAdminPage` | DB CRUD |
| `/admin/questions` | `QuestionsAdminPage` | DB CRUD |
| `/admin/questions/new` | `QuestionEditorPage` (lazy) | TipTap editor |
| `/admin/questions/:questionId/edit` | `QuestionEditorPage` (lazy) | TipTap editor |
| `/admin/import` | `AdminImportPage` | JSON / Markdown / text import |
| `/admin/backup` | `AdminBackupPage` | Export / validate / restore |
| `/admin/api` | `ApiStatusPage` | Owner-only system/API status |
| `/admin/*` | `NotFoundBlock` | Admin 404 |

Page routes are lazy-loaded through `React.lazy` + a shared `Suspense` fallback; the TipTap
`QuestionEditorPage` is a separate lazy chunk so the learner bundle does not pay for the ~500 kB
editor. Settings sections are `account`, `appearance`, `backgrounds`, `learning` (learner) or
`dashboard` (owner), `security`, `accessibility`, `notifications`, `privacy`.

---

## 5. Layout system

### `AppShell` (learner)

- Sticky left sidebar from the `lg` breakpoint up in a CSS grid; the content column fills
  the remaining space.
- Desktop sidebar toggles between the open view (icons + labels + skills/footer text) and a
  `4.5rem` icon rail using a `200ms` grid-column transition. The chosen state persists in
  `localStorage['lms-sidebar-collapsed']`; collapsed links use `title` tooltips and section
  titles/skill text are hidden.
- Below `lg`: the desktop sidebar is hidden; a sticky 14-unit header and bottom bar expose
  menu buttons that open the full navigation in a drawer.
- Mobile navigation is an overlay drawer (`min(18rem, 85vw)`), closed by backdrop,
  Escape or route change; body scroll is locked while open.
- Sidebar footer is account-aware: signed-in accounts get `AccountMenu` (profile, settings,
  theme flip, sign out), `PageColorPicker` (quick page background), and `ThemeToggle`; collapsed
  rails use compact account trigger/modal and compact picker/toggle. Closed desktop `<details>`
  account panels are hidden by CSS; opening one overlays the footer. Signed-out visitors get the
  sign-in link instead.
- Includes the skip link (`#main-content`), a focus-managed `<main>` (`tabIndex={-1}`)
  that receives focus on navigation, and a small footer.
- Content container: `mx-auto w-full max-w-7xl` with responsive padding
  `px-4 py-6 sm:px-6 sm:py-8 lg:px-8`. The `workspace` inner class responds to its own
  available width for responsive grids/tools.

### `AdminShell` (owner)

- Same responsive shell pattern, but the sidebar groups admin destinations:
  **Overview** (Dashboard, Learner progress), **Code content** (Content Manager),
  **Database library** (Skills, Modules, Questions), **Data** (Import, Backup), **System** (API status).
- Only implemented screens are listed ("no dead admin links").
- Sidebar footer shows `AccountMenu` (owner profile, settings, theme flip, sign out), a "View
  as learner" link, `PageColorPicker` and the theme toggle; the compact header menu uses the
  same account dialog.
- Footer reminds that admin writes go straight to local MongoDB and file content is
  edited on disk under `server/content/courses`.

---

## 6. Providers and data flow

`src/App.jsx` nests providers in this order:

```text
ThemeProvider
└─ AuthProvider
   └─ PreferencesProvider
      └─ StudyProvider
         └─ SkillsProvider
            └─ AppRoutes
```

| Provider | Responsibility |
| --- | --- |
| `ThemeContext` | Selected `light` / `dark` / `system` mode, resolved theme class on `<html>`, `toggleTheme` (explicit flip), `lms-theme` persistence and live `prefers-color-scheme` listener for System mode |
| `AuthContext` | Account session (`/auth/me`, login, register, logout) for the owner **and** registered learners (`account.kind`), default `X-LWS-Account` header, `lms:unauthorized`/`lms:account-changed` re-checks and cross-tab session sync |
| `PreferencesContext` | Shared-validated account/device preference state, identity-namespaced caches, debounced optimistic `PATCH` with revisions, `409 PREFERENCE_CONFLICT` resolution, root `data-*` preference attributes and theme bridge |
| `StudyContext` | Bootstraps an anonymous guest session when signed out; checkbox progress (`canTrack`) works for accounts and guests with optimistic single/bulk toggles and rollback on failure. Favourites, notes, revision and note boards require a signed-in account (`signedIn`); viewers keep private notes in `sessionStorage`. |
| `SkillsContext` | Shared skill/module summary data for navigation and pages |

Data fetching in pages goes through `useApiResource` (loading / error / empty / data)
and the `api/*` modules; components never call `fetch` directly.

---

## 7. API layer

`src/api/client.js` is the single place the API base URL is resolved.

- `VITE_API_URL` is trimmed of trailing slashes; loopback pages fall back to `http://127.0.0.1:5000/api`.
- **Same-origin proxy:** on HTTPS pages a cross-origin API URL is replaced by `/api` (rewritten to
  the Render API in `vercel.json`). The `lms_session` cookie is `SameSite=Lax`, so a cross-site API
  would never receive it after login; keeping the API on the page origin makes the cookie first-party.
- **Loopback alignment:** if the page is open on `localhost` but the API URL uses
  `127.0.0.1` (or vice versa), the host is rewritten to match the page. The session
  cookie is host-only and `SameSite=Lax`, so mixing the two spellings would silently
  drop the cookie.
- Axios instance: `withCredentials: true`, 15 s timeout, JSON `Accept` header. While signed in,
  `AuthContext` sets the default `X-LWS-Account: <kind>:<id>` binding header; `/auth/me` probes
  explicitly omit it. A `409 ACCOUNT_CHANGED` means another tab switched accounts, dispatches
  `lms:account-changed`, and the old tab stops writing the previous identity's drafts/preferences.
- Private `/account/*` calls go through `api/account.js` and expect `Cache-Control: private, no-store`;
  preference responses are validated against `shared/preferences.js` with a safe-integer `revision`.
  Avatar fetches are blob GETs; upload sends the raw raster file as the body with its image `Content-Type`.
- Signed-out visitors use `ensureGuestSession()` (`POST /study/guest/session`) from `api/lms.js`; the
  server sets the HttpOnly `lms_guest` cookie and the browser never stores the guest token in JS.
- Response interceptor normalises failures into `ApiError { message, status, code, details }`
  and emits `lms:unauthorized` on protected 401s (except the auth probes and guest bootstrap) or
  `lms:account-changed` on `ACCOUNT_CHANGED`. For a stale guest cookie, `StudyContext` starts a fresh
  anonymous session automatically.
- Network and timeout failures get explicit, actionable messages. `apiMessages.js` turns validation
  `details.fields` into readable form errors.

Persistent browser state (never content): `lms-theme`, `lms-sidebar-collapsed`, `lws-split-width`,
validated account/device preference caches under `lws-preferences:v1:*`, and per-tab dirty drafts
in `sessionStorage`. Old picker keys are read for migration without deleting originals.

---

## 8. Shared UI components

| Component | Role |
| --- | --- |
| `Button` | Variant (`primary`, `module`, `secondary`, `ghost`, `danger`, `danger-outline`) and size (`sm`, `md`) classes |
| `TopicBadge` / `TopicDot` | Topic-family pill or colour dot (`data-topic`) |
| `DifficultyBadge` | Easy / medium / hard pill using the difficulty tokens |
| `TypeBadge` | Module-type pill (Q&A, Notes, Cheat sheet, Roadmap, Prompt library) |
| `ContentStatusBadge` | Published / pending / draft / reference pill with an icon |
| `PageHeader` | Eyebrow, title, description and action slot |
| `ProgressBar` | Accessible (`role="progressbar"`) bar fed by real counts |
| `Breadcrumbs` | Hierarchy navigation |
| `EmptyState` / `ErrorState` / `LoadingState` | The three honest fetch states, with retry and skeletons |
| `AnswerRenderer` | Renders sanitised lesson HTML and decorates code blocks/tables |
| `ModuleTypeReader` | Chooses the reader for the five module types |
| `LessonArticle` / `LessonView` / `ArticleReader` | Course article presentation |
| `CourseSyllabus` | Course outline with filters and status |
| `StudyDoneCheckbox` | Native progress checkbox with an optimistic state and a large `36px` (`44px` touch) click block; enabled for guests and signed-in accounts |
| `StudyControls` / `NoteEditor` | Done checkbox for guest or account; favourite, revision and notes require an account — `NoteEditor` autosaves to the server when signed in and to `sessionStorage` (session-scoped) when viewing anonymously, migrating a session note to the server on first sign-in |
| `TopicStickyNote` / `SideNotes` | Sticky/side note boards via `useNoteBoard`: accounts save to `PUT /api/study/boards/:kind/:topicId`, viewers to `sessionStorage` with loading/save-error and retry states |
| `ExportMenu` | PDF / Word / PowerPoint download menu |
| `PromptCard` | Prompt preview, tags, expand/collapse, exact copy |
| `ConfirmDialog` | Destructive-action confirmation |
| `Modal` | Native `<dialog>`-based focus-managed modal used by compact account menus/settings confirmations |
| `AccountMenu` | Signed-in menu: profile/settings links, theme flip, sign out; compact mode opens a modal, desktop mode uses a `<details>` popover |
| `ProfileAvatar` | Private `/api/account/avatar` image with initials fallback, compact/full sizes and `avatarVersion` cache key |
| `PageColorPicker` | Quick current-page background preset/effect picker backed by shared preferences; loading/error states and per-theme selection |
| `ResizableSplit` | Shared resizable syllabus/index split panel (pointer/keyboard/reset, mobile stack) |
| `RequireAccount` | Route guard for private learner profile/settings routes |
| `RequireOwner` | Route guard for `/admin` |
| `ThemeToggle` | Full or compact explicit light/dark flip with accessible labels |
| `Sidebar` | Learner navigation, account footer and page background picker |
| `ApiStatus` | API / database health indicator |

---

## 9. CSS architecture

### 9.1 Pipeline

```text
src/styles/index.css                    (imports only, 21 sheets)
   ├─ themes/palette.css                → L1–L4 / D1–D4 reference primitives, neutral anchors,
   │                                       dark --dc-* charcoal/text/accent/semantic/code primitives
   │                                       and --dk-* page families + shared admin foundation
   ├─ themes/background-palette.css     → independent --bg-* dark/light background RGB primitives
   ├─ themes/light.css                  → global light theme tokens (unchanged, frozen)
   ├─ themes/dark.css                   → global dark theme tokens (charcoal + teal + semantics)
   ├─ tokens.css                        → semantic, topic, syntax and component tokens
   ├─ base.css                          → @tailwind base / components / utilities + global base
   ├─ pages/identities.css              → [data-page] light + dark page environments
   │                                       + dark-only bridge from global roles to page roles
   ├─ layouts/shell.css                 → app shell, sidebar, mobile header/nav, auth, PageHeader
   ├─ pages/background-presets.css      → per-theme background presets/effects/legacy aliases
   ├─ layouts/background-effects.css    → backdrop foundations, opacity limits and effects
   ├─ pages/background-defaults.css     → per-page/theme default backgrounds
   ├─ components/settings.css           → account/settings screens + root preference attributes
   ├─ components/surfaces.css           → @layer components: cards, labels, rise animation
   ├─ components/forms.css              → control-boundary colours, native accents, .study-check hit targets
   ├─ learning/reader.css               → @layer components: progress, TOC, syllabus, split panel, .skeleton
   ├─ learning/prose.css                → .prose-answer lesson typography
   ├─ learning/code.css                 → code shell, copy button, syntax tokens
   ├─ learning/topics.css               → [data-topic] / [data-module] context mapping
   ├─ admin/editor.css                  → @layer components: .tiptap editor styles
   ├─ admin/admin.css                   → admin strip, admin list rows and editor surfaces
   └─ components/responsive.css         → dialog/drawer/table/touch responsive refinements
```

Import order matters: primitive palettes → global light/dark → semantic tokens → base
→ page identities → shell/background renderer → settings/surfaces/forms → learning →
admin → responsive. Component classes sit inside `@layer components` so Tailwind
utility classes always override them. Background presets/effects own only backdrop
variables (`--page-bg-*`/`--bg-*`) and never alter card, dialog, semantic or code colours.

Vite inlines the imports before PostCSS runs, so the single `@tailwind`
directive set in `base.css` still covers every file.

- `postcss.config.js` enables `tailwindcss` and `autoprefixer`.
- `tailwind.config.js` scans `index.html` and `src/**/*.{js,jsx}`.
- Dark mode is **class-based** (`darkMode: 'class'`), toggled on `<html>`.
- The whole app ships one CSS file; the production build outputs a single hashed
  `dist/assets/index-*.css`.

### 9.2 Design-token system

The colour system has **five layers**, each with one job:

1. **Primitives** (`themes/palette.css`) — the supplied light families `L1–L4` plus
   neutral anchors derived from their hue, the supplied `D1–D4` values kept only as
   reference, and all raw dark primitives: `--dc-*` charcoal surfaces, text roles, teal
   accent states, semantic tones and code/syntax colours, plus `--dk-*` learner page
   families and the shared admin foundation/identities. Raw values only; never used
   directly by components.
2. **Global theme** (`themes/light.css`, `themes/dark.css`) — app background, card and
   elevated surfaces, hover/sidebar/divider roles, borders, control boundary, text roles
   (heading/body/secondary/muted/placeholder/disabled), brand accent states and semantic
   status families for each theme. Light mode is unchanged and frozen by a snapshot
   fixture.
3. **Page identity** (`pages/identities.css`) — `--pg-*` values per `[data-page]` route.
   Light blocks are unchanged raw triplets; dark blocks declare 16 tokens via
   `var(--dk-* | --dc-*)` references. This is the only layer that changes when the route
   changes. A dark-only bridge maps the global roles (`--bg`, `--surface`, `--surface-2`,
   `--surface-hover`, `--surface-sidebar`, `--divider`, `--border`) to the active page's
   tokens; light mode never matches `.dark`.
4. **Semantic** (`tokens.css`) — code surfaces, topic/module families, status,
   difficulty, callouts and syntax highlighting. These never depend on the current page.
5. **Component** (`tokens.css` + component sheets) — only genuinely shared component
   values such as `--border-control`, `--pg-line-alpha`, `--ctx-line-alpha`, editor
   selection and code-copy translucency.

The **background renderer** is deliberately outside those five semantic layers: it owns
`--page-bg-*`/`--bg-*` backdrop values fed by `themes/background-palette.css`,
`pages/background-presets.css`, `pages/background-defaults.css` and
`layouts/background-effects.css`, with identifiers/defaults in `shared/backgrounds.js`.
It changes only the page backdrop, never card/dialog/semantic/code colours. Root
preference attributes in `components/settings.css` adjust interface/reading size, line
height, density and optional motion/decorations only. `config/pages.js` now defines
**25 page identities** (the original 21 plus `profile`, `settings`, `admin-profile`,
`admin-settings`).

Colours are declared as **space-separated RGB triplets**, then mapped into Tailwind so
both themes share one set of utility class names:

```css
/* themes/palette.css */
--l2: 83 168 182;
--dk-home-bg: 14 21 22;

/* themes/light.css */
--bg: var(--l-paper);
--accent: 13 116 105;

/* pages/identities.css */
[data-page='home'] { --pg-bg: 234 244 246; }
.dark [data-page='home'] { --pg-bg: var(--dk-home-bg); }
```

```js
// tailwind.config.js
colors: {
  bg: 'rgb(var(--bg) / <alpha-value>)',
  // ...
}
```

The `<alpha-value>` placeholder is what makes opacity modifiers such as
`bg-surface/95`, `border-accent/30` or `text-ink/80` work. Page blocks are limited to
`--pg*` declarations by the test suite, so page identity can never overwrite brand,
status or syntax tokens.

### 9.3 Colour palette

#### Theme tokens

| Tailwind class | CSS variable | Light RGB → hex | Dark RGB → hex | Typical use |
| --- | --- | --- | --- | --- |
| `bg-bg` | `--bg` | `247 250 252` → `#F7FAFC` | `19 20 21` → `#131415` | App fallback background |
| `bg-surface` | `--surface` | `252 254 255` → `#FCFEFF` | `30 32 34` → `#1E2022` | Cards, dialogs, elevated panels |
| `bg-surface-2` | `--surface-2` | `238 244 248` → `#EEF4F8` | `36 39 42` → `#24272A` | Secondary surfaces, stripes, tracks |
| `bg-surface-hover` | `--surface-hover` | `238 244 248` → `#EEF4F8` | `39 42 45` → `#272A2D` | Hover surfaces |
| `surface-sidebar` | `--surface-sidebar` | `245 250 253` → `#F5FAFD` | `24 26 28` → `#181A1C` | Sidebar/drawer surface |
| `border-line` | `--border` | `205 219 228` → `#CDDBE4` | `60 64 69` → `#3C4045` | Decorative borders, dividers |
| `divider` | `--divider` | `205 219 228` → `#CDDBE4` | `52 56 61` → `#34383D` | Dividers |
| `border-control` | `--border-control` | `115 133 153` → `#738599` | `138 151 173` → `#8A97AD` | Inputs, selects, textareas, outlined buttons |
| `text-ink` | `--text` | `15 23 42` → `#0F172A` | `236 237 239` → `#ECEDEF` | Primary body text |
| `heading` | `--heading` | `15 23 42` → `#0F172A` | `240 241 243` → `#F0F1F3` | Headings |
| `text-muted` | `--muted` | `78 93 112` → `#4E5D70` | `179 184 194` → `#B3B8C2` | Secondary text |
| `placeholder` | `--placeholder` | `78 93 112` → `#4E5D70` | `164 171 182` → `#A4ABB6` | Input placeholders |
| `disabled` | `--text-disabled` | `78 93 112` → `#4E5D70` | `146 154 166` → `#929AA6` | Disabled text/controls |
| `accent` | `--accent` | `13 116 105` → `#0D7469` | `63 199 180` → `#3FC7B4` | Primary actions, links |
| `accent-hover` | `--accent-hover` | `13 116 105` → `#0D7469` | `111 220 205` → `#6FDCCD` | Dark primary hover |
| `accent-pressed` | `--accent-pressed` | `13 116 105` → `#0D7469` | `47 174 156` → `#2FAE9C` | Dark primary pressed |
| `accent-soft` | `--accent-soft` | `232 248 244` → `#E8F8F4` | `18 59 53` → `#123B35` | Tinted brand backgrounds |
| `accent-disabled` | `--accent-disabled` | `13 116 105` → `#0D7469` | `40 82 76` → `#28524C` | Dark disabled primary fill |
| `accent-disabled-text` | `--accent-disabled-text` | `255 255 255` → `#FFFFFF` | `191 207 204` → `#BFCFCC` | Dark disabled primary label |
| `focus-ring` | `--focus-ring` | `13 116 105` → `#0D7469` | `63 199 180` → `#3FC7B4` | Focus outline |
| `danger` | `--danger` | `185 28 28` → `#B91C1C` | `242 160 160` → `#F2A0A0` | Destructive actions, errors |
| `danger-soft` | `--danger-soft` | — (dark variant) | `59 29 34` → `#3B1D22` | Dark error tint/badge surface |
| `danger-hover` / `danger-pressed` | matching | — (dark variants) | `247 180 180` → `#F7B4B4` / `230 140 140` → `#E68C8C` | Dark danger hover/pressed |
| `success` | `--success` | `22 101 52` → `#166534` | `110 220 152` → `#6EDC98` | Success states, published, done |
| `success-soft` | `--success-soft` | `220 252 231` → `#DCFCE7` | `20 51 36` → `#143324` | Success badge/callout surface |
| `warning` | `--warning` | `146 64 14` → `#92400E` | `244 192 78` → `#F4C04E` | Warnings, draft status, stale previews |
| `warning-soft` | `--warning-soft` | `255 251 235` → `#FFFBEB` | `57 44 20` → `#392C14` | Warning banner surface |
| `info` / `info-soft` | matching | `29 78 216` → `#1D4ED8` / `232 240 254` → `#E8F0FE` | `157 197 237` → `#9DC5ED` / `32 46 58` → `#202E3A` | Informational notices |
| `favorite` | `--favorite` | `146 64 14` → `#92400E` | `244 192 78` → `#F4C04E` | Favourite stars and active controls |
| `on-accent` | `--on-accent` | `255 255 255` → `#FFFFFF` | `7 32 28` → `#07201C` | Text/icon on solid `accent` fills |
| `on-danger` | `--on-danger` | `255 255 255` → `#FFFFFF` | `26 10 10` → `#1A0A0A` | Text/icon on solid `danger` fills |
| `overlay` | `--overlay` | `15 23 42` → `#0F172A` | `8 9 11` → `#08090B` | Modal and drawer backdrops (`/45`, `/50`) |

Dark values above are the global defaults in `themes/dark.css`. Inside `.dark [data-page]`
the bridge re-points `--bg`, `--surface`, `--surface-2`, `--surface-hover`,
`--surface-sidebar`, `--divider` and `--border` to the active page's `--pg-bg`,
`--pg-card`, `--pg-hover`, `--pg-hover`, `--pg-sidebar-bg`, `--pg-border` and
`--pg-border`; inputs use `--pg-input`, and `border-control` keeps its global dark value
`#8A97AD`.

**Contrast notes:** the automated theme test computes WCAG contrast from the actual
RGB tokens, including alpha blends for translucent surfaces and text. Body/lesson text is
checked at **7:1**, normal UI text, semantic tones, soft-tint pairs, buttons, badges,
placeholders, disabled labels and code at **4.5:1**, and large text, icons, focus rings,
control boundaries and interactive borders at **3:1**. Dark `on-accent` and `on-danger`
use deep near-black ink because white on the dark-mode fills fails contrast. Dark page
surfaces are also checked for the intended luminance hierarchy (background <
sidebar/header < card < elevated < hover) and for the blue-channel safeguard on standard
surfaces. `warning` is also the source of `--status-draft` and `--diff-medium`.

#### CSS-only tokens (not exposed to Tailwind)

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--code-bg` | `15 23 42` → `#0F172A` | `17 19 21` → `#111315` | Code block background (dark in both themes) |
| `--code-header` | `15 23 42` → `#0F172A` | `25 28 32` → `#191C20` | Code header band (dark override in `learning/code.css`) |
| `--code-border` | `15 23 42` → `#0F172A` | `52 56 62` → `#34383E` | Code block border |
| `--code-text` | `226 232 240` → `#E2E8F0` | `227 230 235` → `#E3E6EB` | Code text and copy button label |
| `--code-muted` | `148 163 184` → `#94A3B8` | `147 156 168` → `#939CA8` | Language label / line numbers |
| `--code-success` | `134 239 172` → `#86EFAC` | `110 220 152` → `#6EDC98` | Code copy success state |
| `--code-copy-bg` / `--code-copy-border` | white at 0.08 / 0.18 | white at 0.08 / 0.18 | Copy button idle |
| `--code-copy-bg-hover` / `--code-copy-border-hover` | white at 0.16 / 0.35 | white at 0.16 / 0.35 | Copy button hover |
| `--text-secondary` | `78 93 112` → `#4E5D70` | `205 209 215` → `#CDD1D7` | CSS-only secondary prose text |
| `--atmosphere` | `121 194 208` → `#79C2D0` (L3) | `63 199 180` → `#3FC7B4` | Fallback `body` radial gradient (page shells replace it) |
| `--shadow-color` | `15 23 42` → `#0F172A` | `5 6 8` → `#050608` | `shadow-card`, `shadow-lift`, code shadow |
| `--pg-line-alpha` / `--ctx-line-alpha` | `0.42` / `0.35` | `0.55` / `0.45` | Identity/context border opacity |

#### Dark code and syntax palette

Light syntax values (VS Code Dark+ on the always-dark light-mode surface) are unchanged.
In dark mode, code surfaces and syntax tokens map to `--dc-*` primitives and never depend
on the page identity:

| Role | Token | Dark value |
| --- | --- | --- |
| Code background / header / border | `--code-bg`, `--code-header`, `--code-border` | `#111315` / `#191C20` / `#34383E` |
| Code text / line numbers | `--code-text`, `--code-muted` | `#E3E6EB` / `#939CA8` |
| Keywords and control flow | `--syn-keyword`, `--syn-control` | `#C9A7F5` |
| Strings | `--syn-string` | `#A8D5A2` |
| Numbers | `--syn-number` | `#EDB985` |
| Comments / status reference | `--syn-comment`, `--status-reference` | `#9BA7B4` |
| Functions | `--syn-function` | `#8DD6CD` |
| Operators and punctuation | `--syn-punct` | `#D7DCE3` |
| Classes, types and annotations | `--syn-type`, `--syn-annotation` | `#E4C58C` |
| Plain variables | `--syn-variable` | `#E3E6EB` |

#### Colour rules

- Light mode is frozen: `client/tests/lightThemeFreeze.test.js` compares the palette,
  light/theme/token/identity roots and every light `[data-page]` block against
  `tests/fixtures/lightTheme.snapshot.json`. New light-only tokens must equal an existing
  light colour and must not change rendered light appearance.
- No hex or RGB literals in JSX/JS (`*.js`, `*.jsx`); CSS colour literals are banned by
  the guard (outside `prefers-reduced-motion` for `!important`); raw RGB triplets live in
  the palette layers including `themes/background-palette.css`, and all other stylesheets
  reference variables. Every colour is a space-separated RGB triplet, so Tailwind opacity
  modifiers (`bg-surface/95`, `text-ink/80`, `border-danger/30`) work identically in both
  themes. No new `!important` is allowed outside reduced-motion rules.
- System mode: `lms-theme` stores `light`, `dark` or `system`; `index.html` and
  `themeStorage.js` share the same pre-paint contract, resolving `system` through
  `prefers-color-scheme` without a flash.
- Account preferences are validated by `shared/preferences.js` on both sides; the client
  caches confirmed values by identity (`lws-preferences:v1:account:<kind>:<id>` and
  `lws-preferences:v1:device`), keeps per-tab dirty drafts, debounces saves with optimistic
  revisions and requires explicit resolution on conflict. Backgrounds never clear progress,
  notes, profile or the other theme's choices (`docs/account-settings-and-backgrounds.md`).
- Dark raw values live only in `themes/palette.css`; dark semantic tokens never reference
  page tokens. Each dark `[data-page]` block declares exactly the 16 `--pg*` roles through
  `var(--dk-* | --dc-*)` references, and the Tailwind `<alpha-value>` pattern is preserved.
- Primary buttons use `bg-accent text-on-accent`; destructive buttons use
  `bg-danger text-on-danger`. Backdrops use `bg-overlay/45` or `bg-overlay/50`.
  Dark-only `dark:` variants supply hover/pressed/disabled/outline states and soft badge
  backgrounds while light classes stay as they were.
- Brand teal (`accent`) owns actions, links and focus rings; page environments are identity only;
  `danger`, `success`, `warning`, `info` and `favorite` are never recoloured by the page identity.
- Theme persistence still uses the `lms-theme` localStorage key and the pre-paint script
  in `index.html` prevents a theme flash.
- The desktop sidebar preference is separate: `utilities/sidebarStorage.js` reads/writes
  `lms-sidebar-collapsed` (`true` / `false`), defaulting to open when missing or invalid.

#### Module palette (12 colours)

Every module gets one palette colour. It is saved once in `module.json` as `color` and exposed to CSS by a
`[data-module]` wrapper. Articles inherit their module's colour; parts show their modules' colours.

| # | Name | Light solid | Dark solid |
|---:|---|---|---|
| 1 | `orange` | `#C2410C` | `#FB923C` |
| 2 | `violet` | `#6D28D9` | `#A78BFA` |
| 3 | `blue` | `#1D4ED8` | `#60A5FA` |
| 4 | `fuchsia` | `#A21CAF` | `#E879F9` |
| 5 | `cyan` | `#0E7490` | `#22D3EE` |
| 6 | `rose` | `#BE123C` | `#FB7185` |
| 7 | `gold` | `#A16207` | `#FACC15` |
| 8 | `emerald` | `#047857` | `#34D399` |
| 9 | `indigo` | `#4338CA` | `#818CF8` |
| 10 | `lime` | `#4D7C0F` | `#A3E635` |
| 11 | `sky` | `#0369A1` | `#38BDF8` |
| 12 | `stone` | `#57534E` | `#A8A29E` |

The soft background and line (border) values live in `tokens.css`; the line is the solid colour at 35 %
opacity in light mode and 45 % in dark mode.

Assignment is handled by `server/scripts/assign-module-colors.js`: saved colours are never changed,
suggested colours are applied first, and the palette cycles in module order within a part with no two
neighbours sharing a colour.

#### Topic families

`topic` is set on parts (and may be overridden on modules) and inherited down to articles:
article → module → part → teal default.

| Topic key | Family | Colour |
|---|---|---|
| `java` | Java core / OOP | orange |
| `dsa` | Data structures and algorithms | violet |
| `sql` | SQL / databases | blue |
| `backend` | Spring / backend / projects | fuchsia |
| `cs` | CS fundamentals | cyan |
| `placement` | Placement / interview / company prep | rose |
| `aptitude` | Aptitude | gold |
| `html` | HTML / frontend web fundamentals | sky |
| `css` | CSS / styling, layout, responsive design and animations | indigo |

The HTML topic uses the `FileCode2` icon and the `--module-sky` family (`--topic-html`, `--topic-html-soft`,
`--topic-html-line` in `tokens.css`, mapped by `[data-topic='html']` in `styles/learning/topics.css`).
The CSS topic uses the `Palette` icon and the `--module-indigo` family (`--topic-css`, `--topic-css-soft`,
`--topic-css-line`, mapped by `[data-topic='css']`).

A `[data-topic]` or `[data-module]` wrapper re-points three context tokens: `--ctx`, `--ctx-soft` and
`--ctx-line`. Components only use those (through `ctx`, `ctx-soft`, `ctx-line`, `.ctx-text`, `.ctx-bg`,
`.ctx-border` or `.ctx-strip`) and never a literal colour.

#### Page palette

Each route has one page identity, applied by its layout as a single `data-page`
attribute. `src/config/pages.js` owns the route map and palette intent;
`src/styles/pages/identities.css` owns the exact light RGB values, while all dark raw
values live in `themes/palette.css` (`--dk-*`). A page never checks the route or chooses
a colour in a component.

Light intents (frozen):

| Area | Pages | Light intent |
| --- | --- | --- |
| Learner | Home | L2 / L4 |
|  | Courses | L1 / L4 |
|  | Search | L2 / L4 |
|  | Prompts | L2 / L3 |
|  | Favorites | L3 / L4 |
|  | Revision | L1 / L2 (low saturation) |
|  | Sign in | L1 / L2 gradient |
|  | Skill | L2 / L3 |
|  | Module | L1 / L3 |
|  | Question | L1 / L4 |
|  | Lesson reader | L2 / L4, near-neutral reading area |
|  | Profile | L2 / L4 (new identity; reuses frozen light roles) |
|  | Settings | L2 / L4 (new identity; reuses frozen light roles) |
| Admin / studio | Dashboard (also Learner progress) | L1 / L4 |
|  | Admin Profile | L1 / L4 (new identity; reuses frozen light roles) |
|  | Admin Settings | L2 / L3 (new identity; reuses frozen light roles) |
|  | Content Manager | L2 / L4 |
|  | Skills | L1 / L3 |
|  | Modules | L2 / L3 |
|  | Questions | L1 / L4 |
|  | Question editor | L1 / L4, minimal decoration |
|  | Import | L2 / L4 |
|  | Backup | L1 / L4 |
|  | API status | L2 / L3 |
|  | Not found | L1 / L4 |

Dark learner families (no navy; each page has its own charcoal family):

| Page | Background | Sidebar/header | Card | Elevated | Hover | Border | Identity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | `#0E1516` | `#131C1E` | `#182325` | `#1D2A2C` | `#213033` | `#35494D` | `#5CD6C8` |
| Courses | `#17130E` | `#1E1913` | `#251F17` | `#2C251B` | `#322A1F` | `#54472F` | `#E8B94A` |
| Lesson reader | `#161513` | `#1B1A17` | `#211F1C` | `#262421` | `#2B2925` | `#44413A` | `#D9C9A3` |
| Search | `#12151A` | `#171B21` | `#1D2229` | `#222831` | `#272E38` | `#3C4655` | `#9DB8D6` |
| Revision | `#0E1611` | `#131E17` | `#18261D` | `#1D2D22` | `#213427` | `#36533F` | `#6FD6A0` |
| Favorites | `#190F13` | `#20141A` | `#281A20` | `#2F1F26` | `#35232B` | `#5A3A46` | `#F28BA8` |
| Prompts | `#151119` | `#1B1620` | `#221C28` | `#28212F` | `#2D2536` | `#4B3F5C` | `#BCA2FF` |
| Skill | `#131608` | `#191D0C` | `#202511` | `#262C14` | `#2B3317` | `#4A5628` | `#B8DA5C` |
| Module | `#1A120E` | `#211713` | `#291D17` | `#30231C` | `#372820` | `#5C4234` | `#F0A070` |
| Question | `#131415` | `#181A1C` | `#1E2022` | `#24272A` | `#272A2D` | `#3C4045` | `#C0C4CC` |
| Sign in | `#0E1516` → `#17130E` | `#131C1E` | `#182325` | `#1D2A2C` | `#213033` | `#35494D` | `#5CD6C8` |
| Profile (new) | `#0E1516` (home family) | `#131C1E` | `#182325` | `#1D2A2C` | `#213033` | `#35494D` | `#5CD6C8` |
| Settings (new) | `#12151A` (search family) | `#171B21` | `#1D2229` | `#222831` | `#272E38` | `#3C4655` | `#9DB8D6` |

The four new identities (`profile`, `settings`, `admin-profile`, `admin-settings`) reuse
existing frozen light roles and dark families/foundation while remaining distinct
`data-page` keys; total identities: **25**.

Admin and studio screens (except standalone sign-in) share one foundation; only their
identity colour varies:

| Role | Value |
| --- | --- |
| Background / `--pg-input` | `#121316` / `#17191D` |
| Sidebar, header, drawer | `#17191D` |
| Card | `#1D1F24` |
| Elevated | `#24272D` |
| Hover | `#272A31` |
| Border | `#3A3E46` |
| Identities | Dashboard / Learner progress `#8FB4D9` · Admin Profile `#8FB4D9` (dashboard family) · Content Manager `#7CC7C9` · Skills `#A9C98F` · Modules `#D9A87C` · Questions `#C9A9D9` · Question editor `#B8BEC8` · Import `#86C9BF` · Backup `#C9B79A` · API status / Admin Settings `#7ED0C4` (API family) · Not found `#C7A9B8` |

Dark blocks declare exactly 16 `--pg*` tokens (`--pg-bg`, `--pg-bg-2`,
`--pg-grad-start`, `--pg-grad-end`, `--pg-header-bg`, `--pg-soft`, `--pg-section`,
`--pg-sidebar-bg`, `--pg-hover`, `--pg-border`, `--pg-line`, `--pg`, `--pg-ink`,
`--pg-card`, `--pg-surface` for the elevated tone, and `--pg-input`) through `var(--dk-* |
--dc-*)` references. The original light blocks still declare their 13 raw triplets and
inherit the root fallbacks for `--pg-card`/`--pg-surface`/`--pg-input`. The shell uses the
page tokens for its full-page background, header, sidebar/drawer, navigation, footer and
page borders, and the dark bridge maps the global roles onto them (see §9.2).

Dark surface luminance must strictly increase from background → sidebar/header → card →
elevated → hover, and standard dark surfaces pass the blue-channel safeguard
(`blue ≤ max(red, green) + 12`). Brand teal still owns primary buttons, links and focus
rings; module colours still win inside lessons; semantic status/difficulty colours are
never replaced. Code blocks keep independent dark surfaces and their own dark syntax
palette as documented above.

#### Status, difficulty, callout and syntax tokens

Status and difficulty tones alias the semantic base tokens so they can never drift:

| Group | Tokens |
| --- | --- |
| Status | `--status-published` = `--success`, `--status-pending` = `--muted`, `--status-draft` = `--warning`, `--status-reference` (slate; dark = `--dc-syn-comment`) |
| Difficulty | `--diff-easy` = `--success`, `--diff-medium` = `--warning`, `--diff-hard` = `--danger` |
| Callouts | `--callout-note`, `--callout-tip`, `--callout-warn`, `--callout-interview`, `--callout-complexity` (plus matching `-soft` backgrounds) |
| Syntax | `--syn-keyword`, `--syn-string`, `--syn-number`, `--syn-comment`, `--syn-function`, `--syn-type`, `--syn-annotation`, `--syn-punct` |

### 9.4 Typography

| Token | Value |
| --- | --- |
| `font-sans` | `Inter`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`, sans-serif |
| `font-mono` | `JetBrains Mono`, `Cascadia Code`, `Consolas`, `Courier New`, monospace |
| `max-w-prose` | `74ch` |
| `max-w-reader` | `78ch` |

Rendered-answer scale (`.prose-answer`):

- Body: `0.975rem`, line-height `1.78`, max width `74ch`.
- Headings: `h1` 1.65rem, `h2` 1.42rem (with bottom border), `h3` 1.16rem, `h4` 1rem;
  tight line-height `1.28` and negative tracking.
- Inline code: `0.86em`; code blocks: `0.82rem`, line-height `1.7`, `tab-size: 4`,
  `white-space: pre`.
- Tables: `0.9rem`; table headers `0.8rem` with uppercase-style tracking.
- Personal settings expose interface font size (`small`/`default`/`large`/`extra-large`,
  relative root sizing preserving browser zoom), reading font size/line height
  (`--reading-font-size`, `--reading-line-height`) and workspace density (`compact`/
  `comfortable`/`spacious`) through root `data-*` attributes in `components/settings.css`.

### 9.5 Shape, elevation and widths

| Token | Value |
| --- | --- |
| `rounded-card` | `1rem` |
| `shadow-card` | `0 1px 2px rgb(var(--shadow-color) / 0.04), 0 6px 20px -14px rgb(var(--shadow-color) / 0.14)` |
| `shadow-lift` | `0 18px 40px -24px rgb(var(--shadow-color) / 0.35)` |
| `max-w-prose` | `74ch` |
| `max-w-reader` | `78ch` |

Other radii are contextual: `rounded-lg` (0.5rem) for buttons/inputs,
`12px` for code blocks, `10px` for tables and images, `6px` for focus rings and
inline code, `rounded-full` for badges and progress bars.

### 9.6 Global base styles (`@layer base`)

- `html`: `text-size-adjust: 100%`, smooth scrolling.
- `body`: `bg-bg text-ink antialiased`, sans font, fixed fallback gradient
  (`--atmosphere` at 10 % over a `--bg` → `--surface-2` linear wash), minimum height
  `100vh`. Routed screens replace this with their page identity through `.app-shell`.
- `:focus-visible`: 2 px `focus-ring` (`accent` teal) outline with 2 px offset and 6 px radius.
- `::selection`: `accent` at 25 %.
- Scrollbars: thin, `border`-coloured thumb, rounded; hover uses `muted` at 50 %. Dark mode
  overrides the thumb/track with its dark divider/hover tones.
- `prefers-reduced-motion`: all animations/transitions reduced to `0.01ms` and smooth
  scrolling disabled.
- `input[type='search']`: browser clear/decoration buttons hidden (the app draws its own).

### 9.7 Reusable component classes

| Class | Sheet | Purpose |
| --- | --- | --- |
| `.app-shell` | `layouts/shell.css` | Full-page identity background + gradient; owns every routed screen |
| `.app-sidebar` / `.app-drawer-panel` | `layouts/shell.css` | Page-tinted sidebar and mobile drawer surface with identity border |
| `.app-mobile-header` / `.app-mobile-nav` | `layouts/shell.css` | Sticky mobile header and bottom tab surfaces (`--pg-header-bg`, `--pg-border`) |
| `.page-header` | `layouts/shell.css` | PageHeader band: identity border, header tint and subtle gradient |
| `.auth-page` / `.auth-card` | `layouts/shell.css` | Standalone sign-in gradient and separated surface card |
| `.admin-strip` | `admin/admin.css` | Admin/studio mode strip; page header gradient and ink |
| `.admin-list` | `admin/admin.css` | Admin rows: page-tinted separators and quiet hover |
| `.skip-link` | `base.css` | Off-screen "Skip to content" link; slides in on focus; `--accent` / `--on-accent` |
| `.surface-card` | `components/surfaces.css` | 1 px `--border`, 1 rem radius, `--surface` background, `shadow-card` |
| `.surface-card-hover` | `components/surfaces.css` | 160 ms border/shadow/transform transition; hover lifts 2 px with accent border and `shadow-lift` |
| `.section-label` | `components/surfaces.css` | 0.7 rem bold uppercase tracked label in `--muted` |
| `.animate-rise` | `components/surfaces.css` | 320 ms `rise-in` (opacity + 6 px translate); keyframes outside `@layer` |
| `.prose-answer` | `learning/prose.css` | Full lesson typography: headings, lists, links, blockquotes, code, tables, images, rules |
| `.table-scroll` | `learning/prose.css` | Horizontal scroll wrapper for wide tables |
| `.code-shell` | `learning/code.css` | Relative wrapper around a code block |
| `.code-lang` | `learning/code.css` | Absolute language label in the top-left of a code block |
| `.code-copy` | `learning/code.css` | Absolute Copy button in the top-right; `[data-state='copied']` uses `--code-success` |
| `.reader-progress-track` / `.reader-progress-fill` | `learning/reader.css` | 3 px reading-progress bar; fill is a `--ctx` gradient |
| `.toc-link` | `learning/reader.css` | Indented table-of-contents link with left border and depth-3 variant |
| `.syllabus-link` | `learning/reader.css` | Rounded syllabus row; hover uses `--surface-2` and `--text`; `[aria-current='page']` uses `ctx-soft` / `ctx` |
| `.skeleton` | `learning/reader.css` | Pulsing `surface-2` placeholder (disabled under reduced motion) |
| `.tiptap` | `admin/editor.css` | Editor typography reusing `.prose-answer`; removes the reader width cap, adds placeholder, table and cell-selection styles |

`components/forms.css` also raises the border of text inputs, selects, textareas and
outlined buttons to `--border-control`; focused controls keep their accent/danger
focus utilities because `:focus` is excluded.

Every component class lives inside `@layer components`, so Tailwind utilities in the markup
always win. Reduced-motion rules cover `.animate-rise`, `.skeleton` and global transitions.

Answer rendering is sanitised on the server before it reaches the client; the CSS only
styles the resulting markup.

### 9.8 Theme switching

1. `index.html` runs a tiny inline script **before first paint**: it reads
   `localStorage['lms-theme']`, accepts `light`/`dark`/`system` (defaulting to `system`),
   resolves `system` through `prefers-color-scheme`, toggles `dark` on `<html>` and sets
   `color-scheme`.
2. `ThemeContext` uses `utilities/themeStorage.js` for the same key and resolution,
   listens to OS `prefers-color-scheme` changes while System is selected, toggles the class
   on `document.documentElement`, updates `color-scheme` and persists the selected mode.
   Invalid or unavailable storage never locks the theme. Invalid `system`/media listener
   fallbacks still resolve to a concrete light/dark appearance.
3. `ThemeToggle` exposes a labelled button (full-width in sidebars, compact icon in
   headers) that flips the **resolved** appearance to explicit light/dark; System mode is
   selected from Settings → Appearance. The pre-paint script and theme storage keep
   `lms-theme` authoritative, so there is no flash of the wrong theme on load.
4. Theme and background preferences are personal: the authenticated identity uses its
   server preferences/cache; signed-out visitors use the device cache. Theme can initially
   preserve the device selection for a new account, while background presets are per page
   and theme.

### 9.9 Motion and accessibility

- One keyframe animation (`rise-in`) plus Tailwind's `animate-pulse`/`animate-spin`;
  optional decorative background effects add no content or interaction requirement.
- Every animation and optional background motion is disabled/truncated under
  `prefers-reduced-motion`, which always wins over the personal "reduce animations"
  preference or decorative-background toggle. Essential focus indicators remain visible.
- Dialogs/drawers contain keyboard focus and restore it on close; compact account menus
  trap focus and respond to Escape; unsaved profile/preference drafts guard navigation.
- Focus is always visible via `:focus-visible`; interactive icons carry
  `aria-hidden` and their buttons carry `aria-label`.
- The shells manage focus on route change, trap nothing incorrectly, close the drawer
  on Escape, and lock body scroll only while the drawer is open.
- Colour contrast is verified from the rendered token values (including alpha
  blends) by the node test suite: text 4.5:1, large text/UI 3:1, page and control
  boundaries included.

---

## 10. Responsive behaviour

Tailwind's default breakpoints apply:

| Breakpoint | Width | What changes |
| --- | --- | --- |
| (base) | 0 px+ | Single column, mobile header, drawer navigation. The Playwright matrix covers 320–3840 px in both themes in Chromium (plus account/settings profile/settings flows and background contrast); Firefox/WebKit and physical devices remain unverified |
| `sm` | 640 px | Larger page padding, headers switch from stacked to inline |
| `md` | 768 px | Wider grids and tables |
| `lg` | 1024 px | Sidebar appears in the grid (`clamp(15rem, 12vw, 19rem)`, or `4.5rem` when collapsed); mobile header/menu drawer disappear; main content expands to fill the remaining width |
| `xl` / `2xl` | 1280 / 1536 px | Wider content up to `max-w-7xl` |

Long content (code blocks, wide tables) scrolls inside its own container
(`overflow-x: auto`) instead of breaking the page width.

---

## 11. Frontend conventions

From `docs/agents.md`:

- Function components and hooks only; files are `PascalCase.jsx` for
  components/pages and `camelCase.js` for utilities.
- Data fetching goes through `useApiResource` + `api/*` modules, never `fetch` in a
  component.
- Every fetched region renders `loading`, `error` (with Retry), `empty` and `data`.
- Tailwind utilities only; colours come from the tokens above (no hardcoded hex in
  components).
- Accessible markup: labels, `aria-*`, focus rings and keyboard handlers.
- No placeholder UI: if a control is not wired, it does not ship.

---

## 12. Resizable syllabus/index split panel (new implementation)

The course syllabus panel (`CoursesPage`) and module index panel (`ModulePage`) share one resizable split layout.

### Files
- `src/components/ResizableSplit.jsx`
  - Shared UI component for left panel + drag handle + right panel.
  - Props: `left`, `right`, `leftClassName`, `rightClassName`, `handleLabel`.
  - Shows a sticky separator on desktop; handles mouse/touch/pen pointer drag, ArrowLeft/ArrowRight and Home/End keyboard resize, and double-click reset.
  - Pointer dragging suppresses text selection; moving the pointer right increases the left panel width.
  - A drag follows its initiating pointer and focuses the separator. Cancellation, window blur, mobile stacking and component unmount restore text selection and remove drag listeners.
  - Tracks viewport changes and removes the hidden mobile separator from keyboard focus.
- `src/utilities/resizableLayout.js`
  - Shared persistence and constraints.
  - localStorage key: `lws-split-width`
  - Defaults/limits: `DEFAULT_SPLIT_WIDTH=272`, `MIN_SPLIT_WIDTH=260`, `MAX_SPLIT_WIDTH=480`
  - Emits `lws-split-width-changed` on write so mounted split panels stay in sync.
- `src/styles/learning/reader.css`
  - `.split-panel`, `.split-panel-left`, `.split-panel-right`, `.split-panel-handle`
  - Desktop: visible full-height handle highlights on hover/focus. Mobile breakpoint (`max-width: 639px`): hide handle and stack panels.
  - At 44rem and wider article panes, “On this page” and compact “Notes” stay in the sticky right rail; narrower panes stack them below the article. The separate in-article sticky-note section stays in place. Overview module/topic lists use one column; code and tables scroll locally.

### Page integration
- `src/pages/CoursesPage.jsx` uses `ResizableSplit` for syllabus (left) + lesson/article content (right).
- `src/pages/ModulePage.jsx` uses `ResizableSplit` for question index (left) + question/content (right).

### Behavior summary
- Drag handle resizes left panel width
- Width clamped to 260–480px
- One shared saved width across pages
- Double-click resets to default (272px)
- Keyboard-accessible resize on focused handle
- Mobile layout stacks panels and hides the handle
- Malformed or unavailable localStorage values fall back to 272px; widths stay within 260–480px.
- Browser tests cover course overview, article reader and module index at 390/768/1024/1366/1920px, with the desktop sidebar open/collapsed; minimum/default/maximum screenshots are emitted to `test-results/`.

### Verification (2027-01-01 complete CSS/HTML content pass)
- `npm run lint`: passed.
- `npm --prefix client test`: **67/67** passed.
- `npm --prefix server test`: **282/282 tests / 58 suites** passed against `lms_test`.
- `npm --prefix server run content:validate`: **1519 entities / 0 errors** (1270 published learning articles, 112 Java references, 0 pending CSS lessons).
- `npm --prefix client run build`: passed (**1870 modules**; CSS 133.84 kB / gzip 23.74 kB; main JS 324.51 kB / gzip 104.21 kB).
- `npm --prefix client run test:browser`: **83 Chromium Playwright/axe tests** against isolated
  `lms_browser_test`; **83/83 passed** in the last clean run (22.0 min, before the HTML/CSS content additions; see [`PROGRESS.md`](../PROGRESS.md)).
- Firefox/WebKit, physical touch/pen hardware and screen-reader checks remain unverified.

---

## 13. Account profile, settings, preferences and page backgrounds

- **Routes/screens:** `/profile` and `/settings/:section?` for any signed-in account (learner shell
  view); `/admin/profile` and `/admin/settings/:section?` for the owner in `AdminShell`. Settings
  sections are `account`, `appearance`, `backgrounds`, `learning` (learner) or `dashboard`
  (owner), `security`, `accessibility`, `notifications` (honest no-delivery notice), `privacy`.
  Learner routes use `RequireAccount`; admin routes keep `RequireOwner`.
- **Profile/avatar:** `ProfilePage` edits allow-listed personal fields, HTTP(S)-only links,
  private raster avatar upload/remove with preview and error states, shows real account stats and
  a personal JSON download link. `ProfileAvatar` points at the private blob endpoint and uses
  `avatarVersion` to bust cache.
- **Preferences:** `PreferencesContext` hydrates a validated preference document from the account
  (when signed in) or device cache, applies personal typography/reading/density/motion/decorations,
  and exposes preview/apply/reset actions for page backgrounds. Changes update optimistically with
  per-tab drafts and debounced revisioned saves; on conflicts the local draft stays and the user
  chooses server vs local; failures show Retry. Account switches clear stale caches and stale drafts
  stop writing.
- **Theme + backgrounds:** `ThemeContext` handles `light`/`dark`/`system`; System reacts live to
  OS changes. `shared/backgrounds.js` defines 10 dark presets, 12 light presets, 8 legacy aliases,
  effects (`default`, `gradient`, `aurora`, `spotlight`, `mesh`, `grid`, `minimal`), positions,
  directions and defaults for all 25 page identities. `usePageBackground.js` maps the current
  account/device preference and theme to `data-bg*` attributes on the shell. The background renderer
  draws only the page backdrop; foreground surfaces/semantic/code tokens stay unchanged.
- **Security/sync limits:** password change/session revoke require the current password and
  invalidate other sessions via `sessionVersion`; notifications, email/push delivery, device
  inventory and account deletion are intentionally not enabled. No content is cached client-side;
  see [`docs/account-settings-and-backgrounds.md`](../docs/account-settings-and-backgrounds.md) and
  [`docs/architecture.md`](../docs/architecture.md).

---

## 14. Where to change what

| Goal | Files |
| --- | --- |
| Add a colour token | `src/styles/tokens.css` (semantic/component) or `themes/light.css` + `themes/dark.css` (global), then `tailwind.config.js` if it needs a utility |
| Change dark global palette | `src/styles/themes/palette.css` (`--dc-*` primitives) + `themes/dark.css`; update `tests/pageThemes.test.js` expectations |
| Change a light token | Do not change: light mode is frozen by `tests/fixtures/lightTheme.snapshot.json` and `tests/lightThemeFreeze.test.js` |
| Add a module colour mapping | `src/styles/learning/topics.css` + `src/config/modulePalette.js` |
| Add a topic family | `src/config/topics.js` + `src/styles/learning/topics.css` |
| Add/change a page identity | `src/config/pages.js` (route + palette intent) + `src/styles/pages/identities.css` + update page theme tests |
| Change radius/shadow/width scale | `tailwind.config.js` |
| Restyle rendered lessons | `src/styles/learning/prose.css` |
| Add/change syntax highlighting | `src/utilities/highlightCode.js` + `src/styles/learning/code.css` + `tests/highlightCode.test.js` |
| Add a page | `src/pages/…` + a route in `src/routes/AppRoutes.jsx` + a identity in `config/pages.js` + `tests/pages.test.js` |
| Add/update theme tests | `client/tests/` (plain `node --test tests/*.test.js`) |
| Add a learner nav item | `src/components/Sidebar.jsx` (and the mobile tab list in `src/layouts/AppShell.jsx`) |
| Add an admin nav item | `NAV_GROUPS` in `src/layouts/AdminShell.jsx` |
| Add an API call | The matching module in `src/api/` (`account.js` for private account routes), then `useApiResource` in the page |
| Change theme persistence | `src/utilities/themeStorage.js` + `src/context/ThemeContext.jsx` + the pre-paint script in `index.html` |
| Change account profile/settings screens | `src/pages/ProfilePage.jsx` + `src/pages/SettingsPage.jsx` + `src/components/profile/ProfileAvatar.jsx` + `src/components/AccountMenu.jsx` + `src/styles/components/settings.css` |
| Change preference defaults/validation | `shared/preferences.js` + `src/context/PreferencesContext.jsx` + `src/utilities/preferencesStorage.js` + server validator/tests |
| Change background presets/effects/defaults | `shared/backgrounds.js` + `src/utilities/usePageBackground.js` + background CSS sheets/palette + `tests/backgroundPalette.test.js` / e2e contrast test |
| Change account privacy/session behaviour | `docs/api.md` + `docs/database.md` + `docs/authentication-and-security.md` + server `account*` routes/tests + `src/api/account.js`/`AuthContext` |
| Change sidebar collapse persistence/layout | `src/utilities/sidebarStorage.js` + `src/layouts/AppShell.jsx` + `src/components/Sidebar.jsx` + `src/styles/layouts/shell.css` |
| Change resizable syllabus/index split panel | `src/components/ResizableSplit.jsx` + `src/utilities/resizableLayout.js` + `src/styles/learning/reader.css` + page usage in `src/pages/CoursesPage.jsx` / `src/pages/ModulePage.jsx` |

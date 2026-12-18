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
npm --prefix client run build    # production build into client/dist
npm --prefix client run preview  # http://127.0.0.1:4173
```

`vite.config.js` binds to loopback only and uses `strictPort: true`, so a occupied port
fails loudly instead of silently moving.

The API base URL comes from `VITE_API_URL` (for example `http://127.0.0.1:5000/api`).
If it is not set, the client defaults to `http://127.0.0.1:5000/api`.

---

## 3. Directory structure

```text
client/
├─ index.html                  # Vite entry + pre-paint theme script
├─ package.json
├─ postcss.config.js           # tailwindcss + autoprefixer
├─ tailwind.config.js          # design tokens mapped to CSS variables
├─ vite.config.js              # loopback host, strict ports
└─ src/
   ├─ main.jsx                 # ReactDOM root, BrowserRouter, global CSS import
   ├─ App.jsx                  # provider composition
   ├─ api/                     # Axios modules (one per resource group)
   │  ├─ client.js             # base URL, ApiError, interceptors
   │  ├─ lms.js                # public library reads
   │  ├─ content.js            # hybrid / file content endpoints
   │  ├─ auth.js               # owner login / session
   │  └─ admin.js              # owner-only admin operations
   ├─ config/                 # topics, module palette/icons, pages, statuses, difficulty
   │  ├─ topics.js            # 7 topic families (key, label, icon, order)
   │  ├─ modulePalette.js     # 12 module colours + keyword icon map
   │  ├─ pages.js             # route -> page identity (colour, icon, nav groups)
   │  ├─ statuses.js          # published / pending / draft / reference
   │  └─ difficulty.js        # easy / medium / hard pills
   ├─ components/
   │  ├─ ui/                  # shared primitives (TopicBadge, DifficultyBadge, IconButton, ToggleChip)
   │  ├─ admin/RowControls.jsx
   │  ├─ course/
   │  │  ├─ ArticleReader.jsx
   │  │  └─ CourseSyllabus.jsx
   │  ├─ learning/ContentStatusBadge.jsx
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
   │  ├─ ModuleTypeReader.jsx
   │  ├─ NoteEditor.jsx
   │  ├─ NotFoundBlock.jsx
   │  ├─ PageHeader.jsx
   │  ├─ ProgressBar.jsx
   │  ├─ PromptCard.jsx
   │  ├─ RequireOwner.jsx
   │  ├─ RichTextEditor.jsx
   │  ├─ Sidebar.jsx
   │  ├─ StudyControls.jsx
   │  ├─ ThemeToggle.jsx
   │  └─ TypeBadge.jsx
   ├─ context/                 # React context providers
   │  ├─ AuthContext.jsx
   │  ├─ SkillsContext.jsx
   │  ├─ StudyContext.jsx
   │  └─ ThemeContext.jsx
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
   │  └─ admin/
   │     ├─ AdminLoginPage.jsx
   │     ├─ AdminDashboardPage.jsx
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
   ├─ styles/
   │  ├─ index.css             # imports only (order below)
   │  ├─ tokens.css            # semantic, topic, syntax and component tokens
   │  ├─ base.css              # Tailwind layers + global element styles
   │  ├─ themes/
   │  │  ├─ palette.css        # L1–L4 / D1–D4 primitives + neutral anchors
   │  │  ├─ light.css          # global light theme tokens
   │  │  └─ dark.css           # global dark theme tokens
   │  ├─ pages/
   │  │  └─ identities.css     # [data-page] light/dark page environments
   │  ├─ layouts/
   │  │  └─ shell.css          # app shell, sidebar, mobile bars, auth, page header
   │  ├─ components/
   │  │  ├─ surfaces.css       # .surface-card, .section-label, .animate-rise
   │  │  └─ forms.css          # control boundaries + native accent colours
   │  ├─ learning/
   │  │  ├─ reader.css         # reader progress, TOC, syllabus links, .skeleton
   │  │  ├─ prose.css          # rendered lesson typography
   │  │  ├─ code.css           # code shell, copy button, syntax tokens
   │  │  └─ topics.css         # [data-topic] / [data-module] context mapping
   │  └─ admin/
   │     ├─ editor.css         # .tiptap editor styles
   │     └─ admin.css          # admin strip, admin lists, editor page surfaces
   └─ utilities/
      ├─ apiMessages.js        # user-facing error copy
      ├─ enhanceAnswer.js      # post-process rendered answers (code shells, tables)
      ├─ format.js            # dates, counts and labels
      ├─ highlightCode.js     # lazy highlight.js + sanitised span output
      ├─ moduleTypes.js       # five module type labels/hints
      ├─ themeStorage.js      # shared lms-theme read/write helpers
      └─ useApiResource.js    # loading / error / empty / data hook
```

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
| `*` | `NotFoundPage` | Learner 404 |

### Owner routes

| Path | Element | Notes |
| --- | --- | --- |
| `/admin/login` | `AdminLoginPage` | Public login screen |
| `/admin` | `AdminShell` behind `RequireOwner` | Dashboard |
| `/admin/content` | `ContentManagerPage` | File-course tracker |
| `/admin/skills` | `SkillsAdminPage` | DB CRUD |
| `/admin/modules` | `ModulesAdminPage` | DB CRUD |
| `/admin/questions` | `QuestionsAdminPage` | DB CRUD |
| `/admin/questions/new` | `QuestionEditorPage` (lazy) | TipTap editor |
| `/admin/questions/:questionId/edit` | `QuestionEditorPage` (lazy) | TipTap editor |
| `/admin/import` | `AdminImportPage` | JSON / Markdown / text import |
| `/admin/backup` | `AdminBackupPage` | Export / validate / restore |
| `/admin/*` | `NotFoundBlock` | Admin 404 |

The TipTap editor is the only lazy route (`React.lazy` + `Suspense`) so the learner
bundle does not pay for the ~500 kB editor.

---

## 5. Layout system

### `AppShell` (learner)

- Fixed left sidebar `w-64` from the `lg` breakpoint up; content offset with `lg:pl-64`.
- Below `lg`: sticky 14-unit header with menu button, logo, search shortcut and compact
  theme toggle.
- Mobile navigation is an overlay drawer (`w-72`, `max-w-[85vw]`), closed by backdrop,
  Escape or route change; body scroll is locked while open.
- Includes the skip link (`#main-content`), a focus-managed `<main>` (`tabIndex={-1}`)
  that receives focus on navigation, and a small footer.
- Content container: `mx-auto w-full max-w-7xl` with responsive padding
  `px-4 py-6 sm:px-6 sm:py-8 lg:px-8`.

### `AdminShell` (owner)

- Same responsive shell pattern, but the sidebar groups admin destinations:
  **Overview** (Dashboard), **Code content** (Content Manager),
  **Database library** (Skills, Modules, Questions), **Data** (Import, Backup).
- Only implemented screens are listed ("no dead admin links").
- Sidebar footer shows the signed-in owner, a "View as learner" link, logout and the
  full theme toggle.
- Footer reminds that admin writes go straight to local MongoDB and file content is
  edited on disk under `server/content/courses`.

---

## 6. Providers and data flow

`src/App.jsx` nests providers in this order:

```text
ThemeProvider
└─ AuthProvider
   └─ StudyProvider
      └─ SkillsProvider
         └─ AppRoutes
```

| Provider | Responsibility |
| --- | --- |
| `ThemeContext` | `light` / `dark` state, `toggleTheme`, persistence and the `dark` class on `<html>` |
| `AuthContext` | Owner session (`/auth/me`, login, logout) and the `lms:unauthorized` event |
| `StudyContext` | Progress, favourites, notes and revision state for the signed-in owner |
| `SkillsContext` | Shared skill/module summary data for navigation and pages |

Data fetching in pages goes through `useApiResource` (loading / error / empty / data)
and the `api/*` modules; components never call `fetch` directly.

---

## 7. API layer

`src/api/client.js` is the single place the API base URL is resolved.

- `VITE_API_URL` is trimmed of trailing slashes; fallback is `http://127.0.0.1:5000/api`.
- **Loopback alignment:** if the page is open on `localhost` but the API URL uses
  `127.0.0.1` (or vice versa), the host is rewritten to match the page. The session
  cookie is host-only and `SameSite=Lax`, so mixing the two spellings would silently
  drop the cookie.
- Axios instance: `withCredentials: true`, 15 s timeout, JSON `Accept` header.
- Response interceptor normalises failures into `ApiError { message, status, code, details }`
  and emits `lms:unauthorized` on protected 401s (except the auth probes themselves).
- Network and timeout failures get explicit, actionable messages.

---

## 8. Shared UI components

| Component | Role |
| --- | --- |
| `Button` | Variant (`primary`, `module`, `secondary`, `ghost`, `danger`, `danger-outline`) and size (`sm`, `md`) classes |
| `IconButton` | Square icon-only button with a required accessible label/tooltip |
| `ToggleChip` | Filter pill that fills with the current context colour when active |
| `Badge` | Rounded pill with `neutral`, `accent`, `success`, `danger` tones |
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
| `StudyControls` / `NoteEditor` | Done, favourite, notes and revision controls |
| `ExportMenu` | PDF / Word / PowerPoint download menu |
| `PromptCard` | Prompt preview, tags, expand/collapse, exact copy |
| `ConfirmDialog` | Destructive-action confirmation |
| `RequireOwner` | Route guard for `/admin` |
| `ThemeToggle` | Full or compact light/dark switch |
| `Sidebar` | Learner navigation |
| `ApiStatus` | API / database health indicator |

---

## 9. CSS architecture

### 9.1 Pipeline

```text
src/styles/index.css        (imports only)
   ├─ themes/palette.css    → L1–L4 / D1–D4 primitives + neutral anchors
   ├─ themes/light.css      → global light theme tokens
   ├─ themes/dark.css       → global dark theme tokens
   ├─ tokens.css            → semantic, topic, syntax and component tokens
   ├─ base.css              → @tailwind base / components / utilities
   │                          + @layer base global element styles
   ├─ pages/identities.css   → [data-page] light + dark page environments
   ├─ layouts/shell.css     → app shell, sidebar, mobile header/nav, auth, PageHeader
   ├─ components/surfaces.css → @layer components: cards, labels, rise animation
   ├─ components/forms.css  → control-boundary colours + native accent colours
   ├─ learning/reader.css   → @layer components: progress, TOC, syllabus, .skeleton
   ├─ learning/prose.css    → .prose-answer lesson typography
   ├─ learning/code.css     → code shell, copy button, syntax tokens
   ├─ learning/topics.css   → [data-topic] / [data-module] context mapping
   ├─ admin/editor.css      → @layer components: .tiptap editor styles
   └─ admin/admin.css       → admin strip, admin list rows and editor surfaces
```

Import order matters: primitive palette → global light/dark → semantic tokens → base
→ page identities → shell → components → learning → admin. Component classes sit
inside `@layer components` so Tailwind utility classes always override them.

Vite inlines the imports before PostCSS runs, so the single `@tailwind`
directive set in `base.css` still covers every file.

- `postcss.config.js` enables `tailwindcss` and `autoprefixer`.
- `tailwind.config.js` scans `index.html` and `src/**/*.{js,jsx}`.
- Dark mode is **class-based** (`darkMode: 'class'`), toggled on `<html>`.
- The whole app ships one CSS file; the production build outputs a single hashed
  `dist/assets/index-*.css`.

### 9.2 Design-token system

The colour system has **five layers**, each with one job:

1. **Primitives** (`themes/palette.css`) — the supplied families `L1–L4` and `D1–D4`
   plus neutral anchors derived from their hue. Raw values only; never used directly by
   components.
2. **Global theme** (`themes/light.css`, `themes/dark.css`) — app background, card
   surface, secondary surface, border, control boundary, text, muted text, brand accent
   and semantic status tones for each theme.
3. **Page identity** (`pages/identities.css`) — `--pg-*` values per `[data-page]` route
   for light and dark. This is the only layer that changes when the route changes.
4. **Semantic** (`tokens.css`) — code surfaces, topic/module families, status,
   difficulty, callouts and syntax highlighting. These never depend on the current page.
5. **Component** (`tokens.css` + component sheets) — only genuinely shared component
   values such as `--border-control`, `--pg-line-alpha`, `--ctx-line-alpha`, editor
   selection and code-copy translucency.

Colours are declared as **space-separated RGB triplets**, then mapped into Tailwind so
both themes share one set of utility class names:

```css
/* themes/palette.css */
--l2: 83 168 182;

/* themes/light.css */
--bg: var(--l-paper);
--accent: 13 116 105;

/* pages/identities.css */
[data-page='home'] { --pg-bg: 234 244 246; }
.dark [data-page='home'] { --pg-bg: 24 40 74; }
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
| `bg-bg` | `--bg` | `247 250 252` → `#F7FAFC` | `17 29 55` → `#111D37` | App fallback background |
| `bg-surface` | `--surface` | `252 254 255` → `#FCFEFF` | `31 52 96` → `#1F3460` | Cards, dialogs, elevated panels |
| `bg-surface-2` | `--surface-2` | `238 244 248` → `#EEF4F8` | `40 62 109` → `#283E6D` | Hover, stripes, inline code, tracks |
| `border-line` | `--border` | `205 219 228` → `#CDDBE4` | `62 87 139` → `#3E578B` | Decorative borders, dividers |
| `border-control` | `--border-control` | `115 133 153` → `#738599` | `133 151 183` → `#8597B7` | Inputs, selects, textareas, outlined buttons |
| `text-ink` | `--text` | `15 23 42` → `#0F172A` | `239 240 244` → `#EFF0F4` | Primary text |
| `text-muted` | `--muted` | `78 93 112` → `#4E5D70` | `173 186 210` → `#ADBAD2` | Secondary text |
| `accent` | `--accent` | `13 116 105` → `#0D7469` | `45 212 191` → `#2DD4BF` | Primary actions, links, focus |
| `accent-soft` | `--accent-soft` | `232 248 244` → `#E8F8F4` | `11 58 55` → `#0B3A37` | Tinted brand backgrounds |
| `danger` | `--danger` | `185 28 28` → `#B91C1C` | `252 165 165` → `#FCA5A5` | Destructive actions, errors |
| `success` | `--success` | `22 101 52` → `#166534` | `74 222 128` → `#4ADE80` | Success states, published, done |
| `warning` | `--warning` | `146 64 14` → `#92400E` | `251 191 36` → `#FBBF24` | Warnings, draft status, stale previews |
| `warning-soft` | `--warning-soft` | `255 251 235` → `#FFFBEB` | `56 42 7` → `#382A07` | Warning banner surface |
| `favorite` | `--favorite` | `146 64 14` → `#92400E` | `251 191 36` → `#FBBF24` | Favourite stars and active controls |
| `on-accent` | `--on-accent` | `255 255 255` → `#FFFFFF` | `9 19 36` → `#091324` | Text/icon on solid `accent` fills |
| `on-danger` | `--on-danger` | `255 255 255` → `#FFFFFF` | `9 19 36` → `#091324` | Text/icon on solid `danger` fills |
| `overlay` | `--overlay` | `15 23 42` → `#0F172A` | `9 18 38` → `#091226` | Modal and drawer backdrops (`/45`, `/50`) |

**Contrast notes:** the automated theme test computes WCAG contrast from the actual
RGB tokens, including alpha blends for translucent surfaces and text. Body text is
checked at **7:1**, normal text and semantic tones at **4.5:1**, and control boundaries,
focus/identity marks and other non-text UI at **3:1**. Dark `on-accent` and `on-danger`
use deep navy ink because white on the dark-mode fills fails contrast. `warning` is also
the source of `--status-draft` and `--diff-medium`.

#### CSS-only tokens (not exposed to Tailwind)

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--code-bg` | `15 23 42` → `#0F172A` | `6 12 18` → `#060C12` | Code block background (always dark) |
| `--code-text` | `226 232 240` → `#E2E8F0` | `226 232 240` → `#E2E8F0` | Code text and copy button label |
| `--code-muted` | `148 163 184` → `#94A3B8` | `130 150 166` → `#8296A6` | Language label |
| `--code-success` | `134 239 172` → `#86EFAC` | `134 239 172` → `#86EFAC` | Code copy success state |
| `--code-copy-bg` / `--code-copy-border` | white at 0.08 / 0.18 | white at 0.08 / 0.18 | Copy button idle |
| `--code-copy-bg-hover` / `--code-copy-border-hover` | white at 0.16 / 0.35 | white at 0.16 / 0.35 | Copy button hover |
| `--atmosphere` | `121 194 208` → `#79C2D0` (L3) | `65 95 157` → `#415F9D` (D3) | Fallback `body` radial gradient (page shells replace it) |
| `--shadow-color` | `15 23 42` → `#0F172A` | `8 16 33` → `#081021` | `shadow-card`, `shadow-lift`, code shadow |
| `--pg-line-alpha` / `--ctx-line-alpha` | `0.42` / `0.35` | `0.55` / `0.45` | Identity/context border opacity |

#### Colour rules

- No hex or RGB literals in JSX (`*.jsx`) and no colour literals in hand-written CSS outside the
  token layers (`themes/palette.css`, `themes/light.css`, `themes/dark.css`,
  `tokens.css`, `pages/identities.css`). Every colour is a space-separated RGB triplet,
  so Tailwind opacity modifiers (`bg-surface/95`, `text-ink/80`, `border-danger/30`)
  work identically in both themes.
- Primary buttons use `bg-accent text-on-accent`; destructive buttons use
  `bg-danger text-on-danger`. Backdrops use `bg-overlay/45` or `bg-overlay/50`.
- Brand teal (`accent`) owns actions, links and focus rings; page environments are identity only;
  `danger`, `success`, `warning` and `favorite` are never recoloured by the page identity.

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

A `[data-topic]` or `[data-module]` wrapper re-points three context tokens: `--ctx`, `--ctx-soft` and
`--ctx-line`. Components only use those (through `ctx`, `ctx-soft`, `ctx-line`, `.ctx-text`, `.ctx-bg`,
`.ctx-border` or `.ctx-strip`) and never a literal colour.

#### Page palette

Each route has one page identity, applied by its layout as a single `data-page`
attribute. `src/config/pages.js` owns the route map and palette intent;
`src/styles/pages/identities.css` owns the exact light and dark RGB values. A page never
checks the route or chooses a colour in a component.

| Area | Pages | Light intent | Dark intent |
| --- | --- | --- | --- |
| Learner | Home | L2 / L4 | D4 foundation + D3 elevation |
|  | Courses | L1 / L4 | D4 + D3 |
|  | Search | L2 / L4 | D4 + D3 |
|  | Prompts | L2 / L3 | D4 + D3 |
|  | Favorites | L3 / L4 | Deep navy, separated cards |
|  | Revision | L1 / L2 (low saturation) | Focused navy |
|  | Sign in | L1 / L2 gradient | Balanced navy gradient |
|  | Skill | L2 / L3 | Lighter navy |
|  | Module | L1 / L3 | Layered navy |
|  | Question | L1 / L4 | Deep soft navy |
|  | Lesson reader | L2 / L4, near-neutral reading area | Deep soft navy |
| Admin / studio | Dashboard | L1 / L4 | Structured deep navy |
|  | Content Manager | L2 / L4 | Layered navy rows |
|  | Skills | L1 / L3 | Controlled admin variation |
|  | Modules | L2 / L3 | Layered navy |
|  | Questions | L1 / L4 | Structured navy |
|  | Question editor | L1 / L4, minimal decoration | Minimal navy |
|  | Import | L2 / L4 | Subtle variation |
|  | Backup | L1 / L4 | Subtle variation |
|  | API status | L2 / L3 | Subtle variation (status colours preserved) |
|  | Not found | L1 / L4 | Muted navy |

Every identity defines the page environment tokens `--pg-bg`, `--pg-bg-2`,
`--pg-grad-start`, `--pg-grad-end`, `--pg-header-bg`, `--pg-soft`, `--pg-section`,
`--pg-sidebar-bg`, `--pg-hover`, `--pg-border`, `--pg-line`, `--pg` and `--pg-ink`
(plus `--pg-line-alpha` at the root). The shell uses them for its full-page background,
header, sidebar/drawer, navigation, footer and page borders.

Brand teal still owns primary buttons, links and focus rings; module colours still win
inside lessons; semantic status/difficulty colours are never replaced. Code blocks keep
their own always-dark surfaces and VS Code-style syntax colours in both themes.

#### Status, difficulty, callout and syntax tokens

Status and difficulty tones alias the semantic base tokens so they can never drift:

| Group | Tokens |
| --- | --- |
| Status | `--status-published` = `--success`, `--status-pending` = `--muted`, `--status-draft` = `--warning`, `--status-reference` (slate) |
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
- `:focus-visible`: 2 px `accent` outline with 2 px offset and 6 px radius.
- `::selection`: `accent` at 25 %.
- Scrollbars: thin, `border`-coloured thumb, rounded; hover uses `muted` at 50 %.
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
   `localStorage['lms-theme']`, accepts only `light`/`dark`, otherwise falls back to
   `prefers-color-scheme`, toggles `dark` on `<html>` and sets `color-scheme`.
2. `ThemeContext` uses `utilities/themeStorage.js` for the same key and preference
   order, toggles the class on `document.documentElement`, updates `color-scheme` and
   persists the choice. Invalid or unavailable storage never locks the theme.
3. `ThemeToggle` exposes a labelled button (full-width in sidebars, compact icon in
   headers).

Because the pre-paint script already applied the theme, there is no flash of the wrong
theme on load.

### 9.9 Motion and accessibility

- One keyframe animation (`rise-in`) plus Tailwind's `animate-pulse`/`animate-spin`.
- Every animation is disabled/truncated under `prefers-reduced-motion`.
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
| (base) | 0 px+ | Single column, mobile header, drawer navigation; browser checks cover 320, 360, 390, 768, 1024, 1366, 1440 and 1920 px in both themes |
| `sm` | 640 px | Larger page padding, headers switch from stacked to inline |
| `md` | 768 px | Wider grids and tables |
| `lg` | 1024 px | Fixed 256 px sidebar appears; mobile header/drawer disappear; content padded left |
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

## 12. Where to change what

| Goal | Files |
| --- | --- |
| Add a colour token | `src/styles/tokens.css` (semantic/component) or `themes/light.css` + `themes/dark.css` (global), then `tailwind.config.js` if it needs a utility |
| Change light/dark palette | `src/styles/themes/palette.css` (supplied primitives) and `themes/light.css` / `themes/dark.css` |
| Add a module colour mapping | `src/styles/learning/topics.css` + `src/config/modulePalette.js` |
| Add a topic family | `src/config/topics.js` + `src/styles/learning/topics.css` |
| Add/change a page identity | `src/config/pages.js` (route + palette intent) + `src/styles/pages/identities.css` |
| Change radius/shadow/width scale | `tailwind.config.js` |
| Restyle rendered lessons | `src/styles/learning/prose.css` |
| Add a page | `src/pages/…` + a route in `src/routes/AppRoutes.jsx` + a identity in `config/pages.js` |
| Add a learner nav item | `src/components/Sidebar.jsx` (and the mobile tab list in `src/layouts/AppShell.jsx`) |
| Add an admin nav item | `NAV_GROUPS` in `src/layouts/AdminShell.jsx` |
| Add an API call | The matching module in `src/api/`, then `useApiResource` in the page |
| Change theme persistence | `src/utilities/themeStorage.js` + `src/context/ThemeContext.jsx` + the pre-paint script in `index.html` |

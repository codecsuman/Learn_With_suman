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
| Styling | Tailwind CSS 3 + a global stylesheet split into six imported files (`src/styles/`) |
| HTTP | Axios (`src/api/client.js`) |
| Icons | `lucide-react` |
| Rich text | TipTap 2 (admin editor only, lazy-loaded) |
| Markdown → HTML | `marked` (imports / paste preview) |
| Sanitising | Server-side; `dompurify` is available on the client for rendered content |
| Fonts | System/self-hosted stacks declared in Tailwind (no font download at runtime) |

There are **no CSS modules, styled-components or per-component stylesheets**. Every
component is styled with Tailwind utility classes; shared visual patterns live in
`src/styles/*.css` as small semantic classes.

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
   │  ├─ index.css             # imports only
   │  ├─ tokens.css            # every colour token, light and dark
   │  ├─ base.css              # Tailwind layers + global element styles
   │  ├─ components.css        # shared surfaces, reader chrome, TipTap editor
   │  ├─ prose.css             # rendered lesson typography
   │  ├─ code.css              # code shell, copy button, syntax tokens
   │  ├─ topics.css            # [data-topic] / [data-module] context mapping
   │  └─ pages.css             # page-wise pastel palette + [data-page] mapping
   └─ utilities/
      ├─ apiMessages.js        # user-facing error copy
      ├─ enhanceAnswer.js      # post-process rendered answers (code shells, tables)
      ├─ format.js            # dates, counts and labels
      ├─ moduleTypes.js       # five module type labels/hints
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
   ├─ tokens.css            → :root / .dark design tokens (RGB triplets)
   ├─ base.css              → @tailwind base / components / utilities
   │                          + @layer base global element styles
   ├─ components.css        → shared surfaces, reader chrome, TipTap editor
   ├─ prose.css             → .prose-answer lesson typography
   ├─ code.css              → code shell, copy button, syntax tokens
   ├─ topics.css            → [data-topic] / [data-module] context mapping
   └─ pages.css             → page-wise pastel palette + [data-page] mapping
```

Vite inlines the imports before PostCSS runs, so the single `@tailwind`
directive set in `base.css` still covers every file.

- `postcss.config.js` enables `tailwindcss` and `autoprefixer`.
- `tailwind.config.js` scans `index.html` and `src/**/*.{js,jsx}`.
- Dark mode is **class-based** (`darkMode: 'class'`), toggled on `<html>`.
- The whole app ships one CSS file; the production build outputs a single hashed
  `dist/assets/index-*.css` (≈38 kB / ≈8 kB gzip at the time of writing).

### 9.2 Design-token system

Colours are declared once as **space-separated RGB triplets** in `tokens.css` (page identities live in `pages.css`), then
mapped into Tailwind so both themes share one set of utility class names:

```css
:root {
  --bg: 246 247 251;
  /* ... */
}

.dark {
  --bg: 8 14 20;
  /* ... */
}
```

```js
// tailwind.config.js
colors: {
  bg: 'rgb(var(--bg) / <alpha-value>)',
  // ...
}
```

The `<alpha-value>` placeholder is what makes opacity modifiers such as
`bg-surface/95`, `border-accent/30` or `text-ink/80` work.

### 9.3 Colour palette

#### Theme tokens

| Tailwind class | CSS variable | Light RGB → hex | Dark RGB → hex | Typical use |
| --- | --- | --- | --- | --- |
| `bg-bg` | `--bg` | `246 247 251` → `#F6F7FB` | `8 14 20` → `#080E14` | Page background |
| `bg-surface` | `--surface` | `255 255 255` → `#FFFFFF` | `15 24 32` → `#0F1820` | Cards, sidebar, header |
| `bg-surface-2` | `--surface-2` | `241 244 249` → `#F1F4F9` | `24 37 48` → `#182530` | Hover, stripes, inline code |
| `border-line` | `--border` | `224 230 238` → `#E0E6EE` | `36 53 66` → `#243542` | Borders, dividers, scrollbar |
| `text-ink` | `--text` | `15 23 42` → `#0F172A` | `228 238 244` → `#E4EEF4` | Primary text |
| `text-muted` | `--muted` | `96 112 134` → `#607086` | `145 166 180` → `#91A6B4` | Secondary text |
| `accent` | `--accent` | `13 116 105` → `#0D7469` | `45 212 191` → `#2DD4BF` | Primary actions, links, focus |
| `accent-soft` | `--accent-soft` | `232 248 244` → `#E8F8F4` | `11 58 55` → `#0B3A37` | Tinted backgrounds |
| `danger` | `--danger` | `220 38 38` → `#DC2626` | `248 113 113` → `#F87171` | Destructive actions |
| `success` | `--success` | `22 163 74` → `#16A34A` | `74 222 128` → `#4ADE80` | Success states |

#### Code tokens (CSS-only, not exposed to Tailwind)

| Variable | Light | Dark | Use |
| --- | --- | --- | --- |
| `--code-bg` | `15 23 42` → `#0F172A` | `6 12 18` → `#060C12` | Code block background (always dark) |
| `--code-text` | `226 232 240` → `#E2E8F0` | `226 232 240` → `#E2E8F0` | Code text |
| `--code-muted` | `148 163 184` → `#94A3B8` | `130 150 166` → `#8296A6` | Language label, copy button |

#### Hardcoded accents outside the token set

These are deliberately literal and appear in a few places:

| Location | Value | Why |
| --- | --- | --- |
| `body` background gradient | `accent` at 7 % + amber `rgb(245 158 11)` at 5 % | Subtle page atmosphere |
| Card shadows (`tailwind.config.js`) | `rgb(15 23 42 / …)` | Neutral slate shadow |
| Code block shadow | `rgb(2 6 23 / 0.8)` | Depth under dark code |
| Code copy button | white 8 % background, white 18 % border; hover 16 % / 35 % | Readable on dark code |
| Code copy success | `rgb(134 239 172)` | Copied confirmation |
| Reader progress fill | gradient `accent` → `rgb(20 184 166)` | Reading progress |
| Mobile drawer backdrop | `bg-slate-950/45` | Dimmed overlay |
| `ContentStatusBadge` draft | `orange-100/800`, dark `orange-950/200` | Status distinction |
| `ContentStatusBadge` published | `blue-100/800`, dark `blue-950/200` | Status distinction |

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

Each route has one pastel identity, applied by the layout as a `data-page` attribute (route map in
`src/config/pages.js`, values in `src/styles/pages.css`). Learner pages: Home teal, Courses violet,
Search blue, Prompts fuchsia, Favorites amber, Revision orange, Progress emerald, Practice rose, Sign in
indigo. Studio: Content Manager cyan, Question editor pink, Import gold. Admin: Dashboard indigo, Skills
lime, Modules/Questions sky, Backup stone, API status mint, Not found stone.

Four tokens per page: `--pg` (solid), `--pg-soft` (pastel background), `--pg-line` (border) and `--pg-ink`
(text on pastel). Brand teal still owns primary buttons, links and focus rings; module colours still win
inside lessons; semantic status/difficulty colours are never replaced.

#### Status, difficulty, callout and syntax tokens

| Group | Tokens |
| --- | --- |
| Status | `--status-published` (green), `--status-pending` (grey), `--status-draft` (amber), `--status-reference` (slate) |
| Difficulty | `--diff-easy` (green), `--diff-medium` (amber), `--diff-hard` (red) |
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
| `shadow-card` | `0 1px 2px rgb(15 23 42 / 0.04), 0 6px 20px -14px rgb(15 23 42 / 0.14)` |
| `shadow-lift` | `0 18px 40px -24px rgb(15 23 42 / 0.35)` |
| `max-w-prose` | `74ch` |
| `max-w-reader` | `78ch` |

Other radii are contextual: `rounded-lg` (0.5rem) for buttons/inputs,
`12px` for code blocks, `10px` for tables and images, `6px` for focus rings and
inline code, `rounded-full` for badges and progress bars.

### 9.6 Global base styles (`@layer base`)

- `html`: `text-size-adjust: 100%`, smooth scrolling.
- `body`: `bg-bg text-ink antialiased`, sans font, fixed radial-gradient background,
  minimum height `100vh`.
- `:focus-visible`: 2 px `accent` outline with 2 px offset and 6 px radius.
- `::selection`: `accent` at 25 %.
- Scrollbars: thin, `border`-coloured thumb, rounded; hover uses `muted` at 50 %.
- `prefers-reduced-motion`: all animations/transitions reduced to `0.01ms` and smooth
  scrolling disabled.
- `input[type='search']`: browser clear/decoration buttons hidden (the app draws its own).

### 9.7 Reusable component classes

| Class | Purpose |
| --- | --- |
| `.skip-link` | Off-screen "Skip to content" link; slides in on focus |
| `.surface-card` | 1 px `--border`, 1 rem radius, `--surface` background, `shadow-card` |
| `.surface-card-hover` | 160 ms border/shadow/transform transition; hover lifts 2 px with accent border and `shadow-lift` |
| `.section-label` | 0.7 rem bold uppercase tracked label in `--muted` |
| `.animate-rise` | 320 ms `rise-in` (opacity + 6 px translate) |
| `.prose-answer` | Full lesson typography: headings, lists, links, blockquotes, code, tables, images, rules |
| `.table-scroll` | Horizontal scroll wrapper for wide tables |
| `.code-shell` | Relative wrapper around a code block |
| `.code-lang` | Absolute language label in the top-left of a code block |
| `.code-copy` | Absolute Copy button in the top-right; `[data-state='copied']` turns green |
| `.reader-progress-track` / `.reader-progress-fill` | 3 px reading-progress bar with accent gradient |
| `.toc-link` | Indented table-of-contents link with left border and depth-3 variant |
| `.syllabus-link` | Rounded syllabus row; hover uses `--surface-2`; `[aria-current='page']` uses `accent-soft`/`accent` |
| `.skeleton` | Pulsing `surface-2` placeholder (disabled under reduced motion) |
| `.tiptap` | Editor typography reusing `.prose-answer`; removes the reader width cap, adds placeholder, table and cell-selection styles |

Answer rendering is sanitised on the server before it reaches the client; the CSS only
styles the resulting markup.

### 9.8 Theme switching

1. `index.html` runs a tiny inline script **before first paint**: it reads
   `localStorage['lms-theme']`, falls back to `prefers-color-scheme`, adds `dark` to
   `<html>` and sets `color-scheme`.
2. `ThemeContext` keeps the same value in React state, toggles the class on
   `document.documentElement`, updates `color-scheme` and persists the choice.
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
- Colour contrast relies on the light/dark token pairs rather than ad-hoc colours.

---

## 10. Responsive behaviour

Tailwind's default breakpoints apply:

| Breakpoint | Width | What changes |
| --- | --- | --- |
| (base) | 0 px+ | Single column, mobile header, drawer navigation; layout verified down to 360 px |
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
| Add a colour token | `src/styles/tokens.css` (`:root` + `.dark`) and `tailwind.config.js` |
| Change light/dark palette | `src/styles/tokens.css` only |
| Add a module colour mapping | `src/styles/topics.css` + `src/config/modulePalette.js` |
| Add a topic family | `src/config/topics.js` + `src/styles/topics.css` |
| Add/change a page colour | `src/config/pages.js` + `src/styles/pages.css` |
| Change radius/shadow/width scale | `tailwind.config.js` |
| Restyle rendered lessons | `src/styles/prose.css` |
| Add a page | `src/pages/…` + a route in `src/routes/AppRoutes.jsx` |
| Add a learner nav item | `src/components/Sidebar.jsx` |
| Add an admin nav item | `NAV_GROUPS` in `src/layouts/AdminShell.jsx` |
| Add an API call | The matching module in `src/api/`, then `useApiResource` in the page |
| Change theme persistence | `src/context/ThemeContext.jsx` + the pre-paint script in `index.html` |

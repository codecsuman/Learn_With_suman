# Admin Studio — README

This document covers the owner/admin screens of **Learn With Suman**:

- the colour layers and how an admin route gets its page environment (including the
  independent background renderer, System theme mode and personal preference attributes),
- the structure of `AdminShell` and the admin screens (including owner profile/settings),
- the classes and accessibility rules used there.

Related docs:

- Learner pages → [`../README.md`](../README.md)
- Full frontend architecture → [`../../../README.md`](../../../README.md)
- Design system → [`../../../../docs/design.md`](../../../../docs/design.md)

---

## 1. Colour logic

Admin colours are layered. Each layer has one job and must not leak into another.

| Layer | Tokens | Owner | Used for |
| --- | --- | --- | --- |
| 1. Primitives | `--l1`–`--l4`, reference `--d1`–`--d4`, `--l-*` neutral anchors, `--dc-*` dark charcoal/text/accent/semantic/code primitives, `--dk-*` page families and admin foundation | `styles/themes/palette.css` | Raw supplied and dark palette values; never referenced by components directly. The D-series is kept for reference only and is no longer a dark foundation. |
| 2. Global theme | `--bg`, `--surface`, `--surface-2`, `--surface-hover`, `--surface-sidebar`, `--border`, `--divider`, `--border-control`, `--text`, `--heading`, `--text-secondary`, `--muted`, `--placeholder`, `--text-disabled`, `--accent`, `--accent-hover`, `--accent-pressed`, `--accent-soft`, `--on-accent`, `--accent-disabled`, `--accent-disabled-text`, `--focus-ring`, `--danger`, `--danger-soft`, `--danger-hover`, `--danger-pressed`, `--on-danger`, `--success`, `--success-soft`, `--warning`, `--warning-soft`, `--info`, `--info-soft`, `--favorite`, `--overlay` | `styles/themes/light.css` + `dark.css` | App surfaces, readable text roles, brand accent states, semantic status. Light mode is unchanged and frozen by a snapshot test. |
| 3. Page identity | `--pg-bg`, `--pg-bg-2`, `--pg-grad-start/end`, `--pg-header-bg`, `--pg-soft`, `--pg-section`, `--pg-sidebar-bg`, `--pg-hover`, `--pg-border`, `--pg-line`, `--pg`, `--pg-ink`, `--pg-card`, `--pg-surface`, `--pg-input` | `styles/pages/identities.css` | The current admin/studio page environment; dark blocks declare 16 tokens via `var(--dk-* \| --dc-*)` |
| 4. Semantic | `--status-*`, `--diff-*`, `--topic-*`, `--callout-*`, `--syn-*`, code surfaces | `styles/tokens.css` | Published/draft/pending, difficulty, learning topics, callouts, syntax. Dark code/syntax maps to `--dc-*` and never depends on the page. |
| 5. Component | `--pg-line-alpha`, `--ctx-line-alpha`, editor selection, code-copy alpha | `styles/tokens.css` + component sheets | Only values that genuinely belong to a shared component |
| Background renderer (independent) | `--bg-*`/`--page-bg-*` backdrop primitives/roles/effects | `themes/background-palette.css`, `pages/background-presets.css`, `pages/background-defaults.css`, `layouts/background-effects.css` | Page backdrop only (presets/effects/defaults per theme/page); never card, dialog, semantic or code colours. `shared/backgrounds.js` owns identifiers/defaults. |
| Preferences | root `data-font-size`, `data-reading-*`, `data-density`, `data-animations`, `data-decorations` attributes | `components/settings.css` + `PreferencesContext`/`ThemeContext` | Personal typography, reading sizing, workspace density, optional motion/decorations and System mode resolution; `prefers-reduced-motion` always wins. |

### 1.1 How a page gets its environment

1. `config/pages.js` defines each identity in `PAGES`:
   `{ key, label, icon, theme: { light, dark }, admin?, studio? }`.
   `theme.light` records the L-family intent; `theme.dark` records the charcoal
   foundation, layered elevation and depth label.
2. `ROUTE_PAGES` maps URL patterns to keys. First match wins:
   - `/profile` → `profile`; `/settings/:section?` → `settings`;
   - `/admin/profile` → `admin-profile`; `/admin/settings/:section?` → `admin-settings`;
   - `/admin/login` → `sign-in` (outside `AdminShell`);
   - `/admin/questions/new` and `/admin/questions/:id/edit` → `question-editor`;
   - `/admin/learners` uses the `admin-dashboard` identity (the dashboard palette family);
   - every other admin path is exact (`/admin`, `/admin/content`, `/admin/skills`, …);
   - unknown `/admin/*` paths → `not-found`.
   `config/pages.js` has **25 identities** total; `shared/backgrounds.js` defines the
   background-preset/default registry for those keys (no colour literals).
3. `AdminShell` calls `pageForPath(location.pathname)` **once** and sets
   `data-page={page.key}` on its root `.app-shell` element. `AdminLoginPage` sets
   `data-page="sign-in"` on its `.auth-page` root because it has no shell.
4. `styles/pages/identities.css` provides the unchanged light block (13 raw triplets;
   root fallbacks supply `--pg-card`/`--pg-surface`/`--pg-input`) and a complete `.dark`
   block (16 `--pg*` roles referencing `--dk-*`/`--dc-*` primitives) for every identity.
   A dark-only bridge at the end of the file re-points `--bg`, `--surface`,
   `--surface-2`, `--surface-hover`, `--surface-sidebar`, `--divider` and `--border` to
   the active page's tokens; light mode never matches `.dark`. The shell, sidebar,
   drawer, mobile bar, footer, mode strip and page header inherit those tokens.
5. Pages and components never check the route or choose a page colour.

### 1.2 Admin and studio page intents

Light entries name the supplied L-families. Dark admin/studio entries share one charcoal
foundation: background `#121316`, sidebar/header/drawer/input `#17191D`, card `#1D1F24`,
elevated `#24272D`, hover `#272A31`, border `#3A3E46`. Only the identity colour varies.
The standalone sign-in page uses its own charcoal gradient family (`#0E1516` →
`#17130E`, card `#182325`, identity `#5CD6C8`). Raw dark values live in
`styles/themes/palette.css`; `styles/pages/identities.css` only references them via
`var(--dk-admin-* | --dk-*-id | --dc-*)`.

| Page key | Routes | Light intent | Dark palette / identity |
| --- | --- | --- | --- |
| `sign-in` | `/admin/login` | L1 / L2 gradient, separated card | Charcoal sign-in family `#0E1516 → #17130E`, identity `#5CD6C8` |
| `admin-dashboard` | `/admin`, `/admin/learners` | L1 / L4 | Shared admin foundation · `#8FB4D9` |
| `admin-profile` | `/admin/profile` | L1 / L4 | Shared admin foundation · `#8FB4D9` (dashboard family; new identity reuses frozen light roles) |
| `admin-settings` | `/admin/settings/:section?` | L2 / L3 | Shared admin foundation · `#7ED0C4` (API family; new identity reuses frozen light roles) |
| `admin-content` | `/admin/content` | L2 / L4 | Shared admin foundation · `#7CC7C9` |
| `admin-skills` | `/admin/skills` | L1 / L3 | Shared admin foundation · `#A9C98F` |
| `admin-modules` | `/admin/modules` | L2 / L3 | Shared admin foundation · `#D9A87C` |
| `admin-questions` | `/admin/questions` | L1 / L4 | Shared admin foundation · `#C9A9D9` |
| `question-editor` | `/admin/questions/new`, `/admin/questions/:id/edit` | L1 / L4, minimal decoration | Shared admin foundation · `#B8BEC8` |
| `admin-import` | `/admin/import` | L2 / L4 | Shared admin foundation · `#86C9BF` |
| `admin-backup` | `/admin/backup` | L1 / L4 | Shared admin foundation · `#C9B79A` |
| `admin-api` | `/admin/api` | L2 / L3 | Shared admin foundation · `#7ED0C4`; status colours preserved |
| `not-found` | unmatched admin path | L1 / L4 | Shared admin foundation · `#C7A9B8` |

Notes:

- A page with **`studio: true`** shows the thin strip label **`Studio`**; every other admin
  screen shows **`Admin`** (`AdminShell`: `{page.studio ? 'Studio' : 'Admin'}`).
- `/admin/login` is outside `AdminShell` and uses the standalone auth layout.
- The editor routes are matched before the general questions list. `/admin/profile` and
  `/admin/settings/:section?` use the shared account pages inside `AdminShell`.
- Unknown admin paths still render inside `AdminShell`, with the `not-found` identity.
- New identities `profile`, `settings`, `admin-profile` and `admin-settings` reuse existing
  frozen light roles and existing dark families/foundation while keeping distinct page keys
  and per-page background defaults. `profile` reuses the home dark family; `settings` reuses
  the search dark family; `admin-profile`/`admin-settings` reuse the shared admin foundation
  with dashboard/API identity colours.

### 1.3 Page tokens and Tailwind

`tailwind.config.js` maps every token through `rgb(var(--token) / <alpha-value>)`, so
opacity modifiers work everywhere.

| Tailwind name | CSS variable | Meaning |
| --- | --- | --- |
| `pg` | `--pg` | Accessible identity colour for icons/text |
| `pg-soft` | `--pg-soft` | Active nav, icon tile, header-adjacent surface |
| `pg-line` | `--pg-line` | Decorative border (paired with `--pg-line-alpha`) |
| `pg-ink` | `--pg-ink` | Readable text on the identity surface |
| `pg-bg`, `pg-bg-2`, `pg-grad-start/end`, `pg-header-bg`, `pg-section`, `pg-sidebar-bg`, `pg-hover`, `pg-border`, `pg-card`, `pg-surface`, `pg-input` | matching `--pg-*` | Extended page environment (dark card/elevated/input roles) |
| `bg`, `surface`, `surface-2`, `surface-hover`, `surface-sidebar` | matching `--*` | Global app surfaces; in dark mode the page bridge remaps them to the active page |
| `line`, `divider` | `--border`, `--divider` | Decorative borders and dividers |
| `control`, `focus-ring` | `--border-control`, `--focus-ring` | Inputs, selects, textareas, outlined buttons; focus outline |
| `ink`, `heading`, `muted`, `placeholder`, `disabled` | `--text`, `--heading`, `--muted`, `--placeholder`, `--text-disabled` | Body/heading, secondary, placeholder and disabled text |
| `accent`, `accent-hover`, `accent-pressed`, `accent-disabled`, `accent-disabled-text`, `accent-soft` | matching | Brand teal actions, links, focus, dark button states |
| `danger`, `danger-soft`, `danger-hover`, `danger-pressed`, `success`, `success-soft`, `warning`, `warning-soft`, `info`, `info-soft`, `favorite` | matching | Semantic status tones and soft surfaces |
| `on-accent`, `on-danger`, `overlay` | matching | Text on solid fills; modal/drawer backdrop |

### 1.4 Rules that keep the logic clean

1. **The page environment is scenery; teal is action.** Page tint belongs on shell,
   sidebar, header, strip and quiet navigation surfaces. Primary buttons, links and
   focus rings stay brand `accent`.
2. **Semantic colours are never recoloured by a page.** Delete/error stays danger,
   saved stays success, drafts stay warning, favourites stay favourite.
3. **Never inject page colours into content semantics.** Module/topic context,
   difficulty, status and syntax highlighting keep their own tokens.
4. **No competing page contexts.** Only the shell root (or the standalone auth page)
   carries `data-page`. Navigation items do not set their own `data-page`.
5. **Dark mode is charcoal, never navy, pure black or white.** Raw dark values live
   only in `themes/palette.css` (`--dc-*` neutrals, `--dk-admin-*` shared foundation and
   per-page identities). Each dark page block declares 16 `--pg*` tokens through `var()`
   references; semantic tokens never reference page tokens. Surface luminance rises
   strictly from background → sidebar/header → card → elevated → hover, and standard
   dark surfaces pass the blue-channel safeguard (`blue ≤ max(red, green) + 12`).
6. **Controls need a visible boundary.** `components/forms.css` applies
   `--border-control` to inputs/selects/textareas and outlined buttons; dark overrides use
   `--pg-input` for field backgrounds, `--placeholder` for placeholders and
   `--text-disabled` for disabled text. Focus styles still override.
7. **Light is frozen.** Light `[data-page]` blocks and theme roots are unchanged and
   snapshot-tested (`tests/lightThemeFreeze.test.js`); dark-only changes use `.dark` or
   `dark:` variants and never alter rendered light colours. No new `!important` outside
   `prefers-reduced-motion`. New page identities reuse existing frozen light colour roles.
8. **Backgrounds are independent.** Page backdrop presets/effects/defaults own only
   `--page-bg-*`/`--bg-*` variables and renderer attributes/classes. They must never change
   cards, dialogs, semantic tones, statuses or code colours; light and dark preset choices
   are separate per page/workspace, and previews do not save until Apply.
9. **System/preferences are personal and bounded.** `lms-theme` stores `light`/`dark`/
   `system`; System resolves via `prefers-color-scheme` and reacts live. Root preference
   attributes only change interface/reading sizing, line height, spacing/density and
   optional motion/decorations. `prefers-reduced-motion` wins; admin studio pages never
   receive learner workspace preferences, and learner accounts cannot open admin routes or
   owner dashboard preferences. Closed account-menu `<details>` panels must remain hidden.

### 1.5 Semantic tones in admin screens

| Meaning | Classes / token | Where |
| --- | --- | --- |
| Primary / create / save | `bg-accent text-on-accent`, `bg-accent-soft text-accent` | Buttons, active tabs, new-row pills, preview pill |
| Destructive / error | `border-danger/30 bg-danger/10 text-danger`, solid `bg-danger text-on-danger` | Form errors, confirm dialog, validation issues |
| Success / saved | `border-success/30 bg-success/10 text-success`, `text-accent` icons | Saved banner, backup checklist, valid file |
| Warning / stale data | `border-warning/50 bg-warning/10 text-warning`, `bg-warning-soft` | Import duplicate/stale-preview states, stale backup warnings |
| Favourite | `border-favorite/50 bg-favorite/10 text-favorite` | Study controls on learner pages |
| Status badges | `ContentStatusBadge` (`--status-*`) | Content Manager and course topics |
| API health | `success`, `diff-medium`, `danger` | API status pills |
| Neutral metadata | `bg-surface-2 text-muted`, `border-line` | Counts, chips, secondary buttons |

### 1.6 Contrast

Contrast is verified by the client test suite from the actual RGB tokens, including
alpha blends for translucent surfaces and text:

- body/lesson text: **7:1**;
- normal text, semantic tones, soft-tint pairs, buttons, badges, placeholders, disabled
  labels and code: **4.5:1** minimum;
- large text, icons, focus marks, control boundaries, interactive borders and page
  borders: **3:1**.

This covers every configured page (now **25 identities**) in both themes (applying the
`.dark [data-page]` bridge in dark mode), global brand/status tones, form boundaries, the
mode strip, admin row hover, mobile header/nav and the auth gradient. The dark redesign
also checks dark card/elevated/input contrast, per-page surface hierarchy, the
blue-channel safeguard and the dark code palette. `backgroundPalette.test.js` verifies
the independent background palette ownership/registry, and the Playwright
`background-contrast.spec.js` checks rendered text/muted contrast over the preset
gradients. Current automated status: **67/67 client tests**, **282/282 server tests / 58
suites**, content validation **1519/0** (1270 published learning articles including complete HTML and CSS courses; 112 Java references; 0 pending CSS lessons), lint passed, production build **1870 modules**,
and **83 Chromium Playwright/axe tests** (**83/83 passed** in the last clean run, 22.0 min, before HTML/CSS content additions).
Firefox/WebKit, physical devices and screen readers remain unverified.

---

## 2. Structure

### 2.1 Route guard and shell

```text
/admin/login                     AdminLoginPage        (.auth-page, data-page="sign-in")
/admin/*  ── RequireOwner ──►     AdminShell
                                 ├─ desktop aside   .app-sidebar (sticky, reserved grid column, lg+)
                                 ├─ mobile header   .app-mobile-header (sticky h-14, <lg)
                                 ├─ mobile drawer   .app-drawer-panel + bg-overlay/45
                                 ├─ mode strip      .admin-strip ("Studio"/"Admin" + page label)
                                 ├─ main            .app-main (mx-auto, max-width 120rem)
                                 └─ footer          .app-footer
```

- `RequireOwner` blocks every `/admin` child until the owner session is verified.
- `AdminShell` sets `data-page` once on `<div className="app-shell admin-shell ...">`,
  applies resolved theme/background/preference attributes through shared contexts, and
  renders the shared owner account menu/profile/settings links.
- The drawer closes on route change, `Escape` and overlay click; body scroll is locked
  while it is open.
- Change an identity in `config/pages.js` plus `styles/pages/identities.css` (and
  `shared/backgrounds.js` defaults if adding a backgroundable page); never in a page
  component.

### 2.2 Sidebar navigation

| Group | Items |
| --- | --- |
| Overview | Dashboard (`/admin`, exact), Learner progress (`/admin/learners`) |
| Code content | Content Manager (`/admin/content`) |
| Database library | Skills, Modules, Questions |
| Data | Import, Backup |
| System | API status (`/admin/api`) |

Footer: `AccountMenu` (owner profile `/admin/profile`, settings `/admin/settings`,
explicit light/dark flip, sign out with pending state), **View as learner**,
`PageColorPicker` for quick admin page backgrounds and the theme toggle. The compact mobile
header uses a compact account trigger/modal plus compact theme toggle. Desktop non-compact
menus are `<details>` popovers: closed panels must not render layout boxes; open panels
overlay the sidebar footer. Signed-in owner identity/profile data comes from the session
and `/api/account/profile`, not hardcoded UI labels.

Active and inactive nav rows use the **current page** environment:

```text
active   : page-bg page-ink border-pg font-semibold
inactive : border-transparent text-ink/80 hover:bg-pg-hover hover:text-ink
```

The icon tile is `page-tile` when active and `bg-surface-2 text-muted` otherwise.
No nav item sets its own `data-page`.

### 2.3 Screens

#### AdminLoginPage — `/admin/login`

Centred `.auth-page` with a full-page L1/L2 gradient (dark charcoal `#0E1516` →
`#17130E`), brand row, and a separated `.auth-card` (`#182325` in dark) containing
username, password, show/hide toggle, submit button and inline error. Already
signed-in owners are redirected to their destination. The username placeholder is only a
sign-in hint for the configured deployment (currently `Suman`); the server normalises the
submitted username and authenticates against the database owner document, so the
placeholder is not a validation rule. `GET /api/auth/me` returns the owner's
`displayName` (configured with `OWNER_DISPLAY_NAME`) for the shell.

#### AdminDashboardPage — `/admin`

`PageHeader` (Refresh), six live count tiles (Skills, Modules, Questions, Marked done,
Favourites, Notes), a code-courses panel, an empty state, a recent-questions list
(`.admin-list`) and a content-editing card with links to the library screens.

The code-courses panel (`components/admin/CodeCoursesPanel.jsx`) lists file-backed
courses from `GET /api/content/owner` as read-only cards with module/topic counts and
owner progress. Each card links to the normal learner route (`/courses/:id`) so the admin
can use every learner tool; it never exposes edit or delete actions, because file courses
are changed in `server/content/courses` and the database write routes reject `file:` ids.
The empty state now describes only the MongoDB library so it stays accurate when code
courses exist.

#### AdminLearnersPage — `/admin/learners`

Owner-only learner progress review: registered learner accounts and guest browser progress
with reset actions. Uses the shared `admin-dashboard` page identity so the frozen theme
snapshots stay unchanged; all numbers come from live APIs.

#### ProfilePage — `/admin/profile` and SettingsPage — `/admin/settings/:section?`

Shared private account screens rendered inside `AdminShell` under `admin-profile` /
`admin-settings` identities. Profile shows the owner's private avatar, allow-listed
personal fields, study stats and an edit form with photo upload/remove and unsaved-change
guard. Settings uses sections `account`, `appearance`, `backgrounds`, `dashboard`
(admin list density, questions per page), `security`, `accessibility`, `notifications`
(honest no-delivery notice) and `privacy` (personal export). Preferences save through the
shared revisioned account endpoint/context; conflicts keep the local draft and require an
explicit choice. Background editing previews admin-workspace page identities only; apply-to-all and
reset-workspace actions are confirmed, while apply/reset/cancel for the current page are
explicit buttons. `notifications` and account deletion are deliberately not implemented
as placeholder controls.

#### ContentManagerPage — `/admin/content`

`PageHeader` with syllabus/reload actions, eight preparation stat tiles, validation
panel, code-command cards, topic filters and a paginated content list. Row lists use
`.admin-list`; status, preparation and validation keep semantic tones.

#### SkillsAdminPage, ModulesAdminPage, QuestionsAdminPage

CRUD lists for the database library. Shared patterns: filters, create/edit forms,
inline validation, row controls, confirm dialogs and empty/loading/error states.
`SkillsAdminPage` defensively treats a null API payload as an empty list.

- **Delete guards:** `RowControls` disables Delete while a skill reports modules or a
  module reports questions, with an explanatory title/tooltip and matching page copy.
  The server keeps authoritative `409 HAS_CHILDREN` protection. If a race produces
  `HAS_CHILDREN` (or `404` after another tab removed the row), the dialog closes, the
  page-level alert shows the server message, and skill/module counts reload.
- **Duplicate validation:** skill create/edit and module create/edit compare entries
  with `utilities/validation.js` (`normalizeKey`: NFKC, trim/collapse whitespace,
  lowercase) so existing names/titles show an inline error and disable submit before a
  request. Server `409 DUPLICATE` remains authoritative.
- **Question list/editor navigation:** `QuestionsAdminPage` shows module loading
  skeletons and an error/retry panel, resets and clamps pagination when modules change
  or shrink, and passes `skillId` + `moduleId` to new-question links. Editing remains
  limited to the current module/skill context.
- **Question deletion:** deleting removes that question's `StudyState`, guest
  `GuestStudyState` and `NoteBoard` rows keyed by its id; unrelated note boards remain.

#### QuestionEditorPage — `/admin/questions/new`, `/admin/questions/:id/edit`

Lazy TipTap editor (kept out of the learner bundle): skill/module selects, title and
tags, Write/Preview segmented control, save/cancel actions, dirty-state warning and
inline success/error banners. New questions honor valid requested `skillId`/`moduleId`
query defaults; back/cancel links preserve both ids so editing in a non-first skill
returns to the correct filtered questions list. The page uses the minimal
`question-editor` identity; the editor's prose and code colours remain semantic.

#### AdminImportPage, AdminBackupPage, ApiStatusPage

- **Import** (`/admin/import`): destination selectors, format-aware text/file input,
  preview with duplicate/error rows, stale-preview warning, then commit. A successful
  commit reloads shared skills/modules so destination counts refresh.
- **Backup** (`/admin/backup`): JSON export, validated restore preview, typed
  confirmation and pre-restore safety snapshot. Exports include the owner's study-state
  notes and sticky/side note boards; preview/result counts show optional article study
  states and note boards when present. A restore replaces library content plus owner
  private state while preserving learner accounts, then reloads `SkillsContext` and
  refreshes `StudyContext` progress so mounted state matches the restored library.
- **API status** (`/admin/api`): read-only system cards and endpoint table; status pills
  keep success/warning/danger meaning.

### 2.4 Shared admin building blocks

| Pattern | Classes / component |
| --- | --- |
| Shell | `.app-shell`, `.app-sidebar`, `.app-mobile-header`, `.app-drawer-panel`, `.app-footer` |
| Page header | `PageHeader` → `.page-header` + page icon tile |
| Mode strip | `.admin-strip` |
| Card | `surface-card` or `rounded-card border border-line bg-surface shadow-card` |
| Admin rows | `.admin-list` (page-tinted separators and hover) |
| Form controls | `components/forms.css` → `--border-control`; focus utilities remain visible |
| Primary button | `Button` default → `bg-accent text-on-accent` |
| Secondary button | `border-control bg-surface text-ink hover:bg-surface-2` |
| Danger button | `bg-danger text-on-danger` |
| Error alert | `rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger` |
| Skeleton | `.skeleton` (`animate-pulse rounded-md bg-surface-2`) |
| Dialog | `ConfirmDialog` with overlay `bg-overlay/50`, panel `bg-surface shadow-lift` |

---

## 3. Class and file reference

### 3.1 Custom classes

| Class | File | Properties |
| --- | --- | --- |
| `.app-shell` | `layouts/shell.css` | Full-page page background + radial/linear identity gradient |
| `.app-sidebar` | `layouts/shell.css` | Sidebar identity surface, border and top highlight |
| `.app-mobile-header` / `.app-mobile-nav` | `layouts/shell.css` | Translucent identity header/bottom bar + page border |
| `.app-drawer-panel` / `.app-drawer-header` | `layouts/shell.css` | Drawer surface and page border |
| `.page-header` | `layouts/shell.css` | Identity band: page border, header tint, subtle gradient |
| `.auth-page` / `.auth-card` | `layouts/shell.css` | Standalone gradient and separated card |
| `.admin-strip` | `admin/admin.css` | Page header gradient, bottom border and ink |
| `.admin-list` | `admin/admin.css` | Row separators (`--pg-border/80`) and page hover (`--pg-hover/60`) |
| `.surface-card` | `components/surfaces.css` | Global surface, border, radius and card shadow |
| `.section-label` | `components/surfaces.css` | Uppercase tracked muted label |
| `.animate-rise` | `components/surfaces.css` | Shared entry animation |
| `.tiptap` | `admin/editor.css` | Editor typography, placeholder, tables and selected cells |
| `.skeleton` | `learning/reader.css` | Pulsing loading block |
| `.account-page`, `.settings-layout`, `.settings-nav`, `.settings-section`, `.settings-form`, `.settings-actions`, `.preset-grid`, `.background-swatch` | `components/settings.css` | Shared learner/admin profile & settings layout, preview grid and controls (tokens only; responsive stacking; root preference attributes) |
| `.account-menu`, `.account-menu-panel`, `.account-trigger`, `.account-dialog` | `components/settings.css` | Account footer popover/modal; closed `<details>` hidden, open desktop panel overlays, compact modal is native focus-managed |
| `.background-swatch`, renderer attributes `[data-bg]`, `[data-bg-default]`, `[data-bg-effect]` | `pages/background-*.css`, `layouts/background-effects.css` | Independent backdrop renderer only; token/variable driven, no semantic/card/code changes |
| `.modal-panel` / responsive refinements | `components/responsive.css` | Short-height dialogs, safe areas, table/code local scrolling and touch targets |

### 3.2 Tailwind theme extensions

| Utility | Value / formula |
| --- | --- |
| Colour utilities | `rgb(var(--token) / <alpha-value>)` |
| `rounded-card` | `1rem` |
| `shadow-card` | `0 1px 2px rgb(var(--shadow-color) / 0.04), 0 6px 20px -14px rgb(var(--shadow-color) / 0.14)` |
| `shadow-lift` | `0 18px 40px -24px rgb(var(--shadow-color) / 0.35)` |
| `font-sans` | `Inter, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif` |
| `font-mono` | `JetBrains Mono, Cascadia Code, Consolas, Courier New, monospace` |

### 3.3 Responsive and accessibility notes

- **Breakpoints:** base → `sm` 640 → `md` 768 → `lg` 1024 (sidebar appears) → `xl` 1280.
- **Focus:** 2 px accent outline with 2 px offset; dialogs/drawers close on Escape.
- **Forms:** every input has a visible label; icon buttons have `aria-label`/`title`.
- **Live regions:** `role="status"` for saved/copied messages, `role="alert"` for errors,
  `aria-busy` on loading regions.
- **Motion:** spin/pulse plus `.animate-rise`; all reduced under
  `prefers-reduced-motion`, which always overrides personal reduced-motion/decorative
  preferences. Background effects add no required content and are disabled in reduced motion.
- **Danger confirmations:** destructive actions use `ConfirmDialog`; deleting a
  question requires typing its exact title; skill/module deletes are disabled while
  children exist and server child-race responses close the dialog with a page alert;
  apply-all/reset-workspace backgrounds and photo/session actions use confirmations as
  appropriate.
- **Account/settings layout:** settings collapse to one column on narrow viewports,
  previews wrap, profile/account menus trap focus where modal and restore it on Escape,
  and dirty drafts warn on navigation/reload. Sensitive security actions require the
  current password and announce inline status/errors.
- **Personal response:** interface/reading size, density and motion/decorations change
  only the signed-in owner's workspace via root attributes; admin/learner background
  choices are separate, and data/content/semantic colours are unaffected.

---

## 4. Where to change what

| Goal | Files |
| --- | --- |
| Add or recolour an admin page identity | `config/pages.js` (`PAGES`, `ROUTE_PAGES`) + `styles/pages/identities.css` |
| Add an admin sidebar destination | `NAV_GROUPS` in `layouts/AdminShell.jsx` |
| Add an admin route | `routes/AppRoutes.jsx` inside the `RequireOwner` → `AdminShell` branch |
| Change the mode strip | `.admin-strip` in `styles/admin/admin.css` + markup in `layouts/AdminShell.jsx` |
| Change card/shadow tokens | `tailwind.config.js` + `styles/themes/light.css` / `dark.css` |
| Change a control boundary | `--border-control` in `themes/light.css` / `dark.css` |
| Change an admin screen layout | The matching `pages/admin/*.jsx`; keep using `PageHeader`, `Button`, `RowControls`, `ConfirmDialog` and token classes |
| Change owner profile/settings/account footer | `pages/ProfilePage.jsx` + `pages/SettingsPage.jsx` + `components/AccountMenu.jsx` + `components/PageColorPicker.jsx` + `styles/components/settings.css` |
| Change admin theme/backgrounds/preferences | `context/ThemeContext.jsx` + `context/PreferencesContext.jsx` + `shared/backgrounds.js` + `shared/preferences.js` + background CSS/palette sheets |
| Change editor/prose styling | `styles/admin/editor.css` + `styles/learning/prose.css` |

---

## 5. Notes for current UI implementation

- The **resizable syllabus/index split panel** is a learner-side shared UI pattern (`ResizableSplit` + `resizableLayout` + `.split-panel*` CSS) used by course overview, article reader and Module pages. It stores a validated 260–480px width (default 272px) at `lws-split-width`, has a visible sticky pointer/keyboard separator, and stacks when the available split container is 48rem or narrower. Playwright covers drag, persistence, reset, keyboard and responsive overflow; physical touch/pen devices and Firefox/WebKit remain unverified. Admin pages do not use this component.
- Admin screens do **not** use this split panel; they continue to use the admin shell + page-header/card/list patterns documented above.
- Layout regression guard: Playwright `layout-overlap.spec.js` caught a real desktop regression where the closed desktop `AccountMenu` `<details>` panel stayed laid out because `.account-menu-panel { display: grid }` overrode the browser's closed-details hiding. `components/settings.css` now explicitly hides `:not([open]) > .account-menu-panel` and positions open desktop panels as a bottom-anchored overlay; keep that rule when changing the menu.
- When updating learner reader layouts, keep admin layout behavior unchanged and verify both learner and admin routes still render correctly in light/dark/system themes; the account-settings Playwright spec covers learner/admin profile/settings flows, accessibility widths and theme combinations.

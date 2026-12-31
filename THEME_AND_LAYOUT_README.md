# Theme, Colour & Layout — README

This is the detailed visual-system reference for **Learn With Suman**. It explains:

- how light, dark and System modes are switched, stored and applied before first paint;
- how the CSS is layered (primitives → theme roles → semantic tokens → page identities → background renderer → components);
- every colour family used in light and dark themes, plus the independent account-background palette;
- how each page gets its own colour identity and exactly which tokens change page by page;
- how page identities, account background presets and semantic/settings tokens stay separated;
- how the shell, reader, sticky rails, resizable split panels and account/settings screens align across screen sizes.

The code is the authority. If this document and a stylesheet disagree, read the stylesheet and update the document.

Related references:

- [`CSS_STRUCTURE.md`](./CSS_STRUCTURE.md) — quick CSS map and where-to-change guide.
- [`client/README.md`](./client/README.md) — full frontend architecture and token tables.
- [`client/src/pages/README.md`](./client/src/pages/README.md) — learner screens.
- [`client/src/pages/admin/README.md`](./client/src/pages/admin/README.md) — admin/studio screens.
- [`docs/design.md`](./docs/design.md) — design principles and contract.

---

## 1. Source files at a glance

| File | Responsibility |
| --- | --- |
| `client/index.html` | Inline pre-paint script: reads `localStorage["lms-theme"]`, falls back to `prefers-color-scheme: dark`, toggles `.dark` on `<html>` and sets `color-scheme`. |
| `client/src/utilities/themeStorage.js` | Theme contract: key `lms-theme`, allowed values `light` / `dark` / `system`, safe storage access, `resolveInitialTheme`, `persistTheme`, `nextTheme`. |
| `client/src/context/ThemeContext.jsx` | Selected mode vs resolved theme, OS change listener for System mode, `.dark` class + `colorScheme` sync, persistence, `toggleTheme`; must wrap the app. |
| `client/src/components/ThemeToggle.jsx` | The only theme toggle UI (compact icon button and full-width sidebar row). |
| `client/src/styles/index.css` | The single CSS entry point; imports only, in a fixed order. |
| `client/src/styles/themes/palette.css` | Layer 1 primitives: `--l*`, reference `--d*`, neutral anchors, dark `--dc-*`, dark page families `--dk-*`, admin foundation and admin identity colours. |
| `client/src/styles/themes/background-palette.css` | Independent layer-1 background palette: 21 supplied dark RGB colours, neutral foundations and 13 light ground/glow/end triples. Never used by component surfaces or semantic roles. |
| `client/src/styles/themes/light.css` | Layer 2 global light theme roles on `:root`. Frozen by snapshot tests. |
| `client/src/styles/themes/dark.css` | Layer 2 global dark theme roles on `.dark`. |
| `client/src/styles/tokens.css` | Layers 4–5: always-dark code/syntax tokens, layout widths, module/topic palette, status, difficulty, callouts; dark overrides on `.dark`. |
| `client/src/styles/base.css` | Tailwind base/components/utilities directives and global element defaults. |
| `client/src/styles/pages/identities.css` | Layer 3: the 25 `[data-page='…']` page blocks (21 original + 4 profile/settings), their `.dark [data-page='…']` counterparts, the dark bridge and page helper classes. |
| `client/src/styles/layouts/shell.css` | App/admin shell chrome, sidebar, drawer, mobile header/nav, footer, page header, auth page/card. |
| `client/src/styles/pages/background-presets.css` | Theme-specific background preset → `--page-bg-*` token mappings plus legacy Mint/Sky/Lavender/Rose/Peach/Lemon/Sage/Slate aliases. |
| `client/src/styles/layouts/background-effects.css` | Single background renderer: foundation, opacity limits, Gradient/Aurora/Spotlight/Mesh/Grid/Minimal effects, position/direction, legacy and Neutral/Classic/disabled modes, mobile glow reduction. |
| `client/src/styles/pages/background-defaults.css` | Per-page default background combinations and light admin defaults, applied only while `data-bg-default='true'`. |
| `client/src/styles/components/settings.css` | Account/settings pages, preview panels, profile/account menus, interface typography/density/reading-size preferences and admin list density. |
| `client/src/styles/components/surfaces.css` | Cards, section labels and shared surface treatments. |
| `client/src/styles/components/forms.css` | Control boundaries, native accents, `.study-check` hit targets, dark-only input treatment. |
| `client/src/styles/components/responsive.css` | Layout-only responsive adjustments (dialogs, drawers, safe areas, touch sizes, mobile padding). |
| `client/src/styles/learning/reader.css` | Reader grids, sticky rails, TOC/syllabus/progress, skeletons and the resizable `.split-panel*` styles. |
| `client/src/styles/learning/prose.css` | Rendered lesson typography and block spacing. |
| `client/src/styles/learning/code.css` | Code shell/header/copy button; code surfaces stay dark in both themes. |
| `client/src/styles/learning/topics.css` | `[data-topic]` and `[data-module]` mappings that re-point `--ctx*`. |
| `client/src/styles/admin/editor.css` | TipTap editor styling. |
| `client/src/styles/admin/admin.css` | Admin strip, admin list rows and editor surfaces. |
| `client/tailwind.config.js` | `darkMode: 'class'`; maps utilities such as `bg-surface` to `rgb(var(--surface) / <alpha-value>)`. |
| `client/src/config/pages.js` | Single source of truth for route → page identity and each page's light/dark palette intent. |
| `client/src/layouts/AppShell.jsx` | Learner shell; sets `data-page={page.key}` and `data-sidebar`. |
| `client/src/layouts/AdminShell.jsx` | Owner shell; sets `data-page={page.key}`. |
| `client/src/components/ResizableSplit.jsx` | Accessible resizable split component used by course and module readers. |
| `client/src/utilities/resizableLayout.js` | Split-width clamp/persistence (`lws-split-width`, 260–480 px, default 272 px). |
| `client/src/utilities/sidebarStorage.js` | Sidebar collapse persistence (`lms-sidebar-collapsed`). |
| `client/src/context/PreferencesContext.jsx` | Account/device preferences, debounce/sync, conflict handling, theme-event bridge and root preference data attributes. |
| `client/src/utilities/preferencesStorage.js` | Device cache `lws-preferences:v1:device`, confirmed cache per account in `localStorage`, dirty per-tab draft in `sessionStorage`, read-only legacy-key migration. |
| `client/src/utilities/usePageBackground.js` | Applies `data-bg*`, position/direction and intensity style props from theme + page preferences. |
| `client/src/components/AccountMenu.jsx` / `ProfileAvatar.jsx` | Account menu (profile, settings, theme, sign out) and private blob avatar with initials fallback. |
| `client/src/components/PageColorPicker.jsx` | Instant quick background picker for the current page. |
| `client/src/pages/ProfilePage.jsx`, `SettingsPage.jsx` | Shared learner/admin profile and settings screens. |
| `shared/backgrounds.js`, `shared/preferences.js` | Validated identifiers/defaults for background presets/effects and the complete preference document. |

---

## 2. How theme switching works

### 2.1 Theme contract

- **Storage key:** `lms-theme` in `localStorage`.
- **Valid values:** `light`, `dark` and `system`. Anything else is ignored.
- **Resolution:** `system` resolves through `prefers-color-scheme`; explicit `light`/`dark` win. With no stored value the initial fallback is the OS preference, then `light`.
- **Applied state:** class `dark` on `document.documentElement` (`<html>`) and inline `color-scheme` set to the resolved `light | dark`. The selected mode and resolved theme are separate (`mode` can stay `system` while `theme` flips with the OS).
- **CSS selector:** dark rules use `.dark`. `tailwind.config.js` sets `darkMode: 'class'`, so Tailwind's `dark:` variant follows the same class.
- No page identity, route, background preset or API response can change the theme; theme (`mode`/resolved) and `data-page`/`data-bg` are orthogonal systems.

### 2.2 Pre-paint script (`client/index.html`)

Before React loads, an inline script runs in `<head>`:

1. Reads `localStorage.getItem('lms-theme')` inside `try/catch` (private mode falls through to system preference).
2. Only explicit stored values `light` or `dark` are treated as overrides. Missing values, `system` and invalid values fall through to the OS.
3. In the fallback path it reads `window.matchMedia('(prefers-color-scheme: dark)').matches`; otherwise it uses the explicit choice.
4. Toggles `dark` on `<html>` and sets `document.documentElement.style.colorScheme` to the resolved theme.

`<meta name="color-scheme" content="light dark" />` and `viewport-fit=cover` are also declared in `<head>`. The pre-paint step prevents a flash of the wrong theme on reload.

### 2.3 Runtime (`ThemeContext.jsx` + `themeStorage.js`)

- `ThemeProvider` initialises selected `mode` from `readStoredTheme(...) ?? 'system'`, tracks the OS preference, and derives `theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode`.
- It subscribes to `matchMedia('(prefers-color-scheme: dark)')` change events so System mode follows OS changes live.
- On every resolved theme/mode change it toggles `.dark`, sets `style.colorScheme = theme` and calls `persistTheme(mode)`, which writes the selected mode to `localStorage["lms-theme"]` (so the choice survives reload and is available pre-paint).
- `setTheme(nextMode, { silent })` updates the selected mode. Unless silent (used during preference hydration), it dispatches `lms:theme-selected` so `PreferencesProvider` can queue the account preference save.
- `toggleTheme()` flips the current resolved theme (`light` ↔ `dark`) via `setTheme`, leaving System mode as an explicit opposite choice. `setTheme`, `mode`, `theme` are exposed through `useTheme()`.
- Storage helpers fail safely (return `null` / `false`) when `localStorage` is blocked, so invalid or inaccessible storage never locks the UI. Preference hydration keeps a new account's existing device `lms-theme` mode when the server record is empty (revision 0).
- `ThemeToggle` shows Moon in light mode and Sun in dark mode, with `aria-label` `"Switch to dark theme"` / `"Switch to light theme"`. It appears as a compact icon button and inside the account menu/settings; the full Appearance section exposes Light / Dark / System.

### 2.4 Why both layers exist

The inline script applies the class early; the provider keeps React state, the class and storage synchronised afterwards. Do not add another theme mechanism, rename `lms-theme`, or change `darkMode: 'class'` — existing tests and the pre-paint script depend on this contract.

---

## 3. CSS pipeline and layering

### 3.1 Import order (`client/src/styles/index.css`)

`index.css` contains imports only, in this exact order:

1. `./themes/palette.css`
2. `./themes/background-palette.css`
3. `./themes/light.css`
4. `./themes/dark.css`
5. `./tokens.css`
6. `./base.css`
7. `./pages/identities.css`
8. `./layouts/shell.css`
9. `./pages/background-presets.css`
10. `./layouts/background-effects.css`
11. `./pages/background-defaults.css`
12. `./components/settings.css`
13. `./components/surfaces.css`
14. `./components/forms.css`
15. `./learning/reader.css`
16. `./learning/prose.css`
17. `./learning/code.css`
18. `./learning/topics.css`
19. `./admin/editor.css`
20. `./admin/admin.css`
21. `./components/responsive.css`
22. `./components/workspace-colors.css`

Rationale: raw primitives → global theme roles → semantic/shared tokens → base element defaults → page identities → shell chrome → independent background preset/renderer/default layers (so defaults can override preset mappings per page) → settings/account surfaces → shared components → learning → admin → final layout-only responsive overrides. Background files never redefine `--surface`, `--accent` or semantic/code tokens. Appearance preferences apply inline variables through `PreferencesContext`; workspace section colors are scoped by `useWorkspaceColors` and `components/workspace-colors.css`.

### 3.2 The five layers

| Layer | Where | What it owns | What it must not do |
| --- | --- | --- | --- |
| **1. Primitives** | `themes/palette.css` + `themes/background-palette.css` | Raw `R G B` triplets: `--l1`–`--l4`, reference `--d1`–`--d4`, neutral anchors, `--dc-*` charcoal/text/accent/semantic/code values, `--dk-*` page families, admin foundation and identity colours; separate `--bg-*` background colours. | Components never reference `--l*`, `--dc-*`, `--dk-*` or `--bg-*` directly. |
| **2. Global theme roles** | `themes/light.css` (`:root`), `themes/dark.css` (`.dark`) | App-wide surfaces, text, borders, accent states and semantic status. | No page-specific values here. |
| **3. Page identity** | `pages/identities.css` (`[data-page='key']`, `.dark [data-page='key']`) | Page atmosphere roles, all prefixed `--pg*`: background, gradient ends, header/soft, section, sidebar, hover, border, line, identity colour, ink, card, surface, input. | Page blocks declare nothing except `--pg*` roles. They never set accent, danger, success or warning. |
| **4. Semantic / topic / syntax / layout tokens** | `tokens.css` (`:root` + `.dark`) | Code and syntax tokens, reader/layout widths, module palette, topic mappings, current-context `--ctx*`, status, difficulty, callouts. | Not page identities; dark overrides are semantic only. |
| **5. Components and utilities** | `base.css`, `layouts/`, `components/`, `learning/`, `admin/` | Tailwind utilities and `@layer components` classes that consume tokens. | No hardcoded colour literals in components, no `!important`, no per-page selectors.

**Custom colour preferences**: `PreferencesContext` keeps legacy sidebar/accent settings compatible by applying inline RGB-triplet properties on `<html>`. New settings store independent learner/admin and light/dark section colors in `workspaceColors`, and each shell applies the corresponding variables through `useWorkspaceColors`. CSS automatically chooses readable panel and button text. Page backgrounds, custom theme-adapted gradients, and semantic status/code colors remain separate. There is no brightness filter or data-attribute-to-variable translation. The unused `themes/custom/` placeholder stylesheets were removed in the website audit.

**Independent background sub-system:** `background-palette.css` → `background-presets.css` → `background-effects.css` → `background-defaults.css` owns only `--page-bg-*`, `--bg-*` renderer variables and `data-bg-*` attribute selectors. It paints shell/auth roots through `.app-shell[data-bg]` / `.auth-page[data-bg]` and does not replace page identity `--pg*` roles or global surface/semantic roles.

`settings.css` maps root preference data attributes (`data-font-size`, `data-reading-font-size`, `data-reading-line-height`, `data-density`, `data-animations`) to relative sizing/spacing tokens; decoration and theme modes stay on `data-decorations` and `.dark`.

### 3.3 Token format and Tailwind bridge

Every colour token is a **space-separated RGB triplet**, e.g. `--dc-accent: 63 199 180;`. It is consumed as:

```css
color: rgb(var(--text));
background-color: rgb(var(--pg-bg));
border-color: rgb(var(--pg-line) / var(--pg-line-alpha));
```

Tailwind maps utilities in `tailwind.config.js`:

```js
colors: {
  bg: 'rgb(var(--bg) / <alpha-value>)',
  surface: 'rgb(var(--surface) / <alpha-value>)',
  ink: 'rgb(var(--text) / <alpha-value>)',
  accent: 'rgb(var(--accent) / <alpha-value>)',
  'pg-ink': 'rgb(var(--pg-ink) / <alpha-value>)',
  // ...
}
```

This lets one class (for example `bg-surface`, `text-ink`, `border-line`, `bg-accent-soft`, `text-pg-ink`) resolve differently per theme and per page while keeping the opacity modifier (`/70`, `/30`) working.

### 3.4 Cascade and specificity notes

- Custom properties resolve on the element where they are declared and inherit down the tree. Page blocks are set once on the shell root (`data-page`), so every descendant inherits them.
- `:root` and `.dark` define global roles; `[data-page='x']` overrides page roles; `.dark [data-page='x']` has higher specificity and wins in dark mode.
- The **dark bridge** at the end of `identities.css` — `.dark [data-page]` — re-points the global role names `--bg`, `--surface`, `--surface-2`, `--surface-hover`, `--surface-sidebar`, `--divider` and `--border` to the active page's `--pg-*` values. Existing components that use `bg-surface`, `bg-bg` or `border-line` therefore pick up the page's charcoal family without per-page component styles. Light mode never matches `.dark`.
- The independent background layers come after `shell.css`/`identities.css`, so `data-bg*` preset/default selectors can set `--page-bg-*` without touching `--pg*`. `html[data-decorations='off']`, Neutral presets and legacy aliases disable decorative layers in `background-effects.css`; `classic-light` explicitly restores the preserved original page gradient in light mode.
- `appearance` and focus outlines are never removed; focus rings use `--focus-ring` and control boundaries use `--border-control`.
- Tailwind `@layer components` keeps component classes below utilities in the cascade, so utility overrides on markup still work.

---

## 4. Light mode colours

Light mode is the original design and is **frozen** by `client/tests/lightThemeFreeze.test.js` against `client/tests/fixtures/lightTheme.snapshot.json`. Do not edit light tokens or light page blocks unless a snapshot update is explicitly intended.

### 4.1 Supplied primitives and neutral anchors

| Token | RGB | Hex | Use |
| --- | --- | --- | --- |
| `--l1` | `85 133 181` | `#5585b5` | Supplied blue |
| `--l2` | `83 168 182` | `#53a8b6` | Supplied teal |
| `--l3` | `121 194 208` | `#79c2d0` | Supplied light cyan |
| `--l4` | `187 228 233` | `#bbe4e9` | Supplied pale aqua |
| `--d1`–`--d4` | `239 240 244` / `211 214 219` / `65 95 157` / `35 59 110` | `#eff0f4` / `#d3d6db` / `#415f9d` / `#233b6e` | Reference only; not a dark foundation |
| `--l-paper` | `247 250 252` | `#f7fafc` | `--bg` |
| `--l-surface` | `252 254 255` | `#fcfeff` | `--surface` |
| `--l-border` | `205 219 228` | `#cddbe4` | `--border` / `--divider` |
| `--l-text` | `15 23 42` | `#0f172a` | `--text` / `--heading` |
| `--l-muted` | `78 93 112` | `#4e5d70` | `--muted` / `--text-secondary` / `--placeholder` |
| `--l-control-border` | `115 133 153` | `#738599` | `--border-control` (≥ 3:1 boundary) |

### 4.2 Global light roles (`themes/light.css`)

| Role | RGB | Hex / value |
| --- | --- | --- |
| `--bg` | `247 250 252` | `#f7fafc` |
| `--surface` | `252 254 255` | `#fcfeff` |
| `--surface-2` | `238 244 248` | `#eef4f8` |
| `--surface-hover` | `238 244 248` | same as `--surface-2` |
| `--surface-sidebar` | `245 250 253` | `#f5fafd` |
| `--border` / `--divider` | `205 219 228` | `#cddbe4` |
| `--border-control` | `115 133 153` | `#738599` |
| `--text` / `--heading` | `15 23 42` | `#0f172a` |
| `--text-secondary` / `--muted` / `--placeholder` / `--text-disabled` | `78 93 112` | `#4e5d70` |
| `--focus-ring` | `13 116 105` | equals `--accent` |
| `--accent` | `13 116 105` | `#0d7469` (teal brand) |
| `--accent-hover` / `--accent-pressed` / `--accent-disabled` | `13 116 105` | flat teal |
| `--accent-soft` | `232 248 244` | `#e8f8f4` |
| `--on-accent` / `--accent-disabled-text` | `255 255 255` | white |
| `--danger` | `185 28 28` | `#b91c1c` |
| `--success` | `22 101 52` | `#166534` |
| `--success-soft` | `220 252 231` | `#dcfce7` |
| `--warning` | `146 64 14` | `#92400e` |
| `--warning-soft` | `255 251 235` | `#fffbeb` |
| `--info` | `29 78 216` | `var(--module-blue)` |
| `--info-soft` | `232 240 254` | `var(--module-blue-soft)` |
| `--favorite` | `146 64 14` | `#92400e` |
| `--on-danger` | `255 255 255` | white |
| `--overlay` | `15 23 42` | navy backdrop |
| `--atmosphere` | `121 194 208` | `var(--l3)` fallback wash |
| `--shadow-color` | `15 23 42` | navy-tinted shadow |

`--danger-soft`, `--danger-hover` and `--danger-pressed` are not defined in light mode; light danger buttons use `--danger` with opacity modifiers. Components must tolerate that asymmetry.

### 4.3 Module / topic palette (light, `tokens.css`)

| Module token | Solid RGB / hex | Soft RGB / hex |
| --- | --- | --- |
| `orange` | `194 65 12` · `#c2410c` | `255 241 230` · `#fff1e6` |
| `violet` | `109 40 217` · `#6d28d9` | `241 236 254` · `#f1ecfe` |
| `blue` | `29 78 216` · `#1d4ed8` | `232 240 254` · `#e8f0fe` |
| `fuchsia` | `162 28 175` · `#a21caf` | `251 234 251` · `#fbeafb` |
| `cyan` | `14 116 144` · `#0e7490` | `228 246 250` · `#e4f6fa` |
| `rose` | `190 18 60` · `#be123c` | `255 233 238` · `#ffe9ee` |
| `gold` | `161 98 7` · `#a16207` | `254 246 216` · `#fef6d8` |
| `emerald` | `4 120 87` · `#047857` | `227 247 239` · `#e3f7ef` |
| `indigo` | `67 56 202` · `#4338ca` | `236 237 254` · `#ecedfe` |
| `lime` | `77 124 15` · `#4d7c0f` | `240 249 220` · `#f0f9dc` |
| `sky` | `3 105 161` · `#0369a1` | `227 243 252` · `#e3f3fc` |
| `stone` | `87 83 78` · `#57534e` | `242 240 238` · `#f2f0ee` |

Topic families map to these colours in `tokens.css` and `learning/topics.css`:

| Topic key | Module colour |
| --- | --- |
| `java` | orange |
| `dsa` | violet |
| `sql` | blue |
| `backend` | fuchsia |
| `cs` | cyan |
| `placement` | rose |
| `aptitude` | gold |

Light status tokens: `--status-published: var(--success)`, `--status-pending: var(--muted)`, `--status-draft: var(--warning)`, `--status-reference: 71 85 105` (`#475569`). Difficulty: `easy → success`, `medium → warning`, `hard → danger`. Callouts: note → blue, tip → success, warn → warning, interview → rose, complexity → violet.

### 4.4 Code and syntax (light)

Code surfaces are intentionally **always dark**, independent of page identity:

| Token | Value |
| --- | --- |
| `--code-bg`, `--code-header`, `--code-border` | `15 23 42` (`#0f172a`) |
| `--code-text` | `226 232 240` (`#e2e8f0`) |
| `--code-muted` | `148 163 184` (`#94a3b8`) |
| `--code-success` | `134 239 172` (`#86efac`) |
| Copy button | `--code-copy-bg: 255 255 255 / 0.08`, border `/ 0.18`, hover bg `/ 0.16`, hover border `/ 0.35` |
| Syntax | VS Code Dark+ values: keyword `86 156 214`, control `197 134 192`, string `206 145 120`, number `181 206 168`, comment `106 153 85`, function `220 220 170`, type `78 201 176`, variable `156 220 254`, annotation `220 220 170`, punctuation `203 213 225` |
| Language pills | java `253 186 116`, sql `147 197 253`, python `253 224 71`, js `252 211 77`, bash `203 213 225` |

Dark mode re-points these to the separate `--dc-code-*` / `--dc-syn-*` palette in `tokens.css` (see §5.4), so neither theme lets page colours tint code.

---

## 5. Dark mode colours

Dark mode is a **calm charcoal system**, not a navy one. The supplied `--d1`–`--d4` primitives remain in `palette.css` only as reference. All dark primitives are centralised there; theme, token and page files reference them through `var()`.

### 5.1 Charcoal neutrals (`--dc-*`)

| Token | RGB | Hex | Role |
| --- | --- | --- | --- |
| `--dc-bg` | `19 20 21` | `#131415` | App/page base background |
| `--dc-sidebar` | `24 26 28` | `#181a1c` | Sidebar / header |
| `--dc-card` | `30 32 34` | `#1e2022` | Cards, dialogs, panels (`--surface`) |
| `--dc-elevated` | `36 39 42` | `#24272a` | Secondary/elevated surfaces (`--surface-2`) |
| `--dc-hover` | `39 42 45` | `#272a2d` | Hover surfaces (`--surface-hover`) |
| `--dc-border` | `60 64 69` | `#3c4045` | Borders |
| `--dc-divider` | `52 56 61` | `#34383d` | Dividers |
| `--dc-control-border` | `138 151 173` | `#8a97ad` | Control boundary (≥ 3:1) |
| `--dc-overlay` | `8 9 11` | `#08090b` | Modal backdrop |
| `--dc-shadow` | `5 6 8` | `#050608` | Shadow tint |
| `--dc-heading` | `240 241 243` | `#f0f1f3` | Headings |
| `--dc-body` | `236 237 239` | `#ecedef` | Body text |
| `--dc-secondary` | `205 209 215` | `#cdd1d7` | Secondary text |
| `--dc-muted` | `179 184 194` | `#b3b8c2` | Muted text |
| `--dc-placeholder` | `164 171 182` | `#a4abb6` | Input placeholder |
| `--dc-disabled` | `146 154 166` | `#929aa6` | Disabled text |
| `--dc-neutral-id` | `192 196 204` | `#c0c4cc` | Neutral identity colour |

Elevation order on standard dark surfaces: **page background < sidebar/header < card < elevated < hover**, with borders lighter still. The `--dc-*` standard surfaces are near-neutral charcoal; the blue channel stays within `max(red, green) + 12` on standard surfaces, keeping the UI charcoal rather than blue.

### 5.2 Dark accent and semantic status

| Token | RGB | Hex |
| --- | --- | --- |
| `--dc-accent` / `--dc-focus-ring` | `63 199 180` | `#3fc7b4` |
| `--dc-accent-hover` | `111 220 205` | `#6fdccd` |
| `--dc-accent-pressed` | `47 174 156` | `#2fae9c` |
| `--dc-accent-soft` | `18 59 53` | `#123b35` |
| `--dc-on-accent` | `7 32 28` | `#07201c` |
| `--dc-accent-disabled` | `40 82 76` | `#28524c` |
| `--dc-accent-disabled-text` | `191 207 204` | `#bfcfcc` |
| `--dc-success` | `110 220 152` | `#6edc98` |
| `--dc-success-soft` | `20 51 36` | `#143324` |
| `--dc-danger` | `242 160 160` | `#f2a0a0` |
| `--dc-danger-soft` | `59 29 34` | `#3b1d22` |
| `--dc-danger-hover` | `247 180 180` | `#f7b4b4` |
| `--dc-danger-pressed` | `230 140 140` | `#e68c8c` |
| `--dc-on-danger` | `26 10 10` | `#1a0a0a` |
| `--dc-warning` / `--dc-favorite` | `244 192 78` | `#f4c04e` |
| `--dc-warning-soft` | `57 44 20` | `#392c14` |
| `--dc-info` | `157 197 237` | `#9dc5ed` |
| `--dc-info-soft` | `32 46 58` | `#202e3a` |

These semantic values never derive from a page family. A page id such as `skill`'s green-olive or `favorites`' rose only changes page atmosphere, not success/danger/warning meaning.

### 5.3 Global dark roles (`themes/dark.css`)

| Role | Maps to |
| --- | --- |
| `--bg` | `var(--dc-bg)` |
| `--surface` | `var(--dc-card)` |
| `--surface-2` | `var(--dc-elevated)` |
| `--surface-hover` | `var(--dc-hover)` |
| `--surface-sidebar` | `var(--dc-sidebar)` |
| `--border` | `var(--dc-border)` |
| `--divider` | `var(--dc-divider)` |
| `--text` | `var(--dc-body)` |
| `--heading` | `var(--dc-heading)` |
| `--text-secondary` | `var(--dc-secondary)` |
| `--muted` | `var(--dc-muted)` |
| `--placeholder` | `var(--dc-placeholder)` |
| `--text-disabled` | `var(--dc-disabled)` |
| `--border-control` | `var(--dc-control-border)` |
| `--focus-ring` | `var(--dc-focus-ring)` |
| `--accent` / `--accent-hover` / `--accent-pressed` / `--accent-soft` | dark teal primitives |
| `--on-accent` / `--accent-disabled` / `--accent-disabled-text` | dark teal primitives |
| `--danger` / `--danger-soft` / `--danger-hover` / `--danger-pressed` / `--on-danger` | dark danger family |
| `--success` / `--success-soft`, `--warning` / `--warning-soft`, `--info` / `--info-soft`, `--favorite` | dark semantic families |
| `--overlay` | `var(--dc-overlay)` |
| `--atmosphere` | `var(--dc-accent)` |
| `--shadow-color` | `var(--dc-shadow)` |

### 5.4 Dark code palette (`tokens.css` → `.dark`)

| Token | RGB | Hex |
| --- | --- | --- |
| `--dc-code-bg` | `17 19 21` | `#111315` |
| `--dc-code-header` | `25 28 32` | `#191c20` |
| `--dc-code-border` | `52 56 62` | `#34383e` |
| `--dc-code-text` | `227 230 235` | `#e3e6eb` |
| `--dc-code-line` (muted) | `147 156 168` | `#939ca8` |
| `--dc-syn-keyword` | `201 167 245` | `#c9a7f5` |
| `--dc-syn-string` | `168 213 162` | `#a8d5a2` |
| `--dc-syn-number` | `237 185 133` | `#edb985` |
| `--dc-syn-comment` | `155 167 180` | `#9ba7b4` |
| `--dc-syn-function` | `141 214 205` | `#8dd6cd` |
| `--dc-syn-operator` | `215 220 227` | `#d7dce3` |
| `--dc-syn-class` | `228 197 140` | `#e4c58c` |

In `.dark`, `--code-*` maps to these `--dc-code-*` primitives, and syntax roles map as follows: `--syn-keyword` and `--syn-control` → `--dc-syn-keyword`; `--syn-string` → `--dc-syn-string`; `--syn-number` → `--dc-syn-number`; `--syn-comment` → `--dc-syn-comment`; `--syn-function` → `--dc-syn-function`; `--syn-type` and `--syn-annotation` → `--dc-syn-class`; `--syn-variable` → `--dc-code-text`; `--syn-punct` → `--dc-syn-operator`. `code.css` adds the dark-only header band/border gradient using `--code-header` and `--code-border`.

### 5.5 Module / topic palette (dark, `tokens.css` → `.dark`)

| Module | Solid RGB | Hex | Soft RGB | Hex |
| --- | --- | --- | --- | --- |
| orange | `251 146 60` | `#fb923c` | `58 31 14` | `#3a1f0e` |
| violet | `167 139 250` | `#a78bfa` | `37 25 74` | `#25194a` |
| blue | `96 165 250` | `#60a5fa` | `18 38 74` | `#12264a` |
| fuchsia | `232 121 249` | `#e879f9` | `59 18 64` | `#3b1240` |
| cyan | `34 211 238` | `#22d3ee` | `12 53 64` | `#0c3540` |
| rose | `251 113 133` | `#fb7185` | `68 18 31` | `#44121f` |
| gold | `250 204 21` | `#facc15` | `56 42 7` | `#382a07` |
| emerald | `52 211 153` | `#34d399` | `11 51 38` | `#0b3326` |
| indigo | `129 140 248` | `#818cf8` | `30 27 75` | `#1e1b4b` |
| lime | `163 230 53` | `#a3e635` | `42 58 10` | `#2a3a0a` |
| sky | `56 189 248` | `#38bdf8` | `11 47 69` | `#0b2f45` |
| stone | `168 162 158` | `#a8a29e` | `42 38 35` | `#2a2623` |

Dark topic mapping also uses `--module-*` and `--ctx-line-alpha` increases from `0.35` to `0.45`. Status `--status-reference` maps to `var(--dc-syn-comment)`; tip/warn callout soft backgrounds map to semantic soft roles.

---

## 6. Page identities — how colour changes page by page

### 6.1 One mechanism for every page

1. `client/src/config/pages.js` defines each page key (`PAGES`) with label, icon, optional `nav`/`admin`/`studio` flags and a `theme` intent object:
   `light(primary, secondary, intensity)` and `dark(depth, elevation)`.
2. `ROUTE_PAGES` maps URL regexes to those keys, first match wins. Dynamic/nested learner routes precede their parents:
   - `/profile` → `profile`; `/settings` and `/settings/:section` → `settings`
   - `/admin/profile` → `admin-profile`; `/admin/settings` and `/admin/settings/:section` → `admin-settings`
   - `/` → `home`
   - `/courses/:courseId/articles/:articleId` → `lesson-reader` (before `/courses` → `courses`)
   - `/courses`, `/courses/:courseId` → `courses`
   - `/skills/:skillId` → `skill`; `/modules/:moduleId` → `module`; `/questions/:questionId` → `question`
   - `/search`, `/prompts`, `/favorites`, `/revision` → `search`, `prompts`, `favorites`, `revision`
   - `/login` and `/admin/login` → `sign-in`
   - `/admin/content`, `/admin/skills`, `/admin/modules`, `/admin/questions`, `/admin/import`, `/admin/backup`, `/admin/api` → matching `admin-*` keys
   - `/admin/questions/new` and `/admin/questions/:id/edit` → `question-editor` (before `/admin/questions` → `admin-questions`)
   - `/admin/learners` shares `admin-dashboard`; `/admin` → `admin-dashboard`
   - anything else → fallback `not-found` (`FALLBACK_PAGE`).
3. `pageForPath(pathname)` strips query/hash and returns the `PAGES` entry; unknown/non-slash values return `not-found`.
4. `AppShell` (learner) and `AdminShell` (owner) call `pageForPath(useLocation().pathname)` and place `data-page={page.key}` on their root `.app-shell`. `LoginPage` and `AdminLoginPage` render outside those shells and set `data-page="sign-in"` on their `.auth-page` root themselves.
5. `pages/identities.css` supplies the matching `[data-page='key']` light block and `.dark [data-page='key']` dark block. Everything below the root inherits the tokens; no page component chooses its own palette.
6. `data-page` is applied once per route, so navigating between pages swaps the atmosphere instantly while components remain unchanged.

`PAGES` keys and `identities.css` blocks are kept in lock-step (25 keys: 21 original plus `profile`, `settings`, `admin-profile`, `admin-settings`); `client/tests/pages.test.js` checks route mapping, `client/tests/pageThemes.test.js` checks the 16-token dark blocks, dark palettes, contrast and safeguards, and `client/tests/preferences.test.js` checks that `shared/backgrounds.js`, `shared/preferences.js` and `config/pages.js` agree on every page key. The light freeze snapshot covers the original page declarations; the four new light page keys are validated separately and reuse existing surface/token families.

**Design system update**: Home, Courses, Search, Revision, Favorites, Module, Question and Sign-in use neutral charcoal chrome. Skill, lesson reader, Prompts, Profile and Settings retain specialized families. The admin dashboard uses neutral chrome with admin cards; other admin screens share the admin foundation. Workspace section overrides are applied through the shared appearance hook, independently for learner/admin and light/dark modes.

### 6.2 Page intent table

| Page key | Route(s) | Light intent (from `PAGES`) | Dark intent | Visible identity |
| --- | --- | --- | --- | --- |
| `profile` | `/profile` | L2 / L4 · balanced | deep | Cool aqua paper; home-family charcoal + teal id |
| `settings` | `/settings`, `/settings/:section` | L2 / L4 · minimal | subtle | Cool aqua paper; search-family charcoal + slate-blue id |
| `admin-profile` | `/admin/profile` | L1 / L4 · structured | structured | Shared admin foundation; dashboard blue id |
| `admin-settings` | `/admin/settings`, `/admin/settings/:section` | L2 / L3 · subtle | subtle | Shared admin foundation; API mint/aqua id |
| `home` | `/` | L2 / L4 · balanced | deep | Cool aqua-charcoal; teal family id |
| `courses` | `/courses`, `/courses/:courseId` | L1 / L4 · structured | deep | Warm amber-charcoal; strongest warm family |
| `lesson-reader` | `/courses/:courseId/articles/:articleId` | L2 / L4 · minimal | deep-soft | Warm paper-charcoal; parchment id for reading |
| `search` | `/search` | L2 / L4 · balanced | subtle | Blue-charcoal; cool slate-blue id |
| `revision` | `/revision` | L1 / L2 · low-saturation | focused | Green-charcoal; mint-green id |
| `favorites` | `/favorites` | L3 / L4 · soft | separated | Plum-charcoal; rose id |
| `prompts` | `/prompts` | L2 / L3 · refreshing | elevated | Violet-charcoal; lavender id |
| `skill` | `/skills/:skillId` | L2 / L3 · refreshing | light-olive | Olive-charcoal; lime-olive id |
| `module` | `/modules/:moduleId` | L1 / L3 · layered | layered | Umber-charcoal; orange-copper id |
| `question` | `/questions/:questionId` | L1 / L4 · very-soft | comfortable | Neutral charcoal; grey id |
| `sign-in` | `/login`, `/admin/login` | L1 / L2 · gradient | balanced | Split green-charcoal → warm end gradient; teal id |
| `admin-dashboard` | `/admin`, `/admin/learners` | L1 / L4 · structured | structured | Shared admin foundation; blue id |
| `admin-content` | `/admin/content` | L2 / L4 · structured | layered | Shared admin foundation; cyan-teal id |
| `admin-skills` | `/admin/skills` | L1 / L3 · structured | structured | Shared admin foundation; sage-green id |
| `admin-modules` | `/admin/modules` | L2 / L3 · structured | layered | Shared admin foundation; sand-orange id |
| `admin-questions` | `/admin/questions` | L1 / L4 · structured | structured | Shared admin foundation; lilac id |
| `question-editor` | `/admin/questions/new`, `/admin/questions/:id/edit` | L1 / L4 · minimal | minimal | Shared admin foundation; neutral grey id |
| `admin-import` | `/admin/import` | L2 / L4 · subtle | subtle | Shared admin foundation; aqua id |
| `admin-backup` | `/admin/backup` | L1 / L4 · subtle | subtle | Shared admin foundation; warm taupe id |
| `admin-api` | `/admin/api` | L2 / L3 · subtle | subtle | Shared admin foundation; mint id |
| `not-found` | unmatched routes | L1 / L4 · minimal | muted | Neutral light; admin foundation + mauve id in dark |

### 6.3 Light page roles — every value in `identities.css`

Each `[data-page='key']` block defines 13 light roles. `--pg-soft` always mirrors `--pg-header-bg` in the current blocks. `--pg-card`, `--pg-surface` and `--pg-input` come from the neutral `:root` fallback (`252 254 255`, `238 244 248`, `247 250 252`) in light mode; the component-level light surfaces supply cards.

Values below are raw RGB triplets in the order:
`bg | bg-2 | grad-start → grad-end | header-bg (= soft) | section | sidebar-bg | hover | border | line | pg | ink`

```text
home           234 244 246 | 236 245 247 | 220 237 241 → 235 245 248 | 221 238 243 | 233 243 246 | 241 248 251 | 228 242 245 | 181 209 219 | 66 132 147 | 54 106 122 | 26 46 64
profile        234 244 246 | 236 245 247 | 220 237 241 → 235 245 248 | 221 238 243 | 233 243 246 | 241 248 251 | 228 242 245 | 181 209 219 | 66 132 147 | 54 106 122 | 26 46 64
settings       235 244 247 | 236 245 247 | 221 238 242 → 235 245 248 | 222 239 243 | 234 243 246 | 242 248 251 | 230 243 245 | 184 210 220 | 66 132 147 | 54 107 123 | 26 46 64
admin-profile  236 243 247 | 237 244 248 | 224 235 243 → 236 244 248 | 226 236 243 | 235 242 247 | 243 248 251 | 232 240 246 | 184 204 220 | 68 106 146 | 65 101 141 | 26 41 64
admin-settings 235 244 247 | 235 245 247 | 225 239 243 → 231 243 247 | 225 241 244 | 233 243 246 | 241 249 251 | 230 243 246 | 185 211 220 | 66 132 147 | 55 108 124 | 26 46 64
courses        235 242 247 | 237 244 248 | 222 232 241 → 236 244 248 | 224 235 243 | 234 241 246 | 242 247 251 | 230 238 245 | 184 204 220 | 68 106 146 | 64 101 140 | 26 41 64
skill          230 241 245 | 233 243 246 | 217 235 240 → 229 242 245 | 218 237 241 | 228 241 244 | 239 248 250 | 224 240 244 | 181 209 219 | 66 132 147 | 53 105 121 | 26 46 64
module         231 240 245 | 232 241 246 | 220 233 241 → 231 241 246 | 220 233 241 | 230 239 245 | 239 246 250 | 226 237 244 | 183 203 219 | 68 106 146 | 64 99 139 | 26 41 64
question       238 244 248 | 238 245 249 | 229 238 245 → 238 245 249 | 231 240 246 | 236 243 247 | 243 248 251 | 234 242 247 | 187 206 221 | 68 106 146 | 67 104 145 | 26 41 64
lesson-reader  241 247 250 | 240 248 250 | 235 244 247 → 239 246 249 | 229 243 245 | 239 247 249 | 246 251 252 | 239 248 250 | 192 214 223 | 66 132 147 | 55 109 125 | 26 46 64
search         235 244 247 | 236 245 247 | 221 238 242 → 235 245 248 | 222 239 243 | 234 243 246 | 242 248 251 | 230 243 245 | 184 210 220 | 66 132 147 | 54 107 123 | 26 46 64
favorites      236 245 248 | 238 246 249 | 227 241 245 → 237 246 249 | 229 243 246 | 235 245 248 | 244 250 252 | 233 246 248 | 189 214 224 | 95 151 167 | 68 108 125 | 32 50 69
revision       236 244 248 | 236 243 248 | 229 238 244 → 234 243 246 | 228 238 244 | 234 241 246 | 243 247 251 | 233 241 246 | 189 208 222 | 68 106 146 | 65 102 142 | 26 41 64
prompts        231 242 246 | 233 243 246 | 218 236 241 → 230 242 246 | 219 237 241 | 229 241 245 | 239 248 250 | 225 240 244 | 182 210 219 | 66 132 147 | 53 105 121 | 26 46 64
sign-in        234 242 246 | 234 242 246 | 221 233 240 → 222 236 241 | 223 235 242 | 225 235 243 | 239 245 249 | 225 235 243 | 179 200 218 | 68 106 146 | 64 101 140 | 26 41 64
admin-dashboard 236 243 247 | 237 244 248 | 224 235 243 → 236 244 248 | 226 236 243 | 235 242 247 | 243 248 251 | 232 240 246 | 184 204 220 | 68 106 146 | 65 101 141 | 26 41 64
admin-content  236 244 247 | 237 245 248 | 225 239 243 → 235 245 248 | 225 241 243 | 234 244 246 | 243 249 251 | 231 244 246 | 184 210 220 | 66 132 147 | 55 108 124 | 26 46 64
admin-skills   234 242 246 | 236 243 247 | 224 235 242 → 231 242 247 | 224 236 243 | 232 241 246 | 241 247 251 | 229 239 245 | 185 205 220 | 68 106 146 | 65 101 141 | 26 41 64
admin-modules  234 244 246 | 235 245 247 | 223 238 243 → 231 243 247 | 224 240 243 | 232 243 246 | 241 249 251 | 229 243 245 | 185 211 220 | 66 132 147 | 54 107 123 | 26 46 64
admin-questions 237 244 248 | 238 244 248 | 227 237 244 → 237 245 249 | 228 238 244 | 236 243 247 | 243 248 252 | 233 241 247 | 185 205 220 | 68 106 146 | 65 102 142 | 26 41 64
question-editor 240 246 249 | 240 246 249 | 235 242 247 → 240 247 250 | 230 238 245 | 239 245 249 | 245 250 253 | 237 244 248 | 190 208 222 | 68 106 146 | 66 103 143 | 26 41 64
admin-import   238 245 248 | 238 246 248 | 228 241 244 → 237 245 249 | 228 242 245 | 236 244 247 | 243 250 252 | 233 244 247 | 185 211 220 | 66 132 147 | 55 109 125 | 26 46 64
admin-backup   237 244 248 | 238 244 248 | 228 237 244 → 237 245 249 | 228 238 244 | 236 243 247 | 243 248 252 | 233 241 247 | 185 205 220 | 68 106 146 | 65 102 142 | 26 41 64
admin-api      235 244 247 | 235 245 247 | 225 239 243 → 231 243 247 | 225 241 244 | 233 243 246 | 241 249 251 | 230 243 246 | 185 211 220 | 66 132 147 | 55 108 124 | 26 46 64
not-found      240 246 249 | 240 246 249 | 235 242 247 → 240 247 250 | 230 238 245 | 239 245 249 | 245 250 253 | 237 244 248 | 190 208 222 | 68 106 146 | 66 103 143 | 26 41 64
```

Light roles are subtle: all pages now share a consistent charcoal + teal design system. The per-page background colour variations have been removed — all pages use the same global light palette (`#F7FAFC` background, `#0D7469` teal accent). The subtle RGB differences that remain are only in the identity ink colour (`--pg:`) which still varies slightly per page to provide mild visual distinction while using the same base token (`var(--dc-body)`). That deliberate subtlety is what the frozen light snapshot protects, and the standardized values ensure the snapshot reflects the new consistent design system.

### 6.4 Dark page families — exact values

Every `.dark [data-page='key']` block uses the same 16-role shape. The mappings are:

| Page role | Maps to |
| --- | --- |
| `--pg-bg`, `--pg-bg-2`, `--pg-section` | the page's `-bg` primitive. Sign-in is the exception: `--pg-bg` → `--dk-sign-in-bg`, while `--pg-bg-2` and `--pg-section` → `--dk-sign-in-bg-end`. |
| `--pg-grad-start`, `--pg-grad-end`, `--pg-header-bg`, `--pg-soft`, `--pg-sidebar-bg` | the page's `-sidebar` primitive. On sign-in, `--pg-grad-start`/header/soft/sidebar use `--dk-sign-in-sidebar` and `--pg-grad-end` uses `--dk-sign-in-bg-end`. |
| `--pg-hover` | `-hover` |
| `--pg-border` | `-border` |
| `--pg-line`, `--pg` | `-id` |
| `--pg-ink` | `var(--dc-heading)` |
| `--pg-card` | `-card` |
| `--pg-surface` | `-elevated` |
| `--pg-input` | the page's `-sidebar` primitive |

**Learner and sign-in families** (`palette.css`):

| Page key | Prefix | bg | sidebar | card | elevated | hover | border | id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `home` | `--dk-home-*` | `14 21 22` `#0e1516` | `19 28 30` `#131c1e` | `24 35 37` `#182325` | `29 42 44` `#1d2a2c` | `33 48 51` `#213033` | `53 73 77` `#35494d` | `92 214 200` `#5cd6c8` |
| `courses` | `--dk-courses-*` | `23 19 14` `#17130e` | `30 25 19` `#1e1913` | `37 31 23` `#251f17` | `44 37 27` `#2c251b` | `50 42 31` `#322a1f` | `84 71 47` `#54472f` | `232 185 74` `#e8b94a` |
| `lesson-reader` | `--dk-lesson-reader-*` | `22 21 19` `#161513` | `27 26 23` `#1b1a17` | `33 31 28` `#211f1c` | `38 36 33` `#262421` | `43 41 37` `#2b2925` | `68 65 58` `#44413a` | `217 201 163` `#d9c9a3` |
| `search` | `--dk-search-*` | `18 21 26` `#12151a` | `23 27 33` `#171b21` | `29 34 41` `#1d2229` | `34 40 49` `#222831` | `39 46 56` `#272e38` | `60 70 85` `#3c4655` | `157 184 214` `#9db8d6` |
| `revision` | `--dk-revision-*` | `14 22 17` `#0e1611` | `19 30 23` `#131e17` | `24 38 29` `#18261d` | `29 45 34` `#1d2d22` | `33 52 39` `#213427` | `54 83 63` `#36533f` | `111 214 160` `#6fd6a0` |
| `favorites` | `--dk-favorites-*` | `25 15 19` `#190f13` | `32 20 26` `#20141a` | `40 26 32` `#281a20` | `47 31 38` `#2f1f26` | `53 35 43` `#35232b` | `90 58 70` `#5a3a46` | `242 139 168` `#f28ba8` |
| `prompts` | `--dk-prompts-*` | `21 17 25` `#151119` | `27 22 32` `#1b1620` | `34 28 40` `#221c28` | `40 33 47` `#28212f` | `45 37 54` `#2d2536` | `75 63 92` `#4b3f5c` | `188 162 255` `#bca2ff` |
| `skill` | `--dk-skill-*` | `19 22 8` `#131608` | `25 29 12` `#191d0c` | `32 37 17` `#202511` | `38 44 20` `#262c14` | `43 51 23` `#2b3317` | `74 86 40` `#4a5628` | `184 218 92` `#b8da5c` |
| `module` | `--dk-module-*` | `26 18 14` `#1a120e` | `33 23 19` `#211713` | `41 29 23` `#291d17` | `48 35 28` `#30231c` | `55 40 32` `#372820` | `92 66 52` `#5c4234` | `240 160 112` `#f0a070` |
| `question` | `--dk-question-*` | `19 20 21` `#131415` | `24 26 28` `#181a1c` | `30 32 34` `#1e2022` | `36 39 42` `#24272a` | `39 42 45` `#272a2d` | `60 64 69` `#3c4045` | `192 196 204` `#c0c4cc` |
| `sign-in` | `--dk-sign-in-*` | `14 21 22` `#0e1516` (end `23 19 14` `#17130e`) | `19 28 30` `#131c1e` | `24 35 37` `#182325` | `29 42 44` `#1d2a2c` | `33 48 51` `#213033` | `53 73 77` `#35494d` | `92 214 200` `#5cd6c8` |
| `profile` | reuses `--dk-home-*` | `14 21 22` `#0e1516` | `19 28 30` `#131c1e` | `24 35 37` `#182325` | `29 42 44` `#1d2a2c` | `33 48 51` `#213033` | `53 73 77` `#35494d` | `92 214 200` `#5cd6c8` |
| `settings` | reuses `--dk-search-*` | `18 21 26` `#12151a` | `23 27 33` `#171b21` | `29 34 41` `#1d2229` | `34 40 49` `#222831` | `39 46 56` `#272e38` | `60 70 85` `#3c4655` | `157 184 214` `#9db8d6` |

New profile/settings light blocks declare the same 13 light roles (no extra light-only values); their dark blocks map onto existing charcoal families rather than adding new `--dk-*` primitives. `admin-profile` uses the shared admin foundation + dashboard identity; `admin-settings` uses the shared admin foundation + API identity.

**Design system update**: Home, Courses, Search, Revision, Favorites, Module, Question and Sign-in use neutral charcoal chrome. Skill, lesson reader, Prompts, Profile and Settings retain specialized families. The admin dashboard uses neutral chrome with admin cards; other admin screens share the admin foundation. Workspace section overrides are applied through the shared appearance hook, independently for learner/admin and light/dark modes.

Notes:

- `question` intentionally equals the global charcoal defaults (`--dc-bg`, `--dc-sidebar`, `--dc-card`, `--dc-elevated`, `--dc-hover`, `--dc-border`, `--dc-neutral-id`). It is the neutral learner page.
- `sign-in` shares the home family anchors but adds `--dk-sign-in-bg-end` so the auth page's gradient moves from green-charcoal to warm charcoal.
- Every family keeps the same luminance sequence: `bg < sidebar < card < elevated < hover < border`, with the identity colour reserved for text/icons/lines.

**Admin foundation and identity colours**:

All admin pages (`admin-dashboard`, `admin-profile`, `admin-content`, `admin-skills`, `admin-modules`, `admin-questions`, `question-editor`, `admin-import`, `admin-backup`, `admin-api`, `admin-settings`) share:

| Role | Primitive | RGB | Hex |
| --- | --- | --- | --- |
| background / section | `--dk-admin-bg` | `18 19 22` | `#121316` |
| sidebar / header / gradient / soft / input | `--dk-admin-sidebar` | `23 25 29` | `#17191d` |
| card | `--dk-admin-card` | `29 31 36` | `#1d1f24` |
| elevated / surface | `--dk-admin-elevated` | `36 39 45` | `#24272d` |
| hover | `--dk-admin-hover` | `39 42 49` | `#272a31` |
| border | `--dk-admin-border` | `58 62 70` | `#3a3e46` |

Only `--pg-line` / `--pg` changes per admin identity:

| Page key | Identity primitive | RGB | Hex |
| --- | --- | --- | --- |
| `admin-dashboard` | `--dk-admin-dashboard-id` | `143 180 217` | `#8fb4d9` |
| `admin-profile` | `--dk-admin-dashboard-id` | `143 180 217` | `#8fb4d9` |
| `admin-content` | `--dk-admin-content-id` | `124 199 201` | `#7cc7c9` |
| `admin-skills` | `--dk-admin-skills-id` | `169 201 143` | `#a9c98f` |
| `admin-modules` | `--dk-admin-modules-id` | `217 168 124` | `#d9a87c` |
| `admin-questions` | `--dk-admin-questions-id` | `201 169 217` | `#c9a9d9` |
| `question-editor` | `--dk-question-editor-id` | `184 190 200` | `#b8bec8` |
| `admin-import` | `--dk-admin-import-id` | `134 201 191` | `#86c9bf` |
| `admin-backup` | `--dk-admin-backup-id` | `201 183 154` | `#c9b79a` |
| `admin-api` | `--dk-admin-api-id` | `126 208 196` | `#7ed0c4` |
| `admin-settings` | `--dk-admin-api-id` | `126 208 196` | `#7ed0c4` |
| `not-found` (outside admin shell) | `--dk-not-found-id` | `199 169 184` | `#c7a9b8` |

`not-found` in dark mode reuses the admin foundation (identities.css) with the muted mauve identity; in light mode it is the neutral fallback-like page.

### 6.5 Dark bridge and page helpers

At the end of `identities.css`:

```css
.dark [data-page] {
  --bg: var(--pg-bg);
  --surface: var(--pg-card);
  --surface-2: var(--pg-hover);
  --surface-hover: var(--pg-hover);
  --surface-sidebar: var(--pg-sidebar-bg);
  --divider: var(--pg-border);
  --border: var(--pg-border);
}
```

So in dark mode the generic surface utilities used across components resolve to the active page's family instead of the global defaults. Anything not bridged (text, accent, semantic colours, code) stays global or layer-4 controlled.

Helper classes in `identities.css` let markup consume page roles directly:

| Class | Style |
| --- | --- |
| `.page-text` | `color: rgb(var(--pg))` |
| `.page-ink` | `color: rgb(var(--pg-ink))` |
| `.page-bg` | `background-color: rgb(var(--pg-soft))` |
| `.page-tile` | `background-color: rgb(var(--pg-soft)); color: rgb(var(--pg))` |
| `.page-bar` | `background-color: rgb(var(--pg))` |
| `.page-border` | `border-color: rgb(var(--pg-line) / var(--pg-line-alpha))` |

### 6.6 Where each page role is consumed

| Consumer | CSS file / class | Tokens used |
| --- | --- | --- |
| Whole app/page atmosphere | `shell.css` `.app-shell` | `--pg-bg`, `--pg-bg-2`, `--pg-grad-start`, `--pg-grad-end` in three background layers (`radial` top-left, `radial` top-right, vertical base wash) |
| Desktop sidebar | `.app-sidebar` + `Sidebar` markup | `--pg-sidebar-bg`, `--pg-border`, `--pg-grad-start` (subtle radial), `--pg-hover` for active/hover items |
| Mobile drawer | `.app-drawer-panel` | `--pg-sidebar-bg`, `--pg-border` |
| Mobile top bar | `.app-mobile-header` | `--pg-header-bg / 0.96`, `--pg-border`, blur |
| Mobile bottom nav | `.app-mobile-nav`, `.app-mobile-tab` | `--pg-header-bg / 0.96`, `--pg-border`, `--pg-hover / 0.65`; active tab uses `.page-text`/page tokens |
| Footer and dividers | `.app-footer`, `.app-shell-divider` | `--pg-border` |
| Page headers | `.page-header`, `.page-header .page-tile` | `--pg-border`, `--pg-header-bg`, `--pg-soft`, `--pg-section`, `--pg-grad-start / 0.35` |
| Admin strip / studio labels | `admin.css`, `AdminShell` | page roles via `--pg-*` helpers and surfaces |
| Auth screens | `.auth-page`, `.auth-card` | full-page page gradient from `--pg-bg`, `--pg-bg-2`, `--pg-grad-start`, `--pg-grad-end`; card uses `--surface` (which the dark bridge maps to `--pg-card`) and `--pg-border` |
| Dark form fields | `forms.css` `.dark input[class]` etc. | `--pg-input` background, `--text`, `--placeholder`, `--border-control` |
| Reader TOC / syllabus rows | `reader.css` | TOC links use page/global text plus `--ctx` hover; syllabus active row uses `--ctx-soft` and `--ctx`; progress uses `--ctx` gradient on `--border` track |
| Resizable handle | `reader.css` `.split-panel-handle` | `--border` for the bar, `--ctx-soft` on hover/active, `--ctx` for bar/outline emphasis |
| Code blocks | `code.css` + `tokens.css` | `--code-*` and `--syn-*` only — never `--pg*` |

The pattern is consistent: **page tokens paint the environment; semantic/topic tokens paint meaning; code tokens paint code.**

### 6.7 Page-by-page summary of the colour change

1. **Home (`/`)** — light `L2 / L4`: a cool aqua wash (`234 244 246` background, `221 238 243` header). Dark: deep teal-charcoal (`#0e1516` bg, `#131c1e` sidebar) with a bright teal identity (`#5cd6c8`). The shell gradient feels teal-tinted; cards lift to `#182325` and hover to `#213033`.
2. **Courses (`/courses`, `/courses/:courseId`)** — light `L1 / L4`: cooler blue-leaning paper (`235 242 247`, header `224 235 243`). Dark: the warmest family, dark amber-charcoal (`#17130e`) with amber identity (`#e8b94a`) and warm borders (`#54472f`). This helps course lists/overview feel distinct from the neutral reader.
3. **Lesson reader (`/courses/:courseId/articles/:articleId`)** — light `L2 / L4`: minimal pale cool page. Dark: warm paper-charcoal (`#161513` bg, `#1b1a17` sidebar) with parchment identity (`#d9c9a3`), quieter than Courses so long reading stays low-glare.
4. **Search (`/search`)** — light `L2 / L4`: cool aqua page. Dark: blue-charcoal (`#12151a`) with slate-blue identity (`#9db8d6`) and cool borders (`#3c4655`).
5. **Revision (`/revision`)** — light `L1 / L2` low-saturation. Dark: green-charcoal (`#0e1611`) with mint identity (`#6fd6a0`); distinct from the olive Skill family.
6. **Favorites (`/favorites`)** — light `L3 / L4` soft. Dark: plum-charcoal (`#190f13`) with rose identity (`#f28ba8`).
7. **Prompts (`/prompts`)** — light `L2 / L3` refreshing. Dark: violet-charcoal (`#151119`) with lavender identity (`#bca2ff`).
8. **Skill (`/skills/:skillId`)** — light `L2 / L3`. Dark: olive-charcoal (`#131608`) with lime-olive identity (`#b8da5c`).
9. **Module (`/modules/:moduleId`)** — light `L1 / L3` layered. Dark: umber-charcoal (`#1a120e`) with copper-orange identity (`#f0a070`), matching its warm family depth.
10. **Question (`/questions/:questionId`)** — light `L1 / L4` very soft. Dark: neutral charcoal (`#131415` / `#181a1c` / `#1e2022`) with grey identity (`#c0c4cc`). It has no hue tint and acts as the default dark look.
11. **Sign-in (`/login`, `/admin/login`)** — light `L1 / L2` gradient: full-page layered gradient from `--pg-bg`, `--pg-bg-2`, `--pg-grad-start`, `--pg-grad-end`; card uses `--surface` and `--pg-border`. Dark: `--pg-bg` `#0e1516` → `--pg-bg-2`/`--pg-section` `#17130e`, with `--pg-grad-start` `#131c1e` → `--pg-grad-end` `#17130e` and teal identity (`#5cd6c8`); the card uses `#182325` (`--dk-sign-in-card`) and the elevated surface `#1d2a2c` (`--dk-sign-in-elevated`).
12. **Admin screens** — light pages use varied cool `L1/L2/L3/L4` combinations, headers and borders. Dark: every admin page shares the same charcoal foundation (`#121316` bg, `#17191d` sidebar, `#1d1f24` card, `#24272d` elevated, `#272a31` hover, `#3a3e46` border). Switching admin pages does not repaint the shell; only the page identity accent (`--pg`/`--pg-line`, e.g. blue for Dashboard, cyan for Content, sage for Skills, sand for Modules, lilac for Questions, neutral for Question editor, aqua for Import, taupe for Backup, mint for API) changes. `question-editor`, `admin-content` and `admin-import` are also flagged `studio: true` so the Admin strip labels them `Studio` instead of `Admin`.
13. **Not found** — light neutral paper; dark reuses the admin charcoal foundation with mauve identity (`#c7a9b8`), so an unknown route stays calm and clearly outside normal content.
14. **Profile (`/profile`, `/admin/profile`)** — learner light reuses home cool paper (`L2 / L4`); learner dark reuses the home charcoal family with teal identity (`#5cd6c8`). Owner admin variant shares the admin foundation and dashboard blue identity (`#8fb4d9`) with structured light roles (`L1 / L4`).
15. **Settings (`/settings`, `/settings/:section`, `/admin/settings/:section`)** — learner light reuses search paper (`L2 / L4`); learner dark reuses the search charcoal family with slate-blue identity (`#9db8d6`). Owner admin variant shares the admin foundation with API mint identity (`#7ed0c4`) and subtle light roles (`L2 / L3`). Settings panels use ordinary surface/form/semantic tokens; selected navigation and controls use `--accent-soft`/`--accent`, so appearance/background preferences do not alter these page identities.

Routes `/admin/learners` intentionally reuse `admin-dashboard` instead of adding a new snapshot-covered identity; the page still has its own route and screen.

### 6.8 Independent background palette and renderer

Page identity (`--pg*`) and the user-selectable background (`--page-bg-*`) are separate systems. Page identity paints surfaces, cards, borders and shell chrome; the background renderer paints only the page/shell backdrop from `--page-bg-foundation`, `--page-bg-primary`, `--page-bg-secondary`, `--page-bg-glow` and `--page-bg-ambient`. Background files never redefine `--surface`, `--accent`, danger/success/warning or code/syntax colours.

**Dark supplied palette** (`themes/background-palette.css`): foundations plus 21 RGB colours:

| Token | RGB | Hex | Token | RGB | Hex |
| --- | --- | --- | --- | --- | --- |
| `--bg-dark-foundation` | `18 18 18` | `#121212` | `--bg-light-foundation` | `248 250 252` | `#f8fafc` |
| `--bg-palette-deep-blue` | `0 70 135` | `#004687` | `--bg-palette-sky-blue` | `0 191 255` | `#00bfff` |
| `--bg-palette-ocean-blue` | `0 90 156` | `#005a9c` | `--bg-palette-light-sky` | `135 206 250` | `#87cefa` |
| `--bg-palette-royal-blue` | `14 51 134` | `#0e3386` | `--bg-palette-light-blue` | `173 216 230` | `#add8e6` |
| `--bg-palette-powder-blue` | `176 224 230` | `#b0e0e6` | `--bg-palette-steel-blue` | `70 130 180` | `#4682b4` |
| `--bg-palette-cyan` | `0 255 255` | `#00ffff` | `--bg-palette-deep-purple` | `60 0 97` | `#3c0061` |
| `--bg-palette-royal-purple` | `110 0 179` | `#6e00b3` | `--bg-palette-violet` | `105 0 170` | `#6900aa` |
| `--bg-palette-lavender` | `216 153 255` | `#d899ff` | `--bg-palette-burnt-orange` | `190 81 3` | `#be5103` |
| `--bg-palette-copper-brown` | `140 76 31` | `#8c4c1f` | `--bg-palette-slate-blue` | `109 129 150` | `#6d8196` |
| `--bg-palette-pastel-blue` | `173 204 237` | `#adcced` | `--bg-palette-slate-grey` | `84 99 115` | `#546373` |
| `--bg-palette-charcoal` | `54 64 74` | `#36404a` | `--bg-palette-cream` | `237 232 208` | `#ede8d0` |
| `--bg-palette-warm-stone` | `201 197 177` | `#c9c5b1` | `--bg-light-reading` | `250 250 245` | `#fafaf5` |

**Light ground/glow pairs** (primary, glow, end; all in `background-palette.css`):

| Family | Primary | Glow | End |
| --- | --- | --- | --- |
| ocean | `234 244 255` | `173 204 237` | `248 251 255` |
| royal | `237 241 255` | `184 200 245` | `248 250 255` |
| cyan | `232 250 252` | `176 224 230` | `247 253 254` |
| lavender | `245 237 255` | `216 153 255` | `252 249 255` |
| peach | `255 241 230` | `244 196 159` | `255 250 245` |
| steel | `234 240 246` | `173 216 230` | `248 250 252` |
| ivory | `247 244 232` | `237 232 208` | `255 253 248` |
| sage | `237 246 238` | `187 220 196` | `248 252 248` |
| rose | `252 238 243` | `240 185 208` | `255 250 252` |
| slate | `238 241 245` | `196 206 218` | `250 251 252` |
| indigo | `238 240 255` | `199 206 248` | `250 250 255` |
| blue-lavender | `237 241 255` | `216 196 248` | `248 251 255` |
| reading | `250 250 245` | `237 232 208` | `255 255 255` |

`background-defaults.css` also defines light admin defaults: dashboard `237 244 255` / glow `173 204 237`; content `239 249 251` / `176 224 230`; skills `240 247 242` / `197 227 205`; modules `255 245 235` / `244 196 159`; questions `246 240 255` / `220 197 245`; question editor `245 246 252` / `199 206 248`; import `237 249 248` / `184 226 221`; backup `250 247 237` / `237 232 208`; API `241 244 247` / `196 206 218`. Their light secondary is `--bg-light-slate-end` (`250 251 252`).

**Selectable presets** (`shared/backgrounds.js`, identifiers only):

- Dark: `neutral-dark`, `ocean-blue`, `royal-midnight`, `cyan-atmosphere`, `purple-nebula`, `violet-night`, `burnt-sunset`, `copper-night`, `steel-blue`, `slate-atmosphere`, `warm-midnight`.
- Light: `classic-light`, `neutral-light`, `ocean-mist`, `royal-sky`, `cyan-breeze`, `lavender-dream`, `peach-sunset`, `steel-mist`, `warm-ivory`, `soft-sage`, `rose-cloud`, `silver-slate`, `soft-indigo`, `blue-lavender`.
- Legacy migration aliases (valid inputs, preserved originals): `mint` → `cyan-atmosphere` / `cyan-breeze`; `sky` → `ocean-blue` / `ocean-mist`; `lavender` → `purple-nebula` / `lavender-dream`; `rose` → `copper-night` / `rose-cloud`; `peach` → `burnt-sunset` / `peach-sunset`; `lemon` → `warm-midnight` / `warm-ivory`; `sage` → `steel-blue` / `soft-sage`; `slate` → `slate-atmosphere` / `silver-slate` (dark / light). Legacy rendering disables decorative glow/pattern layers and uses a flat primary wash.

**Page defaults** (`data-bg-default='true'`, applied only while Page Default is selected). `shared/backgrounds.js` defines `[dark, light, effect]` per page key:

| Page | Dark | Light | Effect |
| --- | --- | --- | --- |
| `home` | `ocean-blue` | `ocean-mist` | `aurora` |
| `profile` | `ocean-blue` | `ocean-mist` | `spotlight` |
| `settings` | `slate-atmosphere` | `silver-slate` | `minimal` |
| `admin-profile` | `royal-midnight` | `royal-sky` | `spotlight` |
| `admin-settings` | `slate-atmosphere` | `silver-slate` | `minimal` |
| `courses` | `royal-midnight` | `royal-sky` | `gradient` |
| `lesson-reader` | `steel-blue` | `warm-ivory` | `minimal` |
| `search` | `cyan-atmosphere` | `cyan-breeze` | `spotlight` |
| `revision` | `purple-nebula` | `soft-sage` | `mesh` |
| `favorites` | `copper-night` | `rose-cloud` | `mesh` |
| `prompts` | `purple-nebula` | `lavender-dream` | `aurora` |
| `skill` | `steel-blue` | `steel-mist` | `spotlight` |
| `module` | `burnt-sunset` | `peach-sunset` | `gradient` |
| `question` | `royal-midnight` | `soft-indigo` | `minimal` |
| `sign-in` | `royal-midnight` | `blue-lavender` | `aurora` |
| `not-found` | `slate-atmosphere` | `silver-slate` | `minimal` |
| `admin-dashboard` | `ocean-blue` | `ocean-mist` | `gradient` |
| `admin-content` | `cyan-atmosphere` | `cyan-breeze` | `minimal` |
| `admin-skills` | `steel-blue` | `soft-sage` | `gradient` |
| `admin-modules` | `copper-night` | `peach-sunset` | `gradient` |
| `admin-questions` | `purple-nebula` | `lavender-dream` | `gradient` |
| `question-editor` | `royal-midnight` | `soft-indigo` | `minimal` |
| `admin-import` | `cyan-atmosphere` | `cyan-breeze` | `spotlight` |
| `admin-backup` | `warm-midnight` | `warm-ivory` | `gradient` |
| `admin-api` | `slate-atmosphere` | `silver-slate` | `minimal` |

**Renderer behaviour** (`layouts/background-effects.css` + `usePageBackground.js`):

- `usePageBackground(page)` reads the resolved theme and page preferences and returns `data-bg`, `data-bg-default`, `data-bg-legacy`, `data-bg-effect`, `data-bg-position`, `data-bg-direction` and inline `--bg-intensity` / `--bg-glow-intensity` (slider `0–100` maps to `0–1`). `AppShell`, `AdminShell`, auth pages and preview/swatches consume these attributes on the root.
- Base opacity limits: light primary `1`, secondary `1`, glow `0.18`, ambient `0.05`; dark primary `0.32`, secondary `0.10`, glow `0.035`, ambient `0.015`. Admin/studio pages reduce glow (`0.08` light, `0.025` dark); reading pages use quieter glow (`0.04` light, `0.015` dark) and reading dark primary/secondary `0.16`/`0.04`. `100%` slider value therefore means the bounded design maximum, not an opaque bright colour.
- The background stack is: foundation colour → optional grid pattern (two linear-gradient lines, 32px cells, glow at 0.025) → glow elliptical radial gradient (58% stop) → ambient radial gradient (65% stop) → linear gradient at `--page-bg-angle` using primary/secondary and their bounded opacities. `background-attachment: scroll`.
- Effects: `gradient` and `minimal` remove glow/ambient; `spotlight` removes ambient; `mesh` moves the ambient ellipse to 65%/75%; `grid` adds the 32px pattern; `aurora` (page-default effect on several pages) keeps glow + ambient with no pattern. Effects never animate.
- Position (`top-left`, `top-center`, `top-right`, `center`, `bottom-left`, `bottom-right`) moves the glow ellipse; direction (`diagonal` 145deg, `reverse` 35deg, `horizontal` 90deg, `vertical` 180deg) changes the linear-gradient angle.
- Neutral presets (`neutral-dark` / `neutral-light`) zero primary/secondary opacity and remove decorative layers. `html[data-decorations='off']` disables all decorative layers. `classic-light` restores the preserved original `--pg-bg`/`--pg-grad-start`/`--pg-grad-end` gradient (and loses it when decorations are off).
- Below 640 px, `--bg-mobile: 0.65` scales glow/ambient down. `prefers-reduced-motion` removes background transitions. Preview changes stay local until Apply; the quick picker applies immediately; Apply-all/reset require confirmation and affect only the selected theme.

### 6.9 Profile and settings page colour summary

- **Profile** (`/profile`, `/admin/profile`) reuses the home charcoal family in learner view (teal identity) and the shared admin foundation with dashboard blue in admin view. Light blocks use the home/admin-dashboard cool paper roles; avatar initials sit on `--accent-soft` with `--accent` text, cards use normal `--surface` tokens.
- **Settings** (`/settings`, `/admin/settings`) reuses the search charcoal family in learner view (slate-blue identity) and the shared admin foundation with API mint in admin view. Light blocks use the search/admin-api cool paper roles. Settings controls consume the same `--surface`, `--border-control`, `--text`, `--accent` and `--muted` tokens as every other form; appearance/background records add data attributes, not new colour roles.
- The four identity blocks intentionally add no new light palette values and no new dark primitives, keeping the frozen light declaration snapshot and dark charcoal families intact; `background-presets.css`/`background-defaults.css` separately provide their selectable page backgrounds.

---

## 7. How the colours align with each other

### 7.1 Layer separation rules

1. **Primitives feed themes only.** `--l*`, `--dc-*`, `--dk-*` and `--bg-*` are raw inputs. Component CSS references semantic tokens, page tokens or renderer variables, never raw primitives.
2. **Global roles own meaning.** Accent, focus, danger, success, warning, info and favourite come from layer 2. Page identity and background presets never define them, so a red error stays red on the green `skill` page and over any selected gradient.
3. **Page blocks own atmosphere only.** Every `[data-page]` block changes only `--pg*` roles. No page block sets `--accent`, `--danger`, a module colour or a syntax colour. The four new profile/settings blocks reuse existing light roles and dark families.
4. **Backgrounds own only the backdrop.** `data-bg*` and `--page-bg-*` paint the shell/auth background stack; they never feed `--surface`, `--card`, `--border`, `--accent`, semantic or code roles. Cards, editors, dialogs and forms stay opaque so content contrast does not depend on the chosen gradient. Rendered-pixel contrast is checked for every preset at maximum intensity.
4. **One token name per role across themes.** Light and dark use the same names (`--bg`, `--surface`, `--text`, `--border`, `--pg-*`); only their values change. This is why components need no theme branching except the intentional dark-only input/code refinements.
5. **Code is a separate island.** `--code-*` / `--syn-*` are independent of the page, selected background and (for surfaces) the app theme. The code block stays dark in light mode and switches to its own charcoal/VS Code-dark palette in dark mode.
6. **Page families use a shared luminance grammar.** In dark mode, each family keeps `bg < sidebar < card < elevated < hover`, with borders above and identity colours as the readable accent. This keeps cards/hover/inputs aligned even though hues differ.
7. **Contrast targets stay global.** Body text targets ≥ 7:1, normal text ≥ 4.5:1, large text/icons/UI boundaries ≥ 3:1. Control borders use the dedicated `--border-control` roles (`#738599` light, `#8a97ad` dark) rather than the softer decorative border, so inputs remain distinguishable on every surface. Focus rings use `--focus-ring` with a visible outline.
8. **Alpha comes from tokens.** Translucent effects are written as `rgb(var(--token) / alpha)`, allowing one colour value to produce soft backgrounds, hover washes and borders. Background opacity multipliers are bounded in `background-effects.css`.
9. **Light mode is frozen.** Light primitives, global roles and original light page blocks are snapshot-tested. New UI should consume existing tokens; changing existing light values requires an explicit snapshot update. The four new page keys are permitted and validated separately.
10. **No colour literals in JS/JSX.** Components use semantic classes/tokens; `shared/backgrounds.js` carries identifiers only. No new `!important`. Dark and background primitives stay centralised in their theme files.

### 7.2 Example resolution

On `/modules/123` in dark mode:

- `AppShell` sets `data-page="module"`.
- `html` carries `.dark`, so `.dark [data-page='module']` wins and sets `--pg-bg: var(--dk-module-bg)` etc.
- `.app-shell` paints its backing from the independent background renderer (`background-color` + pattern/glow/ambient/gradient stack using `--page-bg-*`), while the shell/sidebar/cards continue to use the page family's `--pg-*` roles.
- `.app-sidebar` paints `rgb(var(--pg-sidebar-bg))` = `--dk-module-sidebar` (`#211713`).
- Because of the dark bridge, `bg-surface` inside the page resolves to `--surface` → `--pg-card` → `--dk-module-card` (`#291d17`), and `border-line` resolves to `--dk-module-border`.
- A danger button still uses `--danger` from `.dark` (`#f2a0a0`), not anything orange.
- A code block uses `--code-*` (`#111315` background) untouched by the module family.
- Inside the lesson, `data-module="rose"` re-points `--ctx*` to `--module-rose` dark values, so progress/TOC accents follow the module, not the page.

### 7.3 Topic and module context (`--ctx*`)

`tokens.css` defines defaults `--topic`, `--topic-soft`, `--topic-line` from the accent, then `--ctx: var(--topic)`, `--ctx-soft: var(--topic-soft)`, `--ctx-line: var(--topic-line)`.

`learning/topics.css` maps `[data-topic='java'|'dsa'|'sql'|'backend'|'cs'|'placement'|'aptitude']` and `[data-module='...']` onto the module tokens. Components only read `--ctx`, `--ctx-soft` and `--ctx-line` (plus `--ctx-line-alpha`). `data-module` wins over `data-topic` because its rules appear later with the same specificity, and both are scoped to the element that carries the attribute. That is how module colour overrides topic colour without components knowing the mapping.

### 7.4 Native controls, forms and dark-only refinements

- `forms.css` gives unfocused text-like inputs/selects/textareas a ≥ 3:1 boundary via `--border-control`.
- Checkboxes, radios and ranges use `accent-color: rgb(var(--accent))`.
- `.study-check` reserves a `2.25rem` hit block, enlarged to `2.75rem` under 640 px or coarse pointers.
- Dark-only rules give fields `background-color: rgb(var(--pg-input))` (the active page's sidebar/header primitive, inset against cards), `color: rgb(var(--text))`, and placeholder/disabled styling from dark roles. Light fields are untouched.
- Under 640 px or coarse pointers, fields use `1rem` font size (prevents zoom on mobile) and buttons/summary get `min-height: 2.75rem`.
- `settings.css` adds interface preferences without changing colour tokens: `data-font-size` sets root `font-size` (93.75% / 100% / 112.5% / 125%); `data-reading-font-size` and `data-reading-line-height` adjust `.prose-answer`; `data-density` adjusts `.app-main` block padding and settings gaps; `data-animations='false'` disables animation/transition/scroll-behavior; `data-decorations='off'` disables background layers. Settings forms keep the same semantic roles (`--surface`, `--border-control`, `--text`, `--accent`, `--muted`) as other forms. Range inputs use `accent-color: rgb(var(--accent))`; selected Settings nav/theme cards use `--accent-soft` with `--accent`. Adding these attributes does not edit light or dark colour tokens.

---

## 8. Layout and alignment

### 8.1 Learner shell geometry

`AppShell.jsx` renders:

```text
.app-shell[data-page][data-sidebar="expanded|collapsed"]
├── a.skip-link → #main-content
├── aside#app-sidebar.app-sidebar        (desktop, ≥1024px)
├── header.app-mobile-header            (sticky, <1024px)
├── Modal.drawer → .app-drawer-panel    (mobile navigation)
├── div.app-workspace
│   ├── main#main-content.app-main      (content column, container: workspace / inline-size)
│   │   └── <Outlet />
│   └── footer.app-footer
└── nav.app-mobile-nav                  (fixed bottom, <640px)
```

- **Desktop grid (≥ 1024 px):** `.app-shell` becomes `display: grid; grid-template-columns: var(--app-sidebar-width) minmax(0, 1fr); align-items: start; transition: grid-template-columns 200ms ease;`.
- **Sidebar width:** `--app-sidebar-width: clamp(15rem, 12vw, 19rem)` for the learner shell; the admin shell overrides it to `15.625rem` (250 px) so its reserved grid column matches the fixed sidebar width and never overlaps the main column. Collapsed state sets `4.5rem` via `.app-shell[data-sidebar='collapsed']`; collapse persistence uses `lms-sidebar-collapsed`.
- **Sticky sidebar:** `.app-sidebar` is `display: block; position: sticky; top: 0; height: 100vh/100dvh; z-index: 30; min-width: 0;`. `.sidebar-content` owns scrolling with `overscroll-behavior-y: contain`, `scrollbar-gutter: stable`, `overflow-x: hidden`; direct children are `flex-shrink: 0; min-width: 0`.
- **Main column:** `.app-main` has `min-width: 0; max-width: 120rem; container: workspace / inline-size;` and is centred with `mx-auto w-full`. Container queries below use this column's inline size, not the viewport.
- **Shell horizontal alignment:** `AppShell` main/footer use `px-4 sm:px-6 lg:px-8` and share the same `max-w 120rem` centring, so content and footer edges line up. Main padding is `pt-6 pb-24` on mobile, `sm:pt-8 sm:pb-8` from 640 px.
- **Footer:** `.app-footer` has `max-width: 120rem; border-top: 1px solid rgb(var(--pg-border)); padding-top: 0.9rem`.
- **Mobile top bar:** `h-14`, sticky `top-0`, `z-20`, `lg:hidden`, padding `px-3`; holds menu, brand, search, compact account menu and compact theme toggle.
- **Account controls:** sidebar and mobile header render `AccountMenu` for signed-in accounts (avatar/initials, name, Profile, Settings, ThemeToggle, Sign out). Compact mode uses a `<dialog>` account panel on narrow widths; desktop uses a `<details>` popover. Signed-out mobile/sidebar keep the existing Sign in link. `PageColorPicker` is available in the shell/settings and `usePageBackground` applies `data-bg*` to the shell root. The root also carries `data-list-density` on `AdminShell`.
- **Mobile drawer:** `.modal-drawer` is fixed left with `width: min(18rem, 85vw)`, `height: 100dvh`, `overflow: hidden`, flex column when open; `.app-drawer-panel` paints the sidebar surface and right border.
- **Mobile bottom nav:** `.app-mobile-nav` is fixed at bottom (`inset-x-0 bottom-0 z-30`), `sm:hidden` (hidden from 640 px), with four links (`home`, `courses`, `search`, `revision`) plus a More button that opens the drawer. Tabs flex equally (`flex-1`).
- **Mobile content clearance:** below 640 px, `responsive.css` adds `padding-bottom: calc(6rem + env(safe-area-inset-bottom, 0px))` to `.app-main` and `.app-footer` so the fixed bottom nav does not cover content.
- **Safe areas:** `.app-mobile-nav` and `.app-drawer-panel` get bottom safe-area padding; `.app-mobile-header` uses left/right safe-area padding.
- **Focus/scroll reset:** on route change, `AppShell` closes the mobile drawer, scrolls to top and moves focus to `<main>` unless the new page already focused something (e.g. search input). `<main>` has `tabIndex={-1}` so it can receive focus without a visible outline (`focus:outline-none`), while interactive controls retain their own focus rings.

### 8.2 Owner shell geometry

`AdminShell.jsx` uses the same `.app-shell` grid and sidebar mechanics with `.admin-shell` added:

- Root: `.app-shell.admin-shell[data-page]`; same sticky `.app-sidebar` and mobile header/drawer pattern. The desktop grid uses a `250px` sidebar track (`.admin-shell.app-shell { --app-sidebar-width: 15.625rem; }`) to match `AdminShell`'s fixed aside width, keeping the workspace column clear.
- `.app-workspace` stacks `.admin-strip`, `<main id="admin-main" class="app-main …">`, and `.app-footer`.
- `.admin-strip` runs full width inside the workspace with `px-4 py-1 sm:px-6 lg:px-8`; main uses `px-4 py-6 sm:px-6 sm:py-8 lg:px-8`; footer uses `px-4 pb-8 sm:px-6 lg:px-8`.
- On mobile (< 640 px), `responsive.css` overrides admin main bottom padding to `2rem` and footer to `calc(2rem + safe-area)` because the admin shell has no bottom tab bar.
- Admin content routes are wrapped in `RequireOwner`; `/admin/*` unknown paths render `NotFoundBlock` inside the admin shell. `/admin/profile` and `/admin/settings/:section` sit inside that guard and reuse the same profile/settings components in admin mode. `AdminShell` adds `data-list-density` from `preferences.adminWorkspace.tableDensity`; `settings.css` adjusts `.admin-list > li` padding in compact/spacious modes.
- **Account/settings geometry:** Profile renders `.account-page` with `.profile-header` (flex, wrapping, 1.5rem gap), `.profile-stats` (`auto-fit minmax(7rem,1fr)`) and `.settings-section` cards. Settings renders `.settings-layout` as `grid-template-columns: minmax(12rem, 15rem) minmax(0, 1fr)` with a sticky `.settings-nav` at `top: 1rem`; below 768 px it becomes one column and the nav is static auto-fit links. `.theme-options` is three columns on desktop and one column below 768 px. `.preset-grid` is `auto-fit minmax(min(100%, 8rem), 1fr)`. `.account-menu-panel` is a grid popover; compact mobile trigger opens `.account-dialog` (max 22rem, 85dvh, scrollable).

### 8.3 Reader grids and sticky rails (container queries)

`reader.css` defines four grid layouts with shared base rules:

```css
.course-layout, .module-layout, .notes-layout, .topic-reader-grid {
  display: grid;
  min-width: 0;
  align-items: start;
  gap: 1.5rem;
}
```

Container-query behaviour:

| Container | Threshold | Layout | Alignment behaviour |
| --- | --- | --- | --- |
| `.app-main` (`workspace`) | ≥ **68rem** | `.course-layout`: `17rem minmax(0, 1fr)` | Left `<aside>` becomes `position: sticky; top: 1.5rem`; `.course-syllabus-panel` max-height becomes `calc(100dvh - 3rem)` (below threshold it is `min(28rem, 55dvh)`), with its own vertical scroll and `overscroll-behavior-y: contain`. |
| `.app-main` (`workspace`) | ≥ **60rem** | `.module-layout`: `16rem minmax(0, 1fr)`; `.notes-layout`: `14rem minmax(0, 1fr)` | `.module-index` becomes sticky at `top: 1.5rem`, max-height `calc(100dvh - 3rem)`, scrolls internally. |
| `.topic-reader-container` (`topic`) | ≥ **56rem** | `.topic-reader-grid`: `minmax(0, 1fr) 16rem`, areas `'body tools'`, gap `2rem` | `.topic-body` occupies `body`; `.topic-tools` occupies `tools`, becomes sticky at `top: 1.5rem` with max-height `calc(100dvh - 3rem)` and internal scroll. Below 56rem the tools stack below the article. |

Key alignment details:

- All grids use `align-items: start`, so the sidebar/rail and article top-align instead of stretching the shorter column.
- Every grid child and container has `min-width: 0`; `.app-main` sets `overflow-wrap: anywhere` and `.app-main :where(.grid) > * { min-width: 0; }` so long code/URLs cannot force horizontal overflow.
- Inputs/selects/textareas are capped at `max-width: 100%` inside `.app-main`.
- `.course-syllabus-panel` is the scroll container for the course overview; `.module-index` and `.topic-tools` scroll internally when sticky. `overscroll-behavior-y: contain` stops scroll chaining to the page.
- `.topic-sticky-note` is a normal in-flow card with a 3 px accent top border and gradient from `--accent-soft` to `--surface`; `.sticky-notes-grid` uses `repeat(auto-fit, minmax(min(100%, 22rem), 1fr))` with `gap: 1rem`. Sticky-note colour variants re-point only `--note-tint` (`gold → warning`, `green → success`, `blue → info`, `rose → danger`).
- `.topic-contents nav` scrolls inside the rail with max-height `min(18rem, 35dvh)`.
- TOC and syllabus links align icons/depth via flex + left padding; depth 3 TOC links indent further (`padding-left: 1.35rem; font-size: 0.74rem`).
- `prefers-reduced-motion` disables skeleton animation and mobile tab transitions.

### 8.4 Resizable split panel geometry

`ResizableSplit` renders:

```text
.split-panel-shell                     ← container: split / inline-size
└── .split-panel[data-mobile="true|false"]
    ├── .split-panel-left  (style="--split-width: <width>px")   ← default 272px
    ├── .split-panel-handle (role="separator", aria-orientation="vertical")
    └── .split-panel-right
```

CSS alignment:

- `.split-panel-shell`: inline-size container; stacking responds to available width rather than viewport width.
- `.split-panel`: flex row, `align-items: flex-start`, `gap: 0`, `min-width: 0`.
- Left panel: `flex: 0 0 auto; width: min(var(--split-width, 272px), max(260px, calc(100cqw - 27rem))); min-width: 260px; max-width: 480px;`. It never shrinks, so dragging changes its explicit width, while the clamp preserves the handle plus a 24rem reader column.
- Right panel: `flex: 1 1 auto; min-width: 0;` — it takes the remaining width and can shrink without overflowing.
- Handle: `position: sticky; top: 1rem; z-index: 2; flex: 0 0 2rem; align-self: flex-start; height: calc(100dvh - 2rem); min-height: min(24rem, calc(100dvh - 2rem)); margin: 0 0.5rem; cursor: col-resize; touch-action: none; border-radius: 0.3rem;`. Its `::before` is a 4 px vertical bar using `--border`; hover/active uses `--ctx-soft`, hover/focus bar uses `--ctx`, and focus-visible uses a 2 px `--ctx` outline with 2 px offset.
- Only the handle is sticky, not the panels, so both columns scroll naturally with the page while the handle remains reachable.
- When the split container is ≤ 48rem, `.split-panel-handle` is `display: none`, `.split-panel` becomes `display: block`, and both panels reset to `width: auto; min-width: 0; max-width: none` so the syllabus stacks above the reader.
- Right-panel overflow protection: `.prose-answer pre` stays block-level with `max-width: 100%; overflow-x: auto`; tables keep `display: table; width: 100%; table-layout: auto` and scroll through their `.table-scroll` wrapper (`max-width: 100%; overflow-x: auto`). `.split-panel-right .course-overview-topic-list` is forced to a single column (`minmax(0, 1fr)`). Left-panel syllabus/module titles use `overflow-wrap: break-word; word-break: normal` so they wrap at word boundaries; star-only table cells use `.rating-stars` (`white-space: nowrap`) to stay on one line.

JavaScript behaviour (`ResizableSplit.jsx` + `resizableLayout.js`):

- Constants: `MIN_SPLIT_WIDTH = 260`, `MAX_SPLIT_WIDTH = 480`, `DEFAULT_SPLIT_WIDTH = 272`, keyboard step `24`, mobile media query `(max-width: 639px)`.
- Persistence: one shared width in `localStorage["lws-split-width"]`, validated to be finite and within 260–480; invalid/missing values fall back to 272. Writes are rounded and clamped, dispatch `lws-split-width-changed`, and all mounted split components sync to the event.
- Pointer drag: primary button/pointer only; pointer capture on `window` for `pointermove`/`pointerup`/`pointercancel`/`blur`; width = start width + horizontal pointer delta; `body.style.userSelect = 'none'` during drag is restored on stop or unmount.
- Keyboard (when focused): `ArrowLeft` / `ArrowRight` ±24 px; `Home` → 260; `End` → 480; `Enter`/`Space` not intercepted.
- Double-click resets to 272.
- ARIA: `role="separator"`, `aria-orientation="vertical"`, `aria-label` from `handleLabel` prop, `aria-valuemin/max/now`, `tabIndex` is 0 on desktop and -1 on mobile; mobile detection uses `matchMedia` change events and stops any active drag when entering mobile.
- Used by `CoursesPage` (syllabus left, lesson content right) and `ModulePage` (module index left, question/content right). Because the handle's hover/focus colours come from `--ctx*`, the resize affordance follows the active topic/module colour while its resting bar stays neutral `--border`.

### 8.5 Scroll, overflow and breakpoint summary

| Breakpoint | Behaviour |
| --- | --- |
| `< 640px` | Mobile bottom nav visible; main/footer bottom padding `6rem + safe-area`; split panel stacks and handle hidden (also stacked whenever the split container is ≤ 48rem); dialogs use `calc(100vw - 2rem)` width; coarse/mobile thresholds in `responsive.css` apply. |
| `640px–1023px` | Bottom nav hidden (`sm:hidden`); mobile header still present (`lg:hidden`); main/footer use `sm:px-6`, `sm:pt-8/ pb-8`; admin strip `sm:px-6`. |
| `≥ 1024px` | Desktop sidebar grid activates (`lg:grid` equivalent in CSS media query); sidebar sticky z-30; main/footer use `lg:px-8`; mobile header hidden. |
| Workspace ≥ 60rem | Module/notes layouts gain sticky left panels. |
| Workspace ≥ 68rem | Course layout gains sticky 17rem syllabus panel. |
| Topic pane ≥ 56rem | “On this page” + tools rail appears sticky at 16rem on the right. |
| Coarse pointer | Inputs use 1rem font; buttons/summary min-height 2.75rem; icon buttons min-width 2.75rem; `.study-check` 2.75rem; code header/copy heights enlarge. |

Z-index layers: sidebar `30`, mobile bottom nav `30`, mobile header `20`, split handle `2`, sticky rails/panels are sticky within their grid with no z-index unless set. Drawer/modal use the native `<dialog>` top layer with `--overlay / 0.5` backdrop.

---

## 9. Guardrails, tests and how to change things safely

### 9.1 Tests that protect this system

| Test | Protects |
| --- | --- |
| `client/tests/lightThemeFreeze.test.js` + `fixtures/lightTheme.snapshot.json` | Frozen light tokens/page blocks; CSS/JS hygiene (no hardcoded colour literals in JS/JSX, no `!important`, no light-token edits). New page keys are permitted separately. |
| `client/tests/pageThemes.test.js` | Dark palettes, 16-token dark blocks, contrast, luminance hierarchy and blue-channel safeguard for all 25 page keys. |
| `client/tests/backgroundPalette.test.js` | All 21 supplied dark background RGB triples stay exact; light/background palette shape and CSS ownership remain valid. |
| `client/tests/preferences.test.js` | Shared background/preference validation, theme/preset/effect/position/direction options, page-key agreement with `config/pages.js`, bounds and persistence helpers. |
| `client/tests/pages.test.js` | Route → page identity mapping, including profile/settings routes. |
| `client/tests/themeStorage.test.js` | `lms-theme` contract, System mode fallback, persistence and toggling. |
| `client/tests/sidebarStorage.test.js` | `lms-sidebar-collapsed` preference. |
| `client/e2e/resizable-syllabus.spec.js` | Handle visibility, drag persistence, reset, keyboard, viewport and overflow checks; saves min/default/max screenshots under `client/test-results/`. |
| `client/e2e/account-settings.spec.js` | Profile/photo persistence, System mode OS reaction, background preview/apply/reload/reset, preference conflicts/storage, account isolation and owner guard, responsive/a11y scans, password/export, compact account menu, cross-tab drafts/account switch. |
| `client/e2e/background-contrast.spec.js` | Every dark/light/legacy preset sampled over the rendered gradient at maximum intensity: semantic tokens unchanged and text/muted contrast readable. |
| Playwright responsive/a11y suites | Layout/overlap and axe checks across widths 320–3840 px in both themes (Chromium). |

Latest recorded automated status in `PROGRESS.md` (2027-01-01 complete CSS/HTML content pass): server 282/282 tests across 58 suites, client 67/67 tests, content validation 1519 entities / 0 errors (1270 published learning articles: 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons), lint passed, client build clean (1870 modules). Playwright in Chromium against `lms_browser_test` last passed **83/83** in one clean run (22.0 min; baseline 73/73 plus account-settings and background-contrast) before the HTML/CSS content additions; it was not re-run for those content-only changes. A pre-fix desktop account-menu layout regression (closed `<details>` panels rendering layout boxes) was fixed in `components/settings.css` and re-verified. Firefox/WebKit, physical devices and screen readers remain unverified. Re-run the commands below rather than trusting historical numbers.

```powershell
npm --prefix client test
npm --prefix client run build
npm --prefix client run test:browser
npm --prefix server run content:validate
```

### 9.2 Checklist: adding or changing a page identity

1. Add the key in `client/src/config/pages.js` with label/icon/flags and light/dark intent, and add a route regex in the correct precedence position in `ROUTE_PAGES`.
2. Add the key to `BACKGROUND_PAGES` in `shared/backgrounds.js` with `[dark preset, light preset, effect]`; shared validation and preferences tests require every page key in both registries.
3. Add both `[data-page='key']` (13 light roles) and `.dark [data-page='key']` (16 dark roles, referencing `--dk-*` primitives) blocks in `client/src/styles/pages/identities.css`; reuse existing light roles and dark families where possible.
4. If it is a new dark family, add raw `--dk-<key>-bg/sidebar/card/elevated/hover/border/id` primitives in `client/src/styles/themes/palette.css`; for admin-style pages reuse the shared `--dk-admin-*` foundation and add only an identity colour.
5. Add any page-specific default background overrides in `pages/background-defaults.css` only if the shared default preset mapping is not sufficient; custom colours still belong in `background-palette.css`/`background-presets.css` as RGB tokens, never JS.
6. Let the shell apply `data-page` and `usePageBackground(page.key)` (only standalone pages outside a shell set them themselves).
7. Do not touch `themes/light.css`, existing light page values, `tokens.css` light values, accent or semantic colours unless the change is explicitly approved and snapshots are intentionally updated.
8. Add/extend pure tests for route mapping, background registries, theme tokens and preference validation; run client tests, build and the browser suite.
9. Update this document, `CSS_STRUCTURE.md`, `PROJECT_STRUCTURE.md`, `PROJECT_LOGIC.md`, `docs/account-settings-and-backgrounds.md`, `client/src/pages/README*.md`, `docs/design.md` and `PROGRESS.md` if the contract changed.

### 9.3 Common mistakes to avoid

- Using raw `--l*`, `--dc-*`, `--dk-*` or `--bg-*` values directly in a component.
- Adding page-specific selectors or colour literals in JSX instead of page tokens; putting background RGB values in `shared/backgrounds.js` instead of CSS.
- Letting a background preset or page identity feed `--accent`, `--danger`, syntax colours, card surfaces or code surfaces.
- Writing `!important` to win a cascade fight.
- Adding a page block role that is not `--pg*` (for example setting `--surface` directly in a page block).
- Editing light tokens/page values without an intentional snapshot update; forgetting to add a new page key to both `config/pages.js` and `shared/backgrounds.js`.
- Renaming `lms-theme`, dropping `system` from the pre-paint/ThemeContext resolution, changing `darkMode: 'class'`, or removing the pre-paint script.
- Persisting unsynced account preferences as if they were confirmed, silently overwriting a dirty draft, or clearing the other theme's backgrounds.
- Hiding overflow on the whole shell instead of letting code/tables scroll in their own boxes.
- Placing sticky rails without `align-items: start`, `min-width: 0`, or a `max-height` + internal `overflow-y: auto`.
- Forgetting the 639/640 px pairing used by the split panel, bottom nav and mobile padding.

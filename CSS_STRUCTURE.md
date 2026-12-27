# CSS Structure

This is the quick map of how CSS is organised in Learn With Suman and where to make style changes. For the complete reference — every light/dark colour, supplied background palette, page-wise token, theme-switching flow, background renderer and layout alignment rule — see [`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md).

The code wins if this file and the stylesheets disagree.

## Entry point

- `client/src/main.jsx` imports `client/src/styles/index.css` once.
- `index.css` contains imports only, in this fixed order:

1. `themes/palette.css` — Layer 1 primitives: supplied `--l1`–`--l4`, reference `--d1`–`--d4`, neutral anchors, dark charcoal/text/accent/semantic/code `--dc-*`, dark page families `--dk-*`, shared admin foundation + admin identity colours.
2. `themes/background-palette.css` — Layer 1 independent background colours: `--bg-dark-foundation`, 21 supplied dark palette RGB colours, `--bg-light-foundation` and 13 light ground/glow/end triples (`--bg-light-*`).
3. `themes/light.css` — Layer 2 global light theme roles on `:root` (frozen by snapshot tests).
4. `themes/dark.css` — Layer 2 global dark theme roles on `.dark`.
5. `tokens.css` — Layers 4–5: layout widths, module/topic palette, current-context `--ctx*`, status, difficulty, callouts, always-dark code/syntax tokens; dark overrides on `.dark`.
6. `base.css` — Tailwind directives and global base element defaults.
7. `pages/identities.css` — Layer 3: 13-role light and 16-role dark blocks per `[data-page='key']` for all 25 page keys, the `.dark [data-page]` bridge and page helper classes.
8. `layouts/shell.css` — shared learner/admin shell, sidebar, mobile header/nav, drawer, footer, page header, auth page/card.
9. `pages/background-presets.css` — dark/light preset-to-`--page-bg-*` token mappings and legacy Mint/Sky/Lavender/Rose/Peach/Lemon/Sage/Slate aliases.
10. `layouts/background-effects.css` — background stack renderer, bounded opacity ladder, effects (Gradient/Aurora/Spotlight/Mesh/Grid/Minimal), positions, directions, Neutral/Classic/legacy/decoration-off behaviour and mobile glow limit.
11. `pages/background-defaults.css` — page-default background token pairs (dark `[data-page]` + light admin defaults) applied only with `data-bg-default='true'`.
12. `components/settings.css` — account/profile/settings layouts, profile and menu surfaces, preset/theme previews, root typography/reading/density/animation preferences and admin list density.
13. `components/surfaces.css` — cards, labels, surface treatments.
14. `components/forms.css` — control boundaries, native accents, `.study-check`, dark-only input treatment.
15. `learning/reader.css` — reader grid/container queries, sticky rails, TOC/syllabus/progress, skeletons and the resizable `.split-panel*` styles.
16. `learning/prose.css` — `.prose-answer` lesson typography.
17. `learning/code.css` — code shell/header/copy button (code surfaces stay dark in both themes).
18. `learning/topics.css` — `[data-topic]` / `[data-module]` mappings that re-point `--ctx*`.
19. `admin/editor.css` — TipTap editor styles.
20. `admin/admin.css` — admin strip, list rows and editor surfaces.
21. `components/responsive.css` — layout-only responsive rules, imported last (dialogs, safe areas, mobile padding, touch sizes).

Import order matters: primitives (including background palette) → global themes → semantic tokens → base → page identities → shell → background presets → background renderer → background defaults → settings surfaces → shared components → learning → admin → responsive overrides. The background files come after `shell.css`/`identities.css` so their `--page-bg-*` values never collide with `--pg*`, and `defaults` comes after `presets` so page defaults win only while `data-bg-default='true'`.

## Folder responsibilities (`client/src/styles/`)

- `themes/`
  - `palette.css`: raw RGB theme primitives only. Components never reference `--l*`, `--dc-*` or `--dk-*` directly.
  - `background-palette.css`: raw RGB background primitives only (`--bg-*`); never used for surfaces, semantic roles or code. 21 supplied dark colours + neutral/light triples.
  - `light.css`: global light roles (`--bg`, `--surface`, `--text`, `--accent`, status, etc.). Frozen — do not edit without an intentional snapshot update.
  - `dark.css`: global dark roles mapping to `--dc-*`.
- `tokens.css`
  - Semantic/component tokens: code, syntax, language pills, layout widths, module palette, topic mapping, `--ctx*`, status, difficulty, callouts; `.dark` overrides for code, syntax, module and callout roles.
- `base.css`
  - Tailwind `@layer` directives and global element-level defaults.
- `pages/`
  - `identities.css`: one `[data-page='<key>']` light block and one `.dark [data-page='<key>']` dark block for each of the 25 page keys (`profile`, `settings`, `admin-profile`, `admin-settings` reuse existing families). Page blocks declare only `--pg*` roles: `--pg-bg`, `--pg-bg-2`, `--pg-grad-start`, `--pg-grad-end`, `--pg-header-bg`, `--pg-soft`, `--pg-section`, `--pg-sidebar-bg`, `--pg-hover`, `--pg-border`, `--pg-line`, `--pg-line-alpha`, `--pg`, `--pg-ink`, `--pg-card`, `--pg-surface`, `--pg-input`. `.dark [data-page]` bridges generic surface roles (`--bg`, `--surface`, `--surface-2`, `--surface-hover`, `--surface-sidebar`, `--divider`, `--border`) to the active page's roles. Helper classes: `.page-text`, `.page-ink`, `.page-bg`, `.page-tile`, `.page-bar`, `.page-border`.
  - `background-presets.css`: `[data-bg='preset']` mappings to `--page-bg-primary/secondary/glow/ambient` for dark, light and legacy aliases.
  - `background-defaults.css`: per-page default preset combinations while `data-bg-default='true'`; light admin defaults use `--bg-light-admin-*`/`--bg-light-question-editor*`.
- `layouts/`
  - `shell.css`: `.app-shell` grid, `.app-sidebar`, `.app-workspace`, `.app-main`, `.app-footer`, mobile header/nav/drawer, `.page-header`, `.auth-page`, `.auth-card`, plus `.app-shell[data-bg]` background-stack consumption.
  - `background-effects.css`: independent background renderer (`--page-bg-foundation`, opacity limits, glow/ambient/pattern/gradient stack), Effect/Position/Direction attribute selectors, Neutral/legacy/decorations-off/Classic Light overrides and mobile/reduced-motion rules.
- `components/`
  - `settings.css`: account/settings layouts (`.account-page`, `.profile-header`, `.profile-stats`, `.settings-section`, `.settings-layout`, `.settings-nav`, `.theme-options`, `.preset-grid`, `.account-menu-panel`, `.account-dialog`), root preference-bearing attributes (`data-font-size`, `data-reading-font-size`, `data-reading-line-height`, `data-density`, `data-animations`, `data-decorations`) and admin list density.
  - `surfaces.css`: cards/panels, section labels.
  - `forms.css`: `--border-control` boundaries, native accent colours, `.study-check`, dark-only input surface/placeholder/disabled rules.
  - `responsive.css`: dialogs/drawers, safe-area padding, mobile main/footer clearance, touch-target sizing, coarse-pointer code/control sizing.
- `learning/`
  - `reader.css`: `.course-layout`, `.module-layout`, `.notes-layout`, `.topic-reader-grid`, container queries for sticky rails, TOC/syllabus links, progress bar, skeletons, split panel.
  - `prose.css`: rendered lesson headings, lists, tables, inline code, block spacing.
  - `code.css`: code shell/header/language label/copy button and syntax-highlight classes.
  - `topics.css`: `[data-topic='java'|'dsa'|'sql'|'backend'|'cs'|'placement'|'aptitude']` and `[data-module='...']` re-pointing `--ctx*`; module wins over topic.
- `admin/`
  - `admin.css`: admin strip, admin list rows/editor surfaces.
  - `editor.css`: TipTap editor styling.

## Theme and token rules

- Every colour token is a space-separated RGB triplet consumed as `rgb(var(--token) / alpha)`; Tailwind utilities are mapped in `client/tailwind.config.js` with `<alpha-value>` and `darkMode: 'class'`.
- Theme state: `client/index.html` pre-paint script reads `localStorage["lms-theme"]`; valid modes are `light`, `dark` and `system` (System resolves via `prefers-color-scheme`). `ThemeContext.jsx` + `themeStorage.js` keep the selected mode, resolved `.dark` class/`style.colorScheme` and storage in sync; `ThemeToggle.jsx` flips light ↔ dark; `PreferencesProvider` syncs theme choices with account preferences via the `lms:theme-selected` event.
- Five-layer contract: primitives (`palette.css` + `background-palette.css`) → global roles (`light.css`/`dark.css`) → page identity (`identities.css`) → semantic/topic/syntax/layout (`tokens.css`) → components/utilities.
- Page identity may change only `--pg*` roles; it must never change accent, danger, success, warning, info, code or syntax colours.
- Background presets/renderer/defaults own only `--page-bg-*`/`--bg-*` and the shell/auth backdrop stack; they must never change `--surface`, `--pg*`, accent, semantic or code roles. Cards stay opaque over any selected background.
- The four new page keys (`profile`, `settings`, `admin-profile`, `admin-settings`) reuse existing light roles/dark families. The light snapshot still protects every original light declaration/block; new key coverage lives in `pageThemes.test.js`, `preferences.test.js` and `backgroundPalette.test.js`.
- Code blocks remain dark and independent of the page, selected background and app theme (VS Code Dark+ values in light mode; `--dc-code-*`/`--dc-syn-*` in dark mode).
- Settings typography/density/reading preferences use root data attributes (`data-font-size`, `data-reading-font-size`, `data-reading-line-height`, `data-density`, `data-animations`, `data-decorations`) mapped in `settings.css`; they do not edit colour tokens.
- No hardcoded colour literals in JS/JSX; background colours live in CSS only (`shared/backgrounds.js` holds identifiers). No new `!important`; preserve the fixed import order and light-mode snapshot.
- For exact colours per page and background, see `THEME_AND_LAYOUT_README.md` §4–7.
- Background validation/preference defaults live in `shared/backgrounds.js` and `shared/preferences.js`; client hydration/caching lives in `utilities/preferencesStorage.js` + `context/PreferencesContext.jsx`; renderer props come from `utilities/usePageBackground.js`. Full feature reference: [`docs/account-settings-and-backgrounds.md`](./docs/account-settings-and-backgrounds.md).

## Responsive rules

- Tailwind utilities plus custom CSS; `components/responsive.css` is layout-only and imported last.
- Existing tests enforce style constraints (for example, no `!important` outside reduced-motion rules in stylesheets).
- Prefer media/container-query overrides without `!important`; add a test if a new contract is introduced.

## Resizable split panel (syllabus / index)

The resizable left panel is a shared layout pattern, not duplicated per-page CSS.

### Component and logic

- `client/src/components/ResizableSplit.jsx`
  - Props: `left`, `right`, `leftClassName`, `rightClassName`, `handleLabel`.
  - Visible sticky separator; supports mouse/touch/pen pointer drag, keyboard resize (`ArrowLeft`/`ArrowRight`, ±24 px; `Home`/`End` min/max), double-click reset.
  - Syncs width across mounted instances via the `lws-split-width-changed` window event.
  - Tracks the 639 px mobile breakpoint so the handle leaves keyboard focus (`tabIndex=-1`) on small phones; CSS container queries handle stacking from the available split width.
- `client/src/utilities/resizableLayout.js`
  - Persists one validated shared width under `lws-split-width` (min 260 px, default 272 px, max 480 px); malformed/unavailable storage falls back safely.
  - Exports `DEFAULT_SPLIT_WIDTH` (272), `MIN_SPLIT_WIDTH` (260), `MAX_SPLIT_WIDTH` (480), `readSplitWidth()`, `writeSplitWidth(width)` (clamps + persists + dispatches the sync event).

### CSS (in `client/src/styles/learning/reader.css`)

- `.split-panel-shell`: named `split` inline-size container wrapping the split layout so stacking responds to available width.
- `.split-panel`: flex container for left panel + handle + right panel, `align-items: flex-start`.
- `.split-panel-left`: fixed/clamped left panel (`flex: 0 0 auto`, `width: min(var(--split-width, 272px), max(260px, calc(100cqw - 27rem)))`, `min-width: 260px`, `max-width: 480px`); reserves the handle plus a 24rem reader column.
- `.split-panel-right`: fluid content panel (`flex: 1 1 auto; min-width: 0`); code blocks scroll inside their own boxes, and native-layout tables scroll through `.table-scroll`.
- `.split-panel-handle`: sticky visible separator (`col-resize`, `touch-action: none`, `z-index: 2`, 4 px bar via `::before`), highlighted on hover/focus/active using `--ctx*`.
- Reader container queries: workspace ≥ 68rem gives the course layout a sticky 17rem syllabus; workspace ≥ 60rem gives module/notes layouts sticky 16rem/14rem panels; topic container ≥ 56rem keeps “On this page” and “Notes” in a sticky 16rem right rail and stacks them below the article below 56rem.
- Split container ≤ 48rem: hides the handle, makes `.split-panel` `display: block`, and resets left/right to `width: auto; min-width: 0; max-width: none` so the syllabus stacks above the reader.

### Page usage

- `client/src/pages/CoursesPage.jsx`: syllabus panel (left) + lesson/article content (right), including the course overview, article reader and module index.
- `client/src/pages/ModulePage.jsx`: module question index (left) + question/content (right).

### Browser evidence

- `client/e2e/resizable-syllabus.spec.js` checks overview, article reader and module index, drag, storage after reload, reset, keyboard, no page overflow, and 390/768/1024/1366/1920 px layouts with both desktop sidebar states.
- Latest recorded full Chromium run: **83/83 passed** in 22.0 min against `lms_browser_test`, including `account-settings.spec.js`, `background-contrast.spec.js` and the prior 73-test baseline. A pre-fix desktop account-menu regression (closed `<details>` panels rendering layout boxes) was fixed in `components/settings.css` and re-verified. Resize screenshots at 260 px, 272 px and 480 px are saved under `client/test-results/`.
- Physical touch/pen devices, Firefox/WebKit and screen readers remain unverified.

## Where to add new CSS

- Shared tokens/semantic roles: `styles/tokens.css`
- Theme/global role changes: `styles/themes/*` (light changes require explicit approval + snapshot update)
- Page colour identity: `client/src/config/pages.js` + `styles/pages/identities.css`
- Background palette/preset/page defaults: `styles/themes/background-palette.css`, `styles/pages/background-presets.css`, `styles/pages/background-defaults.css`, `shared/backgrounds.js`, `styles/layouts/background-effects.css`
- Shell/layout frame: `styles/layouts/shell.css` (and `components/responsive.css` for layout-only responsive rules)
- Account/profile/settings and preference attributes: `styles/components/settings.css` + `pages/ProfilePage.jsx` / `SettingsPage.jsx`
- Reusable component visuals: `styles/components/*`
- Reader/learning UI: `styles/learning/*`
- Admin-only UI: `styles/admin/*`

When a feature is shared across pages (like the resizable split), prefer:

1. a shared component/utility in `client/src/components` or `client/src/utilities`;
2. a shared style in the most relevant existing stylesheet (for example `learning/reader.css`);
3. page integration only — no duplicated logic or CSS per page.

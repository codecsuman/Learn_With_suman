# Design — Personal MERN LMS

## 1. Design principles

1. **Reading first.** The learner view is a documentation reader: calm, page-tinted backgrounds with subtle L-family gradients, generous line height, a wide-but-measured content column and a GeeksforGeeks-style course reader with sticky syllabus, table of contents and reading progress.
2. **Nothing fake.** Every number on screen comes from MongoDB or the file registry. No placeholder
   buttons, no hardcoded lessons.
3. **State is always visible.** Every fetched region has explicit loading, empty, error and retry states.
4. **Destructive actions are explicit.** Delete confirms with the item title and names the consequence.
5. **Fast local feel.** Optimistic UI only where a rollback is possible (favourites, progress).

## 2. Colour tokens

Defined in `client/tailwind.config.js` and mirrored as CSS variables across
`client/src/styles/themes/palette.css` (supplied L1–L4 and reference D1–D4 primitives,
dark `--dc-*` charcoal/text/accent/semantic/code primitives and `--dk-*` page families),
`themes/light.css` and `themes/dark.css` (global theme), `tokens.css` (semantic, topic,
syntax and component roles) and `pages/identities.css` (page environments). `index.css`
only imports the stylesheet files. Light mode is unchanged and frozen by a snapshot test.

| Token | Light | Dark (global default) | Use |
| --- | --- | --- | --- |
| `bg` | `#f7fafc` | `#131415` | App fallback background |
| `surface` | `#fcfeff` | `#1e2022` | Cards, dialogs, elevated panels |
| `surface-2` | `#eef4f8` | `#24272a` | Inline code, stripes, secondary surfaces |
| `surface-hover` | `#eef4f8` | `#272a2d` | Hover surfaces |
| `surface-sidebar` | `#f5fafd` | `#181a1c` | Sidebar/drawer surface |
| `border` / `divider` | `#cddbe4` | `#3c4045` / `#34383d` | Decorative borders and dividers |
| `border-control` | `#738599` | `#8a97ad` | Inputs, selects, textareas, outlined buttons |
| `text` / `heading` | `#0f172a` | `#ecedef` / `#f0f1f3` | Body and heading text |
| `muted` / `text-secondary` | `#4e5d70` | `#b3b8c2` / `#cdd1d7` | Secondary text |
| `placeholder` / `text-disabled` | `#4e5d70` | `#a4abb6` / `#929aa6` | Placeholders and disabled text |
| `accent` | `#0d7469` | `#3fc7b4` | Links, primary buttons, focus |
| `accent-hover` / `accent-pressed` | `#0d7469` | `#6fdccd` / `#2fae9c` | Pressed/hover actions |
| `accent-soft` | `#e8f8f4` | `#123b35` | Selected nav, badges |
| `accent-disabled` / `accent-disabled-text` | `#0d7469` / `#ffffff` | `#28524c` / `#bfcfcc` | Disabled primary buttons |
| `focus-ring` | `#0d7469` | `#3fc7b4` | Focus outline |
| `danger` | `#b91c1c` | `#f2a0a0` | Delete, errors |
| `danger-soft` / `danger-hover` / `danger-pressed` | dark-only variants | `#3b1d22` / `#f7b4b4` / `#e68c8c` | Error tints and hover/pressed fills |
| `success` / `success-soft` | `#166534` / `#dcfce7` | `#6edc98` / `#143324` | Saved, done |
| `warning` / `warning-soft` | `#92400e` / `#fffbeb` | `#f4c04e` / `#392c14` | Warnings, drafts |
| `info` / `info-soft` | `#1d4ed8` / `#e8f0fe` | `#9dc5ed` / `#202e3a` | Informational notices |
| `favorite` | `#92400e` | `#f4c04e` | Favourites |
| `on-accent` / `on-danger` | `#ffffff` | `#07201c` / `#1a0a0a` | Text on solid accent/danger fills (near-black in dark) |
| `overlay` | `#0f172a` | `#08090b` | Modal/drawer backdrops |

The raw dark values live only in `themes/palette.css` (`--dc-*` charcoal, text, accent,
semantic and code primitives; `--dk-*` page families; the shared admin foundation).
`themes/dark.css` and `tokens.css` map those primitives to global roles. The routed shell
layer adds a page identity over the global theme; its dark bridge remaps `bg`, `surface`,
`surface-2`, `surface-hover`, `surface-sidebar`, `divider` and `border` to the active
page's tokens. Contrast is verified by tests from the actual RGB values, including alpha
blends: body text 7:1, normal text/semantic tones 4.5:1, and large text/icons/UI
boundaries 3:1. Focus is a 2 px accent outline with a 2 px offset, never removed.

### 2.1 Page identities

Each route owns one identity, set once by the layout as `data-page` from
`client/src/config/pages.js` and defined for light and dark in
`client/src/styles/pages/identities.css`:

| Area | Pages and light palette intent |
| --- | --- |
| Learner | Home L2/L4 · Courses L1/L4 · Search L2/L4 · Prompts L2/L3 · Favorites L3/L4 · Revision L1/L2 · Sign in L1/L2 · Skill L2/L3 · Module L1/L3 · Question L1/L4 · Lesson reader L2/L4 |
| Studio | Content Manager L2/L4 · Question editor L1/L4 · Import L2/L4 |
| Admin | Dashboard L1/L4 · Skills L1/L3 · Modules L2/L3 · Questions L1/L4 · Backup L1/L4 · API status L2/L3 · Not found L1/L4 |

Light blocks are unchanged. Every identity also has a 16-token dark block built from its
own charcoal family (`--dk-<page>-bg/sidebar/card/elevated/hover/border/id`), never from
the old navy D-series:

| Learner identity | Background | Sidebar/header | Card | Identity |
| --- | --- | --- | --- | --- |
| Home | `#0e1516` | `#131c1e` | `#182325` | `#5cd6c8` |
| Courses | `#17130e` | `#1e1913` | `#251f17` | `#e8b94a` |
| Lesson reader | `#161513` | `#1b1a17` | `#211f1c` | `#d9c9a3` |
| Search | `#12151a` | `#171b21` | `#1d2229` | `#9db8d6` |
| Revision | `#0e1611` | `#131e17` | `#18261d` | `#6fd6a0` |
| Favorites | `#190f13` | `#20141a` | `#281a20` | `#f28ba8` |
| Prompts | `#151119` | `#1b1620` | `#221c28` | `#bca2ff` |
| Skill | `#131608` | `#191d0c` | `#202511` | `#b8da5c` |
| Module | `#1a120e` | `#211713` | `#291d17` | `#f0a070` |
| Question | `#131415` | `#181a1c` | `#1e2022` | `#c0c4cc` |
| Sign in | `#0e1516` → `#17130e` | `#131c1e` | `#182325` | `#5cd6c8` |

Admin and studio screens (except standalone sign-in) share one charcoal foundation:
background `#121316`, sidebar/header `#17191d`, card `#1d1f24`, elevated `#24272d`,
hover `#272a31`, border `#3a3e46`, input `#17191d`. Only the identity colour varies:
dashboard `#8fb4d9`, content `#7cc7c9`, skills `#a9c98f`, modules `#d9a87c`, questions
`#c9a9d9`, question editor `#b8bec8`, import `#86c9bf`, backup `#c9b79a`, API
`#7ed0c4`, not found `#c7a9b8`. Each dark block sets 16 tokens (`--pg-bg`, `--pg-bg-2`,
`--pg-grad-start/end`, `--pg-header-bg`, `--pg-soft`, `--pg-section`, `--pg-sidebar-bg`,
`--pg-hover`, `--pg-border`, `--pg-line`, `--pg`, `--pg-ink`, `--pg-card`, `--pg-surface`,
`--pg-input`) through `var(--dk-* | --dc-*)` references.

Dark surface luminance is checked per page: background < sidebar/header < card < elevated
< hover. Standard dark backgrounds/sidebars/headers/cards/hover surfaces keep their blue
channel at or below `max(red, green) + 12`; the intentionally cooler search border is
exempt. Shells use the identity for the full-page background, header, sidebar/drawer,
navigation, footer and page borders. Brand teal remains the colour of primary buttons,
links and focus rings (with explicit dark hover/pressed/disabled/error states); module and
topic colours still win inside lessons; semantic status and difficulty colours are never
page-derived. Code blocks keep independent dark surfaces and their own dark syntax palette
(`#111315` background, `#191c20` header, `#34383e` border, `#e3e6eb` text) in dark mode;
light code styling is unchanged.

### 2.2 Theme verification and QA limits

The client test suite (`npm --prefix client test`, 47 tests) enforces the design rules:

- `lightThemeFreeze.test.js` + `tests/fixtures/lightTheme.snapshot.json` freeze the supplied
  `L1–L4` / reference `D1–D4` primitives, global light tokens, the pre-paint `lms-theme` contract and
  all light `[data-page]` blocks. New light-only tokens must equal an existing light colour.
- `pageThemes.test.js` verifies dark charcoal/teal/semantic/code primitives, complete 16-token dark
  page blocks, unique learner palettes, shared admin foundation, luminance hierarchy, the
  blue-channel safeguard and computed WCAG contrast from RGB values (including alpha blends).
- JS/JSX and stylesheet hygiene tests reject hardcoded colour literals and new `!important`
  declarations, and preserve Tailwind's `<alpha-value>` mapping.
- `highlightCode.test.js` covers syntax-highlight classes, escaping and language coverage;
  `pages.test.js` and `themeStorage.test.js` cover route identities and theme persistence.

Browser tooling now exists: Playwright (with axe) and Lighthouse run against local Chrome. Automated
tests prove token math, compilation and Chromium rendering; the full responsive matrix passes in both
themes at 320–3840 px. Firefox/WebKit, physical devices, screen readers and hover/focus feel remain
unverified.

## 3. Typography

- UI/body: `Inter, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif`.
- Code: `JetBrains Mono, Cascadia Code, Consolas, "Courier New", monospace` on a dark code surface.
- Scale: 12 / 14 / 16 / 18 / 20 / 24 / 30 / 36 px. Body 16px, line-height 1.65. Answer prose capped at
  `74ch` (`max-w-prose`); course-reader prose at `78ch` (`max-w-reader`).

## 4. Layout

```
Desktop ≥1024px                          Mobile <1024px
┌──────────┬──────────────────────┐      ┌──────────────────────┐
│ Sidebar  │ Header (breadcrumb,  │      │ Header ☰  title  🌙  │
│ 240–304px│         theme, admin)│      ├──────────────────────┤
│ (72px    ├──────────────────────┤      │ content (p-4)        │
│ collapsed)│ content max-w-7xl   │      │                      │
│ Learn +  │ (reader: prose + TOC)│      │ drawer: sidebar      │
│ Study    │                      │      │                      │
└──────────┴──────────────────────┘      └──────────────────────┘
```

- Sidebar: brand + desktop collapse toggle, grouped Learn/Study navigation, course progress mini-card,
  question-skill list, theme toggle and admin link. When collapsed to 72px it keeps icon-only links with
  title tooltips, hides section/skill labels, and persists via `localStorage['lms-sidebar-collapsed']`.
  Owner admin uses its own grouped `AdminShell` (not collapsible).
- Mobile: drawer with overlay, closes on route change, `Escape` and overlay click.
- Breadcrumbs on every nested page; last crumb is plain text with `aria-current="page"`.
- Course reader: sticky syllabus on the left, article in the centre, generated table of contents on the
  right (stacked below xl), plus article-scroll progress bar, study controls and note editor.
- Admin uses `max-w-7xl` to fit the Content Manager filters, topic list and authoring guide.

## 5. Components

| Component | Purpose | States |
| --- | --- | --- |
| `AppShell` | sidebar + header + `<Outlet/>` | — |
| `Sidebar` | navigation + skill list | loading, error |
| `PageHeader` | title, subtitle, actions slot | — |
| `Card` | rounded surface, restrained shadow | hover (if link) |
| `Button` | variants `primary/module/secondary/ghost/danger/danger-outline`, sizes `sm/md` | disabled, loading; dark hover/pressed/outline states |
| `Badge` | type/tag pill with semantic tones | dark soft-background overrides |
| `EmptyState` | icon, title, hint, optional action | — |
| `ErrorState` | message + **Retry** | — |
| `Skeleton` | shimmer blocks for lists | — |
| `AnswerRenderer` | sanitised HTML → prose with copy-able code blocks | — |
| `ConfirmDialog` | destructive confirmation, optional typed record title | busy, inline error |
| `RichTextEditor` | TipTap answer editor + toolbar + Paste Markdown dialog | disabled, empty |
| `RowControls` | accessible up/down/edit/delete buttons per row | disabled at list ends |
| `Breadcrumbs` | `nav aria-label="Breadcrumb"` | — |
| `ThemeToggle` | full or compact light/dark switch; initial choice falls back to system preference | — |

Rounded corners: `16px` cards (`rounded-card`), `8px` buttons/inputs, `9999px` pills. Shadows: subtle card
shadow and a lifted hover shadow. Gradients are limited to the page background wash and active/reader
accents; no heavy glassmorphism.

## 6. Answer typography

- `h1–h3` from pasted content are demoted one level visually so they never compete with the page title.
- Paragraph spacing `0.9em`; list markers indented `1.25em`.
- Tables: full width, sticky header optional, horizontal scroll container with `overflow-x:auto` and a
  visible scrollbar; cell padding `8px 12px`; header `surface-2`.
- Inline code: `surface-2`, 0.9em, `border-radius 4px`, no colour change.
- Fenced code: `--code-bg` (dark in both themes; dark mode uses the independent `#111315` / `#191c20` header / `#34383e` border palette), 13px, `overflow-x:auto`, language label top-left,
  **Copy** button that copies the original text including indentation, `white-space: pre`.
- Links: accent colour, underlined on hover, `rel="noopener noreferrer"` for external.
- Long words/URLs break with `overflow-wrap:anywhere`; images are constrained to `max-width:100%`.

## 6b. Admin content screens (Phase 3)

- `AdminShell` is the same visual language as the learner shell: fixed sidebar on desktop, drawer on mobile,
  grouped navigation with one item per screen that actually exists (Dashboard, Content Manager, Skills,
  Modules, Questions, Import, Backup, API status; the question editor is reached from Questions or its
  own route). Admin/studio pages share one charcoal foundation and vary only the identity colour; the
  standalone sign-in page uses its own charcoal gradient family.
- List screens use a simple bordered list (not a data grid): name/title, metadata line, counts, then
  `RowControls`. Create/edit forms sit on the same page, above the list, so there is no route churn.
- Filters on Modules and Questions live in the URL query string, so a refresh or a link keeps the same
  skill/module selected.
- The question editor has **Write** and **Preview** tabs. Preview reuses `AnswerRenderer` (including code
  Copy buttons), so what is previewed is what the learner sees.
- The toolbar wraps at narrow widths; dialogs are width-capped, scroll internally, lock background scroll
  and return focus. Delete of a question requires typing its exact title before the danger button enables.
- Reordering uses up/down arrow buttons rather than drag-and-drop, so it works with keyboard and touch.
- Saved banner is inline and dismissible; there are no toast-only confirmations.

## 6c. Search page (Phase 4)

- Search is a real page at `/search`, not a dropdown. The input is the first thing focused; `Escape`/the
  clear button empties it, and the skill filter sits beside it (stacked at narrow widths).
- States are explicit: idle (what will be searched), typing/loading skeleton, error with Retry, no matches
  with a clear-filters action, and results. The result count is announced with `aria-live="polite"`.
- Each result is one link to the question: title, skill / module context, a plain-text snippet with terms
  wrapped in `<mark>`, tags and the updated date. No nested links.
- When more than 50 results exist, the page says how many there really are instead of hiding them.
- Entry points: sidebar Search item, mobile header search icon, and a Home page secondary button.

## 7. Interaction details

- Keyboard: `Tab` order follows DOM; sidebar links reachable; `Escape` closes the drawer/dialogs. A `?`
  shortcut hint is deferred to Phase 14.
- Focus moves to the main content region on navigation (`tabIndex={-1}`), unless the destination already
  focused an element (the `/search` input), so screen readers still announce the new page.
- Loading uses skeletons after 150 ms to avoid flashing on fast local responses.
- Errors are inline (not toasts) when they block a region; toasts only confirm background saves.
- Reduced motion: transitions ≤ 120 ms and disabled under `prefers-reduced-motion: reduce`.

## 8. Copy and tone

Sentence case labels. Verbs for actions (`Save`, `Retry`, `Copy code`). Errors explain what happened and
what to do next, e.g. "Could not reach the API at http://localhost:5000/api. Is the server running? — Retry".
Never expose stack traces or raw MongoDB errors to the UI.

## 9. Accessibility checklist

- [x] Semantic landmarks (`header`, `nav`, `main`, `aside`, `footer`).
- [x] Skip-to-content link.
- [x] Every icon-only control has `aria-label`.
- [x] Form controls have visible labels (Phase 3 forms).
- [x] Focus visible on all interactive elements.
- [x] `aria-live="polite"` for save/status messages.
- [x] Colour is never the only signal (icons + text for done/favourite/error).
- [x] Automated RGB/WCAG contrast checks across light/dark tokens, controls, statuses, buttons and code.
- [ ] Full screen-reader and real-browser visual pass on learner/admin flows (Phase 14; still unverified).
- [ ] Real-device dark-theme QA at 390/768/1024/1440 px after the charcoal redesign (Chromium automated
  coverage passes; physical devices, Firefox/WebKit and screen readers unverified).

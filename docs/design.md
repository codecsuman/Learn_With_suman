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
`client/src/styles/themes/palette.css` (supplied L1–L4 / D1–D4 primitives),
`themes/light.css` and `themes/dark.css` (global theme), `tokens.css` (semantic, topic,
syntax and component roles) and `pages/identities.css` (page environments). `index.css`
only imports the stylesheet files.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `bg` | `#f7fafc` | `#111d37` | App fallback background |
| `surface` | `#fcfeff` | `#1f3460` | Cards, dialogs, elevated panels |
| `surface-2` | `#eef4f8` | `#283e6d` | Inline code, stripes, hover |
| `border` | `#cddbe4` | `#3e578b` | Decorative dividers, borders |
| `border-control` | `#738599` | `#8597b7` | Inputs, selects, textareas, outlined buttons |
| `text` | `#0f172a` | `#eff0f4` | Primary text |
| `muted` | `#4e5d70` | `#adbad2` | Secondary text |
| `accent` | `#0d7469` | `#2dd4bf` | Links, primary buttons, focus |
| `accent-soft` | `#e8f8f4` | `#0b3a37` | Selected nav, badges |
| `danger` | `#b91c1c` | `#fca5a5` | Delete, errors |
| `success` | `#166534` | `#4ade80` | Saved, done |
| `warning` / `warning-soft` | `#92400e` / `#fffbeb` | `#fbbf24` / `#382a07` | Warnings, drafts |
| `favorite` | `#92400e` | `#fbbf24` | Favourites |
| `on-accent` / `on-danger` | `#ffffff` | `#091324` | Text on solid accent/danger fills |
| `overlay` | `#0f172a` | `#091226` | Modal/drawer backdrops |

The routed shell layer adds a page identity gradient over the global theme. Contrast is
verified by tests from the actual RGB values, including alpha blends: body text 7:1,
normal text and semantic tones 4.5:1, and large text/icons/UI boundaries 3:1. Focus is a
2 px accent outline with a 2 px offset, never removed.

### 2.1 Page identities

Each route owns one identity, set once by the layout as `data-page` from
`client/src/config/pages.js` and defined for light and dark in
`client/src/styles/pages/identities.css`:

| Area | Pages and light palette intent |
| --- | --- |
| Learner | Home L2/L4 · Courses L1/L4 · Search L2/L4 · Prompts L2/L3 · Favorites L3/L4 · Revision L1/L2 · Sign in L1/L2 · Skill L2/L3 · Module L1/L3 · Question L1/L4 · Lesson reader L2/L4 |
| Studio | Content Manager L2/L4 · Question editor L1/L4 · Import L2/L4 |
| Admin | Dashboard L1/L4 · Skills L1/L3 · Modules L2/L3 · Questions L1/L4 · Backup L1/L4 · API status L2/L3 · Not found L1/L4 |

Every identity also has a complete dark block: D4 is the foundation, deeper navy
variants form backgrounds, and D3 lifts headers/elevated surfaces. Shells use the
identity for the full-page background, header, sidebar/drawer, navigation, footer and
page borders. Brand teal remains the colour of primary buttons, links and focus rings;
module/topic colours still win inside lessons; semantic status and difficulty colours
are never replaced. Code blocks keep independent dark surfaces and VS Code-style syntax
colours in both themes.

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
│ 264px    │         theme, admin)│      ├──────────────────────┤
│          ├──────────────────────┤      │ content (p-4)        │
│ Learn +  │ content max-w-7xl    │      │                      │
│ Study    │ (reader: prose + TOC)│      │ drawer: sidebar      │
│ nav      │                      │      │                      │
└──────────┴──────────────────────┘      └──────────────────────┘
```

- Sidebar: brand, grouped Learn/Study navigation, course progress mini-card, question-skill list, theme
  toggle and admin link. Owner admin uses its own grouped `AdminShell`.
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
| `Button` | variants `primary/secondary/ghost/danger`, sizes `sm/md` | disabled, loading |
| `Badge` | type/tag pill | — |
| `EmptyState` | icon, title, hint, optional action | — |
| `ErrorState` | message + **Retry** | — |
| `Skeleton` | shimmer blocks for lists | — |
| `AnswerRenderer` | sanitised HTML → prose with copy-able code blocks | — |
| `ConfirmDialog` | destructive confirmation, optional typed record title | busy, inline error |
| `RichTextEditor` | TipTap answer editor + toolbar + Paste Markdown dialog | disabled, empty |
| `RowControls` | accessible up/down/edit/delete buttons per row | disabled at list ends |
| `Breadcrumbs` | `nav aria-label="Breadcrumb"` | — |
| `ThemeToggle` | light/dark/system cycle | — |

Rounded corners: `16px` cards (`rounded-card`), `8px` buttons/inputs, `9999px` pills. Shadows: subtle card
shadow and a lifted hover shadow. Gradients are limited to the page background wash and active/reader
accents; no heavy glassmorphism.

## 6. Answer typography

- `h1–h3` from pasted content are demoted one level visually so they never compete with the page title.
- Paragraph spacing `0.9em`; list markers indented `1.25em`.
- Tables: full width, sticky header optional, horizontal scroll container with `overflow-x:auto` and a
  visible scrollbar; cell padding `8px 12px`; header `surface-2`.
- Inline code: `surface-2`, 0.9em, `border-radius 4px`, no colour change.
- Fenced code: `--code-bg` (dark in both themes), 13px, `overflow-x:auto`, language label top-left,
  **Copy** button that copies the original text including indentation, `white-space: pre`.
- Links: accent colour, underlined on hover, `rel="noopener noreferrer"` for external.
- Long words/URLs break with `overflow-wrap:anywhere`; images are constrained to `max-width:100%`.

## 6b. Admin content screens (Phase 3)

- `AdminShell` is the same visual language as the learner shell: fixed sidebar on desktop, drawer on mobile,
  one item per screen that actually exists (Dashboard, Skills, Modules, Questions).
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
- [ ] Full screen-reader pass on all admin flows (Phase 14).

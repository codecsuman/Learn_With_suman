# Learner Pages — README

This document explains the learner-facing screens of **Learn With Suman**:

| Area | Route | Page file | Page identity (light palette) |
| --- | --- | --- | --- |
| Home | `/` | `HomePage.jsx` | `home` · L2 / L4 |
| Courses | `/courses`, `/courses/:courseId` | `CoursesPage.jsx` | `courses` · L1 / L4 |
| Lesson reader | `/courses/:courseId/articles/:articleId` | `CoursesPage.jsx` | `lesson-reader` · L2 / L4 |
| Search | `/search` | `SearchPage.jsx` | `search` · L2 / L4 |
| Revision | `/revision` | `RevisionPage.jsx` | `revision` · L1 / L2 |
| Favorites | `/favorites` | `FavoritesPage.jsx` | `favorites` · L3 / L4 |
| Prompts | `/prompts` | `PromptLibraryPage.jsx` | `prompts` · L2 / L3 |
| Skill | `/skills/:skillId` | `SkillPage.jsx` | `skill` · L2 / L3 |
| Module | `/modules/:moduleId` | `ModulePage.jsx` | `module` · L1 / L3 |
| Question | `/questions/:questionId` | `QuestionPage.jsx` | `question` · L1 / L4 |
| Profile | `/profile` (and owner `/admin/profile`) | `ProfilePage.jsx` | `profile` / `admin-profile` · L2 / L4 (admin: L1 / L4) |
| Settings | `/settings/:section?` (and owner `/admin/settings/:section?`) | `SettingsPage.jsx` | `settings` / `admin-settings` · L2 / L4 (admin: L2 / L3) |

The app defines **25 page identities** in `config/pages.js`: the original learner/admin
identities plus `profile`, `settings`, `admin-profile` and `admin-settings`. Every
identity also has a dark environment (not the old navy D-series): each learner page gets a
distinct background/sidebar/card/hover/border set plus an identity colour (the new
profile/settings identities reuse the home/search and shared admin families), while admin
screens share one admin charcoal foundation. Exact light/dark palettes are documented in
[`client/README.md`](../../README.md) §9.3 and declared through `--dk-*` primitives in
`styles/themes/palette.css`. Page backgrounds rendered by the independent background
layer replace only backdrop variables, not these semantic/page colours or card surfaces.

> For the full frontend architecture (providers, API client, design tokens) see
> [`client/README.md`](../../README.md).
> For the owner screens see [`admin/README.md`](./admin/README.md).

---

## 1. Shared shell and page identity

Every learner page renders inside `layouts/AppShell.jsx`:

- **Desktop (`lg+`)** — sticky sidebar in a reserved grid column, sized with
  `clamp(15rem, 12vw, 19rem)` so navigation and content cannot overlap.
- **Mobile (`< lg`)** — sticky `h-14` header with menu button, logo and compact account
  menu/dialog, search shortcut and compact theme toggle; navigation opens in an overlay
  drawer (`w-72 max-w-[85vw]`). Signed-out visitors see the sign-in route.
- **Bottom tab bar (`< sm`)** — Home, Courses, Search, Revision, More.
- **Desktop footer** — signed-in accounts get `AccountMenu` (profile, settings, explicit
  light/dark flip, sign out), quick `PageColorPicker` and the full `ThemeToggle`; the
  collapsed icon rail uses a compact account modal/trigger and compact picker/toggle.
- **Main region** — `.app-main` uses the available width up to 120rem and exposes the
  `workspace` container for layouts that respond to their actual available space.
- **Skip link** — `Skip to content` → `#main-content`.
- **Page identity** — `AppShell` sets `data-page={pageForPath(pathname).key}` once on its
  root element. Resolved `ThemeContext` (`light`/`dark`, with System mode resolved from
  OS) toggles `.dark`; personal preferences apply root `data-*` attributes for sizing,
  spacing, motion and decorations, and the background renderer sets backdrop attributes.
  Components use only page environment tokens (`pg`, `pg-soft`, `pg-line`, `pg-ink`,
  `pg-bg`, `pg-header-bg`, `pg-section`, `pg-hover`, `pg-border`, …) and never hardcode a
  page colour. Route → identity mapping and palette intent live in `config/pages.js`
  (25 identities); exact light/dark values live in `styles/pages/identities.css`.

Every fetched region follows the same four states:

1. **loading** — skeletons from `LoadingState.jsx`.
2. **error** — `ErrorState` with a **Retry** button.
3. **empty** — `EmptyState` with an icon, explanation and optional action.
4. **data** — the rendered content.

All data access goes through `useApiResource` plus an `api/*` module; components never call
`fetch` directly. When fetcher dependencies change, `useApiResource` clears the previous
resource's data so a new skill/module selection cannot briefly show stale rows; a
same-dependency `reload()` keeps current data visible while refreshing.

---

## 2. Home page (`/`)

**File:** `HomePage.jsx`
**Page identity:** `home` → L2 / L4 light · dark charcoal home family (`#0E1516` bg, `#131C1E` header/sidebar, `#182325` card, `#5CD6C8` identity; `--pg-soft` header, identity icon tile).

### Purpose

The landing dashboard: shows what exists in the workspace, overall study progress, a short
course list, quick links to study tools and the saved question skills.

### Data sources

| Source | What it provides |
| --- | --- |
| `useSkills()` (`SkillsContext`) | Database skills with `moduleCount`, `questionCount`; `loading`, `error`, `reload`. |
| `listContent()` (`api/content.js`) via `useApiResource` | Hybrid list of code-file and database content entities (`skill`, `module`, `article`, …). |
| `useStudy()` (`StudyContext`) | `progress` — course/skill progress and overall completed topics. |

### Derived numbers

- **Courses** — entities with `kind === 'skill'`.
- **Modules** — entities with `kind === 'module'`.
- **Published topics** — `kind === 'article'`, `role !== 'reference'`, and
  `contentStatus` unset or `'published'`.
- **Saved answers** — `sumBy(skills, 'questionCount')`.
- **Course progress map** — merges `progress.courses` and `progress.skills` by `id`.

### UI structure

1. **`PageHeader`** — eyebrow `Learn With Suman`, title `Your learning workspace`,
   description, actions **Browse courses** (`/courses`, primary) and **Search everything**
   (`/search`, secondary).
2. **Stat tiles** (`grid grid-cols-2 gap-3 lg:grid-cols-4`) — Courses, Modules, Published
   topics, Saved answers. Each tile uses `rounded-card border border-line bg-surface px-4 py-3
   shadow-card` and a `bg-accent-soft text-accent` icon box.
3. **Overall progress** (conditional) — `ProgressBar` labelled `Course topics completed` when
   `progress.contentOverall.total > 0`.
4. **Courses section** (`mt-10`) — section label `Structured learning`, heading `Courses`,
   `View all` link. While the content request is loading, the section shows
   `CardGridSkeleton count={4}` in place of the list (so nothing above or below moves when
   data arrives). Each course card is a `surface-card surface-card-hover` link to
   `/courses/:id` with:
   - source badge — `Code course` (`bg-accent-soft text-accent`) or `Database`
     (`bg-surface-2 text-muted`);
   - title (turns `text-accent` on hover), description clamped to two lines;
   - optional compact `ProgressBar`;
   - `Open course` link text with an arrow that translates on hover.
5. **Study tools section** (`mt-10`, rendered after the content request settles) — three cards:
   **Revision cards** (`/revision`), **Favorites** (`/favorites`), **Unified search** (`/search`).
6. **Question skills section** (when `skills.length > 0` and content has settled) — heading
   `Question skills` with a module/answer summary; each card links to `/skills/:id`, shows
   answer count pill, description and compact progress.

### States

- **Initial loading** — `CardGridSkeleton count={4}` inside the courses section.
- **Skills load error** — `ErrorState` titled `Could not load your library` with retry.
- **Everything empty** — `EmptyState` `Your workspace is ready` explaining how to seed or
  create content, with a **Check again** button.
- **Courses empty** — inline dashed panel explaining how to add courses.
- **Content error** — inline `ErrorState` `Could not load courses`.

### Key classes

`rounded-card`, `border-line`, `bg-surface`, `shadow-card`, `surface-card`,
`surface-card-hover`, `section-label`, `bg-accent-soft`, `text-accent`, `text-muted`,
`text-ink`, `tabular-nums`, `line-clamp-2`.

---

## 3. Courses (`/courses`, `/courses/:courseId`, `/courses/:courseId/articles/:articleId`)

**File:** `CoursesPage.jsx`
**Page identity:** `courses` → L1 / L4 light · dark warm courses family (`#17130E` bg, `#1E1913` header/sidebar, `#251F17` card, `#E8B94A` identity); the article view uses `lesson-reader` (`#161513` bg, `#1B1A17` sidebar, `#211F1C` card, `#D9C9A3` identity).

The same component renders three views depending on the route params.

### 3.1 Catalogue (`/courses`)

- **Data:** `listContent()` (public) or `listOwnerContent()` when signed in as owner;
  `useStudy().progress`.
- **Tree helpers:** `buildTree(entities)` builds `byId` and `children` maps sorted by `order`;
  `descendantsOf(id, children)` recursively flattens a course subtree; `moduleArticles`
  collects topics through supported `group` containers; `visibleChildrenForQuery` /
  `visibleArticlesForQuery` implement syllabus search visibility and filtered counts.
- **Header:** `PageHeader` eyebrow `Learn`, title `Courses`, action link **Revision mode**
  (`/revision`).
- **Stat row:** Courses, Modules, Planned topics, Published topics.
- **Overall progress card** when `progress.contentOverall.total > 0`.
- **Catalogue toolbar:** section label `Your catalogue`, heading `All courses`, and a local
  **Find a course…** search input filtering title, description and tags.
- **Course cards** (`grid gap-4 md:grid-cols-2`) — `surface-card surface-card-hover` link to
  `/courses/:id` with:
  - `SourceTag` — `Code course` or `Database`;
  - title, description, module count, `published/total topics published`;
  - optional compact progress bar;
  - `Open course` call-to-action.
- **States:** loading skeleton, `ErrorState`, `EmptyState` `No courses yet`, and a dashed
  no-match message for the local filter.

### 3.2 Course overview (`/courses/:courseId`)

- **Layout:** Uses the shared `ResizableSplit` component (`client/src/components/ResizableSplit.jsx`):
  - **Left:** syllabus panel (`CourseSyllabus`) inside a resizable left pane.
  - **Handle:** always-visible sticky vertical separator (mouse/touch/pen pointer drag + keyboard ArrowLeft/ArrowRight and Home/End + double-click reset); hover and focus highlight it.
  - **Right:** lesson/content column (`.split-panel-right` / `.course-main`).
  - Width is shared across pages via `localStorage` key `lws-split-width` (default 272px, min 260px, max 480px).
  - On mobile (`<= 639px`), the handle hides and panels stack vertically.
  - Syllabus names keep normal word wrapping; overview lists use one column. Article tools “On this page” and compact “Notes” stay at the right from a 44rem article-pane width and stack below the article when narrower; the separate in-article sticky-note section stays in place. Code and tables scroll inside their own box.
- **Top bar:** `All courses` back link and a source note (`Markdown source under
  server/content/courses` or `Stored in MongoDB`).
- **CourseOverview hero card:** gradient header
  `bg-gradient-to-br from-accent-soft/80 via-surface to-surface`, source tag, difficulty pill,
  title, description, module/topic counts, owner-only preparation percentage, progress bar,
  **Start learning / Continue learning** button (links to first published topic) and
  `ExportMenu`.
- **Outline state notices:** messages for `outlineStatus === 'awaiting-topic-roadmap'` and
  `outlineStatus === 'partial-source-imported'`.
- **Module groups:** grouped by `part` when parts exist; modules directly under the skill
  that belong to no part stay visible in an `Other modules` section. Each module card lists
  its topic rows (including topics nested under supported `group` containers) with
  `ContentStatusBadge` for locked/draft topics, or says material is not supplied yet.
- **Syllabus search:** matching a container shows its full visible subtree; matching a
  nested topic keeps its ancestor containers visible. Module lesson counts include topics
  under `group` containers and reflect the active filter; valid nested lists use `<ul>`
  structure and group/part empty states explain whether material is absent or filtered.
- **Empty state:** `No modules yet` when the course has no modules.

### 3.3 Article reader (`/courses/:courseId/articles/:articleId`)

- Loads the selected article with `readContent` / `readOwnerContent` and renders
  `ArticleReader`, which also receives `all` entities for navigation.
- The same `ResizableSplit` layout is used here, so the syllabus remains visible/resizable beside the article.
- The same `lws-split-width` preference is restored on direct article navigation and after reload.
- Loading uses inline skeleton blocks (`skeleton h-4 …`), error uses `ErrorState`, and the
  syllabus panel stays visible.
- `TopicStickyNote` provides a short reminder for every topic, including pending topics.
  Each section supports up to 25 notes with titles, five color choices, pinning, search,
  copying, a text download, last-edited timestamps and undo for the latest deletion.
  Existing single notes load into the new collection without removing the original
  storage entry. Invalid saved data is protected from editing until loading succeeds.
  Notes save immediately in local browser storage, work without sign-in, and are shared
  by users of that browser profile. They do not sync across devices. Existing private
  owner notes continue to use the study API.
- Notes appear at the end of each lesson, module, submodule and course section. Module
  notes share the same storage key in the course overview and the direct module page.
- `.topic-reader-container` exposes the `topic` container. At 56rem the table of contents
  occupies a sticky right column; below that it appears below the lesson. The same note
  component is available in question, notes, cheat sheet, roadmap and prompt readers.

### Important logic

- `courseHref(entity, courseId)` → `/courses/:courseId/articles/:articleId` for file content,
  `/questions/:id` for database content.
- File-course topics with a non-published `contentStatus` show a status badge instead of a
  plain arrow.
- Owners see drafts/pending topics through the owner read endpoints.

### Key classes

`surface-card`, `surface-card-hover`, `split-panel`, `split-panel-left`, `split-panel-right`, `split-panel-handle`,
`course-main`, `topic-reader-grid`, `topic-tools`, `topic-sticky-note`, `bg-gradient-to-br`, `from-accent-soft/80`,
`via-surface`, `to-surface`, `section-label`, `skeleton`, `animate-rise`.

---

## 4. Search (`/search`)

**File:** `SearchPage.jsx`
**Page identity:** `search` → L2 / L4 light · dark cool-slate search family (`#12151A` bg, `#171B21` header/sidebar, `#1D2229` card, `#9DB8D6` identity).

### Purpose

Search database answers and published course articles together — titles, tags and full lesson
text. Results update as you type.

### Behaviour

- **Debounce:** 300 ms (`DEBOUNCE_MS`); clearing the input is immediate.
- **URL is the source of truth:** `?q=<query>&skillId=<skill>` is kept in sync with
  `setSearchParams(…, { replace: true })`. Refreshing or sharing the link reproduces the search.
  External URL changes (back/forward or sidebar links) are adopted while ignoring the page's
  own writes via `lastWrittenUrl`.
- **API:** `searchLibrary({ q, skillId })` from `api/lms.js`, called through `useApiResource`.
- **Highlighting:** `Highlight` splits plain text with an escaped regex built from `data.terms`
  and wraps matches in `<mark className="rounded bg-accent-soft px-0.5 text-ink">`. No HTML is
  injected.
- **Keyboard/focus:** search input is `autoFocus`, labelled `sr-only`; clear button has
  `aria-label="Clear search"`.
- **Filters:** skill `<select>` (`All skills` + database skills), disabled while skills load.
  An active filter shows a **Clear skill filter** ghost button.

### Structure

1. `PageHeader` — eyebrow `Search`, title `Search everything`.
2. Search form card (`rounded-card border border-line bg-surface p-3 shadow-card sm:p-4`) with
   icon-prefixed input, clear button, skill select, and helper text.
3. **Idle state** — `EmptyState` with ideas (`Java`, `HashMap`, `bytecode`, `collections`).
4. **Result count line** — `aria-live="polite"`, states `Searching…`, error text, or
   `N results for “query”`.
5. **Loading skeleton** — three card skeletons (`aria-busy="true"`).
6. **No matches** — `EmptyState` with **Clear search and filters** action.
7. **Results list** — each result is a single `Link` card with:
   - title with highlighted terms;
   - source pill `Course article` (`bg-accent-soft text-accent`) or `Database`
     (`bg-surface-2 text-muted`);
   - optional updated date;
   - skill / module breadcrumb line;
   - plain-text snippet with highlights;
   - tag pills `#tag`.
8. **Truncation notice** — when `data.truncated`, explains how many results are shown and how
   to narrow the search.

### Key classes

`rounded-card`, `border-line`, `bg-surface`, `shadow-card`, `shadow-lift`, `hover:border-accent/60`,
`bg-accent-soft`, `text-accent`, `text-muted`, `text-ink/80`, `tabular-nums`.

---

## 5. Revision (`/revision`)

**File:** `RevisionPage.jsx`
**Page identity:** `revision` → L1 / L2 light (low saturation) · dark deep-green revision family (`#0E1611` bg, `#131E17` header/sidebar, `#18261D` card, `#6FD6A0` identity).

### Purpose

Flashcard-style revision: choose a course or skill (and optionally a module), reveal each
answer, then mark **Got it** or **Review again**. Results are saved privately to the owner
account after every answer.

### Sign-in gate

- Uses `useAuth().checking` and `useStudy().signedIn`.
- While checking: status text `Checking your session…`.
- Signed out: `EmptyState` `Sign in to start a revision session` with a link to `/login` (learners and owner can sign in there).

### Selection panel (before a session starts)

- **Course or skill select** — grouped `<optgroup>`s:
  - `Code courses` — file skills with counts derived from descendant published articles
    (`descendantsOf`, excludes `role === 'reference'` and non-published statuses).
  - `Database skills` — `useSkills()` list with `questionCount`.
- **Module select** — dependent on the selected course/skill:
  - file course → modules from `listContent()` descendants;
  - database skill → `listModules({ skillId })`.
- **Shuffle card order** checkbox (on by default) styled with native `accent-accent`
  (`accent-color: rgb(var(--accent))`).
- **Missed cards summary** — `getRevisionCards({ scope: 'review' })` when signed in. Shows
  the number of cards marked **Review again** inside the current selection and offers:
  - **Review missed only (N)** when any exist;
  - **Start all cards** (primary when no missed cards exist, otherwise secondary).
- **Feedback areas** — inline `notice` (neutral) and `actionError` (`border-danger/30
  bg-danger/5 text-danger`).

### Session panel

- Header line `Card X of Y` plus live counts: answered, got it, to review.
- Buttons: **Shuffle remaining** (when more than one card remains) and **Exit session**.
- Thin progress bar (`h-2 overflow-hidden rounded-full bg-surface-2` with
  `bg-accent transition-[width] duration-300` fill).
- Card article (`rounded-card border border-line bg-surface p-5 shadow-card sm:p-7`) shows
  skill/module context, optional last-reviewed date, title and tag pills.
- **Before reveal:** dashed panel `Try to recall the answer…` with primary **Show answer**
  button (`autoFocus`).
- **After reveal:** `AnswerRenderer` renders the sanitised answer; actions are
  **Review again** (secondary) and **Got it** (primary, spinner while saving).
- Footer row: **Previous**, per-card status (`Saved for this card: …` / `Not answered yet`),
  **Next** (disabled until a result exists).
- Saving calls `setRevisionResult(card.id, result)`; a failed save keeps the card in place and
  shows an inline error.

### Session complete panel

- `Session complete` heading, summary sentence.
- Three `ResultTile`s: Reviewed (neutral), Got it (`text-accent`), Review again (`text-danger`).
- **Repeat next** list of missed cards (`bg-danger/10 text-danger` pill) linking back to the
  card.
- Actions: **Repeat missed only (N)**, **Start all cards again**, **Back to last card**,
  **Change selection**.

### Key classes

`rounded-card`, `border-line`, `bg-surface`, `shadow-card`, `bg-surface-2`, `bg-accent`,
`text-danger`, `bg-danger/5`, `border-danger/30`, `animate-spin`, `tabular-nums`,
`buttonClasses({ variant, size })`.

---

## 6. Favorites (`/favorites`)

**File:** `FavoritesPage.jsx`
**Page identity:** `favorites` → L3 / L4 light · dark deep-rose favorites family (`#190F13` bg, `#20141A` header/sidebar, `#281A20` card, `#F28BA8` identity; separated cards).

### Purpose

A private list of starred database answers and course topics, searchable inside the list.

### Behaviour

- **Sign-in gate** — `useAuth().checking` → skeleton; signed out → `EmptyState`
  `Sign in to see your favorites` with a sign-in link.
- **URL-synced search** — `?q=` is the source of truth, 300 ms debounce, external URL changes
  (back/forward) update the input.
- **Data:** `listFavorites({ q })` through `useApiResource`; re-fetches when `favoriteTick`
  changes.
- **Removal:** `handleRemove(id)` calls `toggleFavorite(id, false)`, tracks `removingId`
  per row (spinner) and shows inline `removeError` on failure.
- **Highlighting:** same escaped-regex `Highlight` component with `<mark>` styling.

### Structure

1. `PageHeader` — eyebrow `Your library`, title `Favorites`.
2. Search input with icon, clear button and hidden native cancel button.
3. `ErrorState` on load failure.
4. `ResultsSkeleton` while loading without data.
5. Empty states:
   - no results + query → `No favorites match that search` + **Clear search**;
   - no favorites at all → `No favorites yet` + **Find an answer**.
6. Result count line with optional `matching “query”` and truncation note.
7. Favorite cards — `rounded-card border border-line bg-surface p-5 shadow-card transition
   hover:border-accent/50`:
   - favourite-coloured star button (`text-favorite`, `fill="currentColor"`) to remove;
   - title link with highlight, source pill;
   - highlighted snippet;
   - skill link (course vs skill route based on `result.source`), module link or plain pill,
     first four tags and updated date.

### Key classes

`text-favorite`, `rounded-card`, `border-line`, `bg-surface`, `shadow-card`,
`hover:border-accent/50`, `bg-accent-soft`, `bg-surface-2`, `text-muted`.

---

## 7. Prompts library (`/prompts`)

**File:** `PromptLibraryPage.jsx` + `components/PromptCard.jsx`
**Page identity:** `prompts` → L2 / L3 light · dark plum prompts family (`#151119` bg, `#1B1620` header/sidebar, `#221C28` card, `#BCA2FF` identity; elevated cards).

### Purpose

Every prompt saved in modules of type `Prompt`, across all skills. Titles are searchable, tags
filterable, and the exact prompt text can be copied — placeholders like `{{topic}}`, line
breaks and code indentation stay intact.

### Behaviour / state

- **URL params:** `?q=<title search>&tag=<tag>`; `writeParams` normalises (trim query,
  lowercase tag) and uses `setSearchParams(…, { replace: true })`.
- **Debounce:** 300 ms for the title search; input stays in sync with external URL changes.
- **Data:** `listPrompts({ q, tag })` returns `{ results, total, tags, truncated }`.
- **Tag chips:** rendered from `data.tags` counts with a leading **All** chip. Clicking the
  active tag toggles it off (same as All). Chip classes come from `chipClass(active)`:
  active → `border-accent bg-accent-soft text-accent`, inactive → `border-line bg-surface
  text-ink/80 hover:border-accent/60 hover:text-ink`.
- **Loading:** `CardsSkeleton` grid of two cards; while refetching, results grid gets
  `opacity-60`.
- **Empty states:** filtered no-match state (message changes for query + tag, query only, tag
  only) with **Clear search and filters**; true empty state explains prompts live in Prompt
  modules created in Admin.
- **PromptCard:**
  - header with `MessageSquare` icon, title, tag pills, optional skill/module context links;
  - body preview from `question.plainText` clamped to five lines, or rendered
    `AnswerRenderer` when expanded;
  - **Copy prompt** button using `copyText(question.plainText)` with `Copied` / `Copy failed`
    states and an `aria-live` status for screen readers;
  - **Show full prompt / Collapse** toggle with `aria-expanded` and `aria-controls`;
  - **Open** link to `/questions/:id` and `ExportMenu` for the question.

### Key classes

`md:grid-cols-2`, `rounded-full`, `border-accent`, `bg-accent-soft`, `text-accent`,
`rounded-card`, `shadow-card`, `line-clamp-5`, `whitespace-pre-wrap`, `break-words`.

---

## 8. Question, skill and module pages

| Route | File | Role |
| --- | --- | --- |
| `/questions/:questionId` | `QuestionPage.jsx` | Direct question URL with breadcrumbs and `LessonArticle`. |
| `/skills/:skillId` | `SkillPage.jsx` | Skill overview: modules list with type badges, counts and progress. |
| `/modules/:moduleId` | `ModulePage.jsx` | Module reader for the module's questions/answers. |

These routes each have their own identity: `question` (L1 / L4 light · neutral charcoal
`#131415` bg / `#C0C4CC` identity), `skill` (L2 / L3 light · dark olive `#131608` bg /
`#B8DA5C` identity) and `module` (L1 / L3 light · dark warm-brown `#1A120E` bg /
`#F0A070` identity), all resolved centrally in `config/pages.js`.

### QuestionPage

- Fetches `getQuestion(questionId)` via `useApiResource`.
- Loading: `Breadcrumbs` + `AnswerSkeleton`.
- 404: `NotFoundBlock` `That question does not exist`, back label `Back to library`.
- Error: `ErrorState` `Could not load this question`.
- Success: builds breadcrumbs
  `Home → skill → module → question title` and renders
  `<LessonArticle question module navigation />`.

### SkillPage

- Fetches `getSkill(skillId)`.
- Loading `DetailSkeleton`, 404 `NotFoundBlock`, error `ErrorState`.
- `PageHeader` with eyebrow `${modules} module(s) · ${saved items}`, title, description and
  `ExportMenu scope="skill"`.
- Skill progress card (`ProgressBar`) when `skillProgress.total > 0`.
- Ordered list of modules: numbered tile (`bg-surface-2 text-muted`), title, `TypeBadge`,
  saved item count, compact progress bar and arrow.
- Empty state `No modules in this skill yet`.

### ModulePage

- Resolves a module and its questions, shows module type metadata, answers and study controls.
- Uses `ResizableSplit` for a two-panel layout:
  - **Left:** module question/index panel (sticky list of module questions / navigation context)
  - **Right:** active question/content panel (`ModuleTypeReader` / lesson content / study controls)
- The split width is shared with Courses page via `resizableLayout.js` (`lws-split-width`) and supports drag, keyboard resize, and double-click reset.
- Browser tests cover course overview, article reader and module index, saved width, clamping, no sideways page overflow, and 390/768/1024/1366/1920px with the desktop sidebar open and collapsed.
- Shared contract: `ResizableSplit` / `resizableLayout.js`, `lws-split-width`, 260–480px (default 272px), stack/hide when the available split container is 48rem or narrower. The current combined Playwright Chromium suite passed in the last clean run; screenshots for minimum/default/maximum are in `client/test-results/`; physical touch/pen, Firefox/WebKit and screen readers remain unverified.
- Uses the shared `module` identity and the same loading/error/not-found patterns.

### Common classes

`rounded-card`, `border-line`, `bg-surface`, `shadow-card`, `shadow-lift`,
`hover:border-accent/60`, `bg-surface-2`, `text-muted`, `text-ink/80`, `group-hover:text-accent`.

---

## 8b. Profile and settings pages (`/profile`, `/settings/:section?`, `/admin/profile`, `/admin/settings/:section?`)

**Files:** `ProfilePage.jsx` and `SettingsPage.jsx` are shared by learner `AppShell` and owner
`AdminShell`; routes are guarded by `RequireAccount` or `RequireOwner` respectively.

### ProfilePage

- Loads `getProfile()` and `getAccountStats()` through `useApiResource`, with loading,
  inline error/Retry, empty and data states.
- Shows the private avatar (`ProfileAvatar` backed by `GET /api/account/avatar`), display
  name/username, role, bio, join date and real study stats/recent activity links.
- Edit mode exposes allow-listed fields (display/full name, bio, location, education,
  profession, website, GitHub, LinkedIn) with length/URL validation and unsaved-change
  guards. A dirty Cancel asks before discarding.
- Photo selection validates PNG/JPEG/WebP and 2 MB/4096 px limits, decodes/re-encodes the
  raster (dropping metadata), saves profile + avatar, and offers remove photo. Errors
  leave the existing photo/data intact and announce inline.
- Successful saves reload the profile and update the shared auth cache/avatar version.

### SettingsPage

- `/settings/:section?` defaults to `appearance`; owner `/admin/settings/:section?`
  adds `dashboard`. Categories: `account`, `appearance`, `backgrounds`, `learning`
  (learner) or `dashboard` (owner), `security`, `accessibility`, `notifications`,
  `privacy`; unknown sections show an inline not-found message with a link to Appearance.
- `appearance`: Theme mode cards for System/Light/Dark (System reacts to OS changes),
  interface font size, interface density, sidebar preference, optional interface animation
  and decorative-background toggles, plus a reset-appearance confirmation (preserves
  profile, learning data and backgrounds). Reading font size/line spacing and the
  reduce-motion/reduce-background controls live under `accessibility`.
- `backgrounds`: page selector scoped to learner or admin workspace, per-theme preset
  grid with live rendered swatches/preview, effect/intensity/glow/position/direction
  controls, explicit **Apply to this page**, **Cancel preview**, **Reset this page**, plus
  confirmed apply-all-pages/reset-workspace actions. Preview changes are not saved until
  Apply; changes affect only the current theme and workspace and never clear
  progress/notes/profile.
- `security`: change password (current password, new password ≥8 chars/≤72 UTF-8 bytes,
  confirmation) and sign out other sessions; both require the current password and
  report inline status. `notifications` honestly explains delivery is not configured.
- `privacy`: link to personal profile, privacy explanation and personal JSON export
  download (no hashes/tokens/avatar bytes).
- Preferences persist via `PreferencesContext`: optimistic root updates, debounced
  revisioned PATCH, per-tab dirty drafts, conflict banner with explicit server/local
  resolution and Retry. Loading/error states and disabled-while-saving controls are
  present; `409 ACCOUNT_CHANGED` stops stale drafts from writing.

---

## 9. Cross-page reference

| Page | Identity (light · dark charcoal family) | Main API calls | Key components |
| --- | --- | --- | --- |
| Home | L2 / L4 · home `#0E1516` / `#5CD6C8` | `listContent` + `SkillsContext` + `StudyContext` | `PageHeader`, `ProgressBar`, `EmptyState`, `ErrorState`, `CardGridSkeleton` |
| Courses / reader | L1 / L4 · L2 / L4 · courses `#17130E` / `#E8B94A` · reader `#161513` / `#D9C9A3` | `listContent`, `readContent`, `listOwnerContent`, `readOwnerContent` | `CourseSyllabus`, `ArticleReader`, `ResizableSplit`, `ContentStatusBadge`, `ExportMenu` |
| Search | L2 / L4 · search `#12151A` / `#9DB8D6` | `searchLibrary` | `Highlight`, `SkeletonLine`, `EmptyState`, `ErrorState` |
| Revision | L1 / L2 · revision `#0E1611` / `#6FD6A0` | `getRevisionCards`, `setRevisionResult`, `listModules`, `listContent` | `AnswerRenderer`, `ProgressBar` (inline bar), `buttonClasses` |
| Favorites | L3 / L4 · favorites `#190F13` / `#F28BA8` | `listFavorites`, `toggleFavorite` | `Highlight`, `SkeletonLine`, `EmptyState`, `ErrorState` |
| Prompts | L2 / L3 · prompts `#151119` / `#BCA2FF` | `listPrompts` | `PromptCard`, `AnswerRenderer`, `ExportMenu`, `Button` |
| Question | L1 / L4 · question `#131415` / `#C0C4CC` | `getQuestion` | `Breadcrumbs`, `LessonArticle`, `NotFoundBlock` |
| Skill | L2 / L3 · skill `#131608` / `#B8DA5C` | `getSkill`, `ExportMenu` | `TypeBadge`, `ProgressBar`, `Breadcrumbs` |
| Module | L1 / L3 · module `#1A120E` / `#F0A070` | module + questions APIs | `AnswerRenderer`, `Breadcrumbs`, `ResizableSplit`, study controls |
| Profile | L2 / L4 · profile (reuses home `#0E1516` / `#5CD6C8`); admin-profile L1 / L4 · shared admin foundation | `getProfile`, `saveProfile`, `getAccountStats`, `getAvatar`, `uploadAvatar`, `removeAvatar` | `ProfileAvatar`, `useApiResource`, `useUnsavedChanges` |
| Settings | L2 / L4 · settings (reuses search `#12151A` / `#9DB8D6`); admin-settings L2 / L3 · shared admin foundation | `PreferencesContext`, `changePassword`, `revokeSessions`, `exportAccount` | `ThemeToggle`/theme cards, `PageColorPicker`, `ConfirmDialog` |

---

## 10. Conventions used by learner pages

- **No hardcoded colours** — use theme tokens (`bg-surface`, `text-ink`, `text-muted`,
  `border-line`, `border-control`, `accent`, `danger`, `success`, `warning`, `favorite`,
  `on-accent`, `on-danger`, `overlay`) or page environment tokens (`pg*`). Brand teal
  (`accent`) remains the primary action/link/focus colour on every page; the page
  environment identifies the current route in the shell, headers and navigation without
  recolouring actions or semantic states. In dark mode each page block also owns
  `--pg-card`, `--pg-surface` (elevated) and `--pg-input`; the shell's dark-only bridge
  maps global surface roles onto them, and light mode stays unchanged.
- **Status is never colour alone** — statuses include icons/labels (e.g.
  `ContentStatusBadge`, `TypeBadge`, numbered tiles, `Review again` pill).
- **Accessible interactive markup** — visible focus rings, `aria-label` on icon buttons,
  `aria-live="polite"` on counts/status, `aria-busy` on loading regions, `sr-only` labels
  for inputs.
- **Responsive** — mobile-first utilities; grids expand at `sm`, `md`, `lg`, `xl`; wide
  content scrolls inside its own container.
- **Motion** — one shared `rise-in` animation (`.animate-rise`) plus Tailwind
  `animate-pulse`/`animate-spin`; all suppressed under `prefers-reduced-motion: reduce`.
  Optional background effects/motion are also disabled by the personal reduced-motion
  preference, and CSS `prefers-reduced-motion` always wins.
- **Theme** — `lms-theme` selects `light`, `dark` or `system`; `ThemeContext` resolves
  System from `prefers-color-scheme` and toggles the `.dark` class on `<html>`; the
  pre-paint script in `index.html` avoids a flash of the wrong theme.
- **Backgrounds** — page backdrop preferences are personal (account/device) per theme and
  page; the background renderer only sets `--page-bg-*`/`--bg-*` variables and `data-bg*`
  attributes, never semantic/card/code colours. Exact behaviour is detailed in
  [`docs/account-settings-and-backgrounds.md`](../../../docs/account-settings-and-backgrounds.md).

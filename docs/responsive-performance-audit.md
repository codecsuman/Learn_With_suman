> Historical audit record. See [the December 2026 website audit](website-audit.md) and the root README for the current implementation and verification results.

# Phase 0 — Learn With Suman responsive and performance audit

Audit date: 2026-12-19. Scope: current working tree, including the owner's existing uncommitted changes. This is the approval-stage report; no application source, configuration, dependency, content, or tracked documentation was changed. The production build regenerated ignored client/dist files. Temporary browser scripts, screenshots and reports were written outside the repository. Tests wrote only to isolated test databases; no real owner account or production records were used. No branch, commit, push or deployment was made.

## Architecture and scope

React 18, React Router 6, Vite 5, Tailwind 3, Axios and four context providers drive the client. Routes are centralized in client/src/routes/AppRoutes.jsx. Express routes/controllers/services use Mongoose models for editable content, owner sessions and private study state. Markdown/JSON file courses use server/src/content/contentRegistry.js and unifiedContentService.js. The two study-state collections and permanent file: IDs must remain compatible. Export, import and backup are existing working features.

The five-layer theme architecture is already implemented. Frozen light tokens, centralized dark palettes, page identities, semantic colours, lms-theme storage and the pre-paint script are protected by passing tests. Layout work must preserve these contracts.

Repository inspection covered the root/client/learner/admin documentation, architecture/content/database/security/design/deployment documentation, package scripts and lockfile dependency trees, CI, Docker/nginx/PM2 configuration, routing, providers, API modules, components, page implementations, all 16 stylesheets, server routes/controllers/services/models/middleware and the content registry. There is no server README. Static parsing covered 144 client/server source JS/JSX files. Registry validation covered all 1,384 owner-visible entities. There are 1,383 public entities; one draft is intentionally excluded. There are 1,316 article/reference Markdown files.

There are no standalone Profile, Practice or Progress routes. Their listed capabilities are audited where they actually exist; no missing pages will be invented. The actual login route is /admin/login.

## Verified baseline

| Check | Result |
|---|---|
| Client tests | PASS: 29/29, 0 failed |
| Backend tests | PASS: 185/185, 37 suites, 0 failed, 152.82 seconds |
| Test isolation | MONGODB_URI_TEST=mongodb://127.0.0.1:27017/lms_responsive_audit_test; browser fixtures used a separate lms_responsive_browser_test database |
| Content validation | PASS: 1,384 entities, errors: [] |
| Production build | PASS: Vite 5.4.21, 1,834 transformed modules, 6.29 seconds |
| Main JavaScript chunk | 535.91 kB; gzip 152.22 kB; existing >500 kB warning |
| Lazy question editor chunk | 436.96 kB; gzip 138.18 kB |
| CSS | 83.50 kB; gzip 16.38 kB |
| Syntax checks | PASS: node --check on 99 server source/test/script JavaScript files |
| Dependency tree validation | PASS: npm ls --depth=0 in client and server |
| Declared dependencies | Client: 19 production + 5 development; server: 15 production + 2 development; 41 total declarations |
| ESLint | NOT TESTED: no ESLint dependency/config/script exists; parsing and syntax checks are not a substitute for lint rules |
| CSS declaration scan | 16 files parsed; 0 duplicate properties within individual rule blocks; cross-rule overrides and dynamic usage require separate judgment |
| Browser environment | Local headless Chrome 159.0.8154.112 through existing puppeteer-core; Playwright is not installed |
| Lighthouse / LCP / INP / CLS | NOT TESTED; no score or real-user metric is claimed |
| Physical devices / Safari / Firefox / Edge | NOT TESTED |
| Production API request latency/counts | NOT TESTED; local instrumented request counts are supplied in baseline.json |

PowerShell blocked npm.ps1; npm.cmd worked without changing execution policy. The initial sandboxed build could not read ancestor directories through esbuild; the approved build execution outside the sandbox passed. These are environment issues, not application test failures.

Commands run: npm.cmd --prefix client test; npm.cmd --prefix client run build; npm.cmd --prefix server test with the isolated test URI; npm.cmd --prefix server run content:validate; npm.cmd --prefix server run content:benchmark; npm.cmd --prefix client ls --depth=0; npm.cmd --prefix server ls --depth=0; node --check across server JS files. Read-only Babel/PostCSS scans supplied additional audit evidence.

Backend suites verify authentication/session handling, owner guards, CRUD, all module types, search, progress, favorites, notes, revision, prompts, sanitization, exports, import, backup/restore and hybrid content study. Passing API tests does not prove the complete browser workflow.

## Findings and proposed fixes

P0 = critical crash/content loss; P1 = broken interaction or inaccessible controls; P2 = performance/layout/accessibility; P3 = cleanup/maintainability. No P0 was reproduced. Rows marked risk require a targeted reproduction before implementation.

| File path | Problem | Affected device | Root cause/evidence | Proposed fix | Priority |
|---|---|---|---|---|---|
| client/src/layouts/AppShell.jsx; client/src/layouts/AdminShell.jsx | Open mobile drawer leaves the document scroll-locked after resizing to desktop | Tablet/laptop resizing | Chrome: drawer width becomes 0 at desktop, but body.style.overflow remains hidden | Close/reconcile drawer state on the desktop breakpoint, restore the prior scroll state, test resize in both shells | P1 |
| client/src/components/RichTextEditor.jsx | Paste Markdown footer controls fall below a short viewport | Landscape mobile / keyboard-constrained viewport | Chrome 568x320: dialog bottom=386px, viewport=320px; no internal scrolling | Constrain modal to available dynamic viewport height, scroll its content, keep close/footer actions reachable | P1 |
| client/src/layouts/AppShell.jsx; client/src/layouts/AdminShell.jsx | Drawer opening leaves focus on background trigger; no modal focus trap or background inertness | Keyboard users on mobile/tablet layouts | Chrome confirmed initial focus remains outside drawer; source has no dialog semantics/focus containment | Shared accessible drawer behavior with initial focus, containment, Escape, focus return and background inertness | P1 |
| client/src/components/ConfirmDialog.jsx; client/src/components/RichTextEditor.jsx | Modal keyboard and short-height handling is incomplete | All devices, especially landscape | Confirmation has initial focus/Escape but no focus trap/return; Markdown lacks trap/Escape/scroll lock and its textarea has no label | Share focused dialog behavior; label the textarea; ensure short-height scrolling and focus return | P1 |
| client/src/styles/layouts/shell.css; client/src/layouts/AppShell.jsx; client/index.html | Mobile fixed navigation has no safe-area padding | Notched mobile devices; physical verification pending | No safe-area-inset rules anywhere; bottom tab bar is fixed | Add safe-area-aware bottom spacing and matching content clearance; verify on devices | P2 |
| client/src/components/Button.jsx; client/src/components/ThemeToggle.jsx; client/src/components/RichTextEditor.jsx; client/src/styles/learning/code.css | Many controls are 32–40px high and inputs commonly use 12–14px text | Touch devices | h-8/h-9/h-10 button sizes, text-sm inputs, text-xs Markdown textarea | Provide comfortable mobile touch areas and practical 16px input text while preserving typography and palette elsewhere | P2 |
| client/src/components/Breadcrumbs.jsx; client/src/pages/SkillPage.jsx; client/src/pages/CoursesPage.jsx | Some titles/labels are truncated without an explicit full-text affordance | Narrow displays and long content | truncate and line-clamp usage on breadcrumb/title/stat/description text | Wrap meaningful labels or offer keyboard/touch accessible full text; stress-test long unbroken strings | P2 |
| client/src/pages/CoursesPage.jsx; client/src/components/course/ArticleReader.jsx | Multiple side columns can compress the reading column at laptop breakpoints | 1024–1440px; layout-quality risk | App sidebar plus 300px syllabus plus 220px TOC at xl | Choose side-column breakpoints from remaining reader width; retain syllabus/TOC through disclosures when collapsed | P2 |
| client/src/utilities/enhanceAnswer.js; client/src/styles/learning/prose.css; client/src/styles/admin/editor.css | Reader table scroll wrappers are not keyboard-focusable; editor wide-table behavior needs a stress case | Keyboard/touch users | Generated table-scroll div has no tabindex/name; editor does not use the reader enhancer | Make intended local scroll regions accessible and contain editor tables without dropping columns or altering code whitespace | P2 |
| client/src/components/ExportMenu.jsx | Fixed-width, absolutely placed menu has no edge/height collision handling | Narrow/short viewports; placement risk | w-56 and right-0 without collision logic; tested 320px question-menu placement fits | Bound menu width/height and verify triggers near each edge before choosing a minimal placement fix | P2 |
| client/src/routes/AppRoutes.jsx | Most admin and learner routes are eagerly imported into the initial chunk | All, especially slow mobile | Only QuestionEditorPage is lazy; measured main chunk 535.91kB | Lazy-load route groups where beneficial; preserve loading, direct URLs and navigation; measure chunk changes | P2 |
| client/src/components/StudyControls.jsx; client/src/components/NoteEditor.jsx; client/src/context/StudyContext.jsx | Controls and notes fetch the same study state separately | All signed-in lesson views | Both call loadState(questionId); provider performs an independent request each time | Share/deduplicate in-flight per-owner/per-content reads with mutation invalidation and stale-response protection | P2 |
| client/src/context/AuthContext.jsx; client/src/context/StudyContext.jsx; client/src/components/ApiStatus.jsx | Async request lifecycle is not consistently guarded | Rapid navigation/logout; risk | Auth probe/poll requests lack cancellation; progress responses can race | Add targeted cancellation or generation guards, scope private state to owner identity, test logout/response races | P2 |
| client/src/pages/CoursesPage.jsx; client/src/App.jsx; client/src/context/SkillsContext.jsx | Avoidable public-then-owner fetches and repeated admin skill-list reads | Signed-in startup/navigation | Course request starts before auth check resolves; several admin pages fetch skills despite the global provider | Delay identity-dependent reads until auth settles; reuse/invalidate existing shared skills source where semantics match | P2 |
| server/src/services/unifiedContentService.js | A single database article read loads all answer bodies | All API clients; grows with library | getContentById(database ID) calls getContent({bodies:true}) then finds one entity | Read target and required context/sibling metadata directly; preserve response shape and navigation order | P2 |
| server/src/content/contentRegistry.js; server/src/controllers/searchController.js; server/src/services/searchService.js | Registry holds every rendered body; search repeats HTML-to-text work; rescan walks every file | Growing file-course library | Cached rendering already exists, but all bodies remain resident and search rebuilds projections | Reuse search projections with proven matching parity, reduce unnecessary copying and benchmark; introduce bounded/on-demand bodies only if measured benefit justifies complexity | P2 |
| server/src/controllers/searchController.js; server/src/controllers/questionController.js; server/src/routes/content.js | Response caps do not always bound database candidate loading or full metadata fetches | Large libraries | Search fetches all regex candidates before ranking/capping; several list reads are unbounded | Preserve search ranking/total semantics; add optional pagination/projections or cursor processing with compatibility tests; use query plans before recommending indexes | P2 |
| server/src/services/export/contentLoader.js | Question export fetches the same module twice | All exports | Parallel module fetch plus second module lookup for skillId | Reuse the fetched module to read skill context; keep PDF/DOCX/PPTX content/order tests | P2 |
| client/src/pages/admin/AdminBackupPage.jsx | Backup preview omits the optional file-article study-state count | Admin backup/restore preview | CountGrid lists only four fields; server returns optional contentStudyStates | Display the optional count without changing the backup schema or restore contract | P2 |
| server/package.json; server/node_modules/puppeteer-core/package.json; .nvmrc | Declared Node support disagrees with an installed dependency | Node 20 installations | Server says >=20; puppeteer-core 26.2.0 requires >=22.12.0; .nvmrc and Docker already use 22 | Align documented/declared runtime after checking deployment compatibility; no unrelated upgrade | P2 |
| client/package.json; client/tests; .github/workflows/ci.yml | No lint, browser-responsive, accessibility or performance gates | All devices | Current client tests run in Node; CI only validates/tests/builds | Add useful lint and reusable browser tests after approval; establish baselines before enforcing performance budgets | P2 |
| client/src/components/course/CourseSyllabus.jsx; client/src/pages/RevisionPage.jsx; server/src/services/export/docxRenderer.js | Three unused imports | All / maintainability | Babel binding scan plus source search: Circle, ErrorState, AlignmentType | Remove only those bindings, then run affected tests/build | P3 |
| client/src/pages/HomePage.jsx; client/src/pages/CoursesPage.jsx; server/src/controllers/searchController.js; server/src/controllers/studyController.js; server/src/services/answerSanitizer.js; server/src/services/searchService.js | Unused computations/helpers | All / maintainability | topicCount; unused Catalog byId binding; emptyPayload; emptyRevisionPayload; hasHljsClass; write-only inAnswer | Verify each exact binding and side effects, remove only unused work; retain other same-named helpers that are used | P3 |
| client/src/components/Badge.jsx; client/src/components/ui/IconButton.jsx; client/src/components/ui/ToggleChip.jsx | No incoming source import found | Maintainability | Static/literal-dynamic import graph plus repository search; components are mentioned in docs | Review whether to use or remove these three components and update docs; do not delete on graph output alone | P3 |
| client/src/pages/SearchPage.jsx; client/src/pages/FavoritesPage.jsx; client/src/pages/PromptLibraryPage.jsx; client/src/pages/CoursesPage.jsx; client/src/pages/RevisionPage.jsx | Similar debounce/tree logic appears in several places | Maintainability | Equivalent portions coexist with different URL/filter semantics | Extract only truly equivalent portions and retain feature-specific behavior | P3 |
| client/src/pages/admin/ContentManagerPage.jsx; client/src/utilities/enhanceAnswer.js | Small timer cleanup/retention opportunities | Long-lived sessions | Clipboard timeouts lack component cleanup; expired code-copy timer handles stay in a Set until unmount | Clear pending timers on cleanup and release completed handles | P3 |
| LMS_Agent_Guide.md; docs/testing-and-qa-debugging.md; related verification docs | Browser-tooling availability statement is stale | Maintainers/QA | Docs say no browser available; local Chrome/Puppeteer worked during this audit | Record actual environments and limitations; preserve owner's uncommitted documentation edits | P3 |

## Performance measurements

These are local lab values, not production guarantees. The actual registry measurement ran alongside the browser audit: cold refresh 4,133ms, public metadata listing 6.16ms, forced warm rescan 182ms, process RSS 183MB. RSS is total Node process memory, not a measured application leak or a baseline delta.

The existing synthetic benchmark creates isolated temporary files and cleans them up:

| Synthetic articles | Cold startup | Metadata list | Warm rescan | Process RSS |
|---:|---:|---:|---:|---:|
| 100 | 157ms | 0.37ms | 7ms | 64MB |
| 1,000 | 1,455ms | 1.63ms | 78ms | 98MB |
| 10,000 | 12,065ms | 14.56ms | 687ms | 218MB |

All three fixtures had zero validation errors. Sequential process RSS includes retained/runtime memory and is not a per-fixture heap delta. No LCP, INP, CLS, Lighthouse score, production query plan or real-user performance measurement was obtained.

## Implementation plan after approval

1. Establish the dedicated refactor/responsive-performance-cleanup branch without staging or overwriting the owner's existing changes. Preserve the baseline artifacts and add the agreed report to project documentation. Record a source/data rollback strategy; no database migration is planned.
2. Responsive foundation: retain Tailwind breakpoints and colour tokens; fix min-width/text wrapping, mobile input/touch sizing, dynamic-height containers and safe-area spacing. Never add global horizontal overflow hiding. Run client tests/build and geometry regressions.
3. Navigation/shared overlays: fix resize scroll-lock; implement reusable focus/scroll behavior for learner/admin drawers and confirmation/Markdown dialogs. Verify Escape, Tab/Shift+Tab, focus return, background isolation, short-height viewports and route changes.
4. Tablet/laptop/desktop: adjust available-width decisions for syllabus and TOC, validate 320–3840px plus breakpoint edges and short laptop heights. Retain every navigation option through accessible alternatives.
5. Learner pages: Home, catalogue/course/reader, skills/modules/questions, Search, Favorites, Prompts, Revision and not-found. Stress long titles/tags/code/tables, empty/error/loading states and both themes. Preserve progress, notes, search URL behavior, code-copy bytes and previous/next navigation.
6. Admin pages: dashboard, Content Manager, API status, skills/modules/questions, new/edit editor, import, backup/restore, login and admin not-found. Fix backup preview counts and wrapping; keep all actions accessible. Rehearse modifying workflows only with isolated fixture data.
7. Educational/shared content: keyboard-accessible table/code scrolling, editor table containment, menu edge behavior, mobile keyboard constraints, reduced motion and zoom/reflow. Preserve Markdown, Java/DSA material, source references and HTML sanitization.
8. Verified cleanup/CSS: remove the specifically confirmed unused bindings first. Review unreferenced components separately. Audit dynamic selector uses, TipTap/highlight classes, content-generated markup, peer dependencies and deployment scripts before any deletion. Keep uncertain items; report all removals with evidence. No speculative dependency or asset removal.
9. React/API lifecycle: deduplicate the study-state read, protect owner-scoped async state against stale responses, reuse existing shared skills data and reduce identity-transition fetches. Extract shared debounce/tree logic only with parity tests. Profile before adding broad memoization.
10. Backend/content: optimize single-item reads and duplicate export queries, reuse compatible search projections, measure metadata payloads and candidate processing. Retain public/private visibility, last-valid-content behavior and the request-driven refresh mechanism. Recommend indexes separately from query-plan evidence; do not apply production index operations.
11. Bundles/assets: lazy-load appropriate routes while preserving navigation and error/loading behavior. Compare initial and total JS/CSS gzip sizes; keep lazy highlighting/editor behavior. Verify image dimensions/lazy-loading only where beneficial. Do not change frozen light colours to improve scores.
12. Automation: add reusable Playwright coverage using isolated fixtures and real API contracts, both themes, all actual route families, document overflow, critical controls, navigation, dialogs, stress data, failed requests and runtime/console errors. Capture before/after screenshots at 320/390/768/1024/1366/1440/1920 and additional relevant widths. Use available browser engines and report missing ones honestly. Add focused accessibility checks and Lighthouse lab conditions if tooling can be provisioned.
13. Production verification/documentation: run all 185+ server tests, client tests, content validation, lint, builds, browser regressions and measured performance checks after major changes. Record environment limits and remaining manual device/zoom/keyboard/viewer checks. Update PROGRESS.md and relevant docs without overwriting existing edits. Deliver files-changed, cleanup-safety, performance, route/device and functionality reports. Do not push, merge or deploy.

The implementation gate is the user's explicit instruction: "Wait for my approval after Phase 0 before modifying the project." Approval authorizes the remaining sequential phases; repeated routine permission requests are not planned. Production database changes, push/merge/deploy remain outside this approval scope.

## What is deliberately retained

All learning content, database relationships/records, routes, API contracts, auth/session behavior, backup compatibility, owner preferences, local storage keys, frozen light tokens, dark/page identities, logging and sanitization are retained. No dependencies/assets/CSS selectors/components/functions were removed during Phase 0. No unsupported cleanup totals or before/after improvement percentages are claimed.

## Remaining verification limits

Browser baseline reads use real Express handlers and MongoDB fixtures via a local interception harness. The owner is injected as an isolated test session; browser login/password entry, real cross-origin cookie delivery, network latency and deployed CORS are not validated by that harness. API authentication tests pass separately. Non-GET browser API calls are blocked, so read-only baseline visits do not prove create/save/delete/import/restore through the UI. API suites verify these writes in isolation.

Physical iPhone/Android, Safari/WebKit, Firefox, Edge, real mobile keyboards/safe areas, screen readers, browser zoom percentages, all module-type browser interactions, real clipboard/download viewers, deployed assets/cache behavior and production query performance still require subsequent checks. Only representative screenshots have been visually inspected; generated images are evidence, not an automatic visual-regression pass.

## Completed responsive baseline

336 route/theme/viewport visits: 24 route examples ? 7 widths ? 2 themes. Widths: 320, 390, 768, 1024, 1366, 1440, 1920px. Both light and dark were exercised. All 336 had no document-level horizontal overflow, no alert-region error text and no uncaught page exceptions captured by the harness. An additional 16 reader checks in the final dark theme covered 360, 375, 414, 430, 600, 820, 1280, 1536, 2560, 3840, 639, 640, 767, 1023, 1279 and 1535px; all had no document-level overflow. Thus every requested width was sampled, but only the seven main widths covered every route example.

112 viewport screenshots were generated (8 major views ? 7 widths ? 2 themes). These are baseline images, not completed before/after comparisons.

PASS below means only the measured document-overflow check for the visited state. It does not mean all interactions, accessibility, keyboard behavior, real devices or all content examples pass. Laptop and desktop observations use a 900px height in this matrix; separate short-height interaction checks reproduced the dialog failure.

| Route example | Mobile 320/390 | Tablet 768/1024 | Laptop 1366/1440 | Desktop 1920 | Local initial API requests at 390/light |
|---|---|---|---|---|---:|
| `/` | PASS | PASS | PASS | PASS | 5 |
| `/courses` | PASS | PASS | PASS | PASS | 6 |
| `/courses/file%3Ajava` | PASS | PASS | PASS | PASS | 6 |
| `/courses/file%3Ajava/articles/file%3Ajava-company-wise-coding-preparation-accenture-count-the-digits-in-an-integer-8d9a4e2e23` | PASS | PASS | PASS | PASS | 10 |
| `/skills/6b26b7a41beceb88516037b0` | PASS | PASS | PASS | PASS | 5 |
| `/modules/6b26b7a41beceb88516037b4` | PASS | PASS | PASS | PASS | 8 |
| `/questions/6b26b7a41beceb88516037ba` | PASS | PASS | PASS | PASS | 7 |
| `/search?q=java` | PASS | PASS | PASS | PASS | 5 |
| `/prompts` | PASS | PASS | PASS | PASS | 5 |
| `/favorites` | PASS | PASS | PASS | PASS | 5 |
| `/revision` | PASS | PASS | PASS | PASS | 6 |
| `/missing` | PASS | PASS | PASS | PASS | 4 |
| `/admin` | PASS | PASS | PASS | PASS | 4 |
| `/admin/content` | PASS | PASS | PASS | PASS | 4 |
| `/admin/api` | PASS | PASS | PASS | PASS | 4 |
| `/admin/skills` | PASS | PASS | PASS | PASS | 4 |
| `/admin/modules` | PASS | PASS | PASS | PASS | 5 |
| `/admin/questions` | PASS | PASS | PASS | PASS | 6 |
| `/admin/import` | PASS | PASS | PASS | PASS | 3 |
| `/admin/backup` | PASS | PASS | PASS | PASS | 3 |
| `/admin/questions/new` | PASS | PASS | PASS | PASS | 5 |
| `/admin/questions/6b26b7a41beceb88516037ba/edit` | PASS | PASS | PASS | PASS | 6 |
| `/admin/missing` | PASS | PASS | PASS | PASS | 3 |
| `/admin/login` | PASS | PASS | PASS | PASS | 2 |

The IDs above are disposable fixture IDs, except for the real file-course article. The API request counts are local read requests on full-page navigation in an authenticated fixture session (except login), not production counts. Public-to-owner transitions, study reads and hidden shell mounts are included. Browser cache, failed-request auditing and console warnings were not comprehensively measured by this harness.

The known interaction checks are recorded separately: learner drawer entry focus stays on its background trigger; resizing the open drawer to desktop leaves body overflow hidden; Escape from the initial trigger closes the learner drawer; question export menu fits at 320px; the confirmation dialog focuses Cancel; Markdown textarea lacks a label; Markdown dialog at 568x320 extends to 386px and clips its footer. Admin drawer equivalence is established by matching source behavior and needs a dedicated interaction regression.

Raw evidence: [baseline.json](../artifacts/responsive/before/baseline.json). Screenshots use light-WIDTH-INDEX.png / dark-WIDTH-INDEX.png, where indices are 0=Home, 2=course overview, 3=article, 7=Search, 12=admin dashboard, 13=Content Manager, 20=new question editor, 23=login. Supplemental dialog screenshot: ../lws-responsive-audit-RsMHPx/markdown-landscape-568x320.png. Supplemental interaction JSON: ../lws-responsive-audit-EDumqk/interactions.json.

## Implementation outcome (2026-12-20)

All phases above were implemented on `refactor/responsive-performance-cleanup`. The final verified state:

- Server **187/187** tests in 37 suites; client **34/34**; `content:validate` **1384 entities / 0 errors**;
  ESLint clean; production build **1837 modules** (main JS 294.36 kB / gzip 93.88 kB, CSS 84.85 kB /
  gzip 16.75 kB, no chunk-size warning).
- Playwright in Chromium (local Chrome): **38/38 responsive** checks (24 route examples × 17 widths
  320–3840 px × both themes, no document overflow, no unexpected console errors, axe scans) and
  **4/4 workflow** regressions (CRUD, study persistence, module types, theme persistence, search,
  prompts, exports, import, backup/restore, retry/empty states, study-read dedupe).
- Lighthouse lab comparison (390×844, simulated mobile, 3 runs): performance **93/80/82 → 100/100/100**,
  accessibility 100, LCP ~1.21 s, **CLS 0.105/0.442/0.375 → 0.000/0.000/0.000**, TBT 225/14/11 → 9/13/13 ms,
  transfer **1,464,783 → 1,227,668 bytes (−16.2%)**.
- Remaining limits: physical devices, Firefox/WebKit, screen readers, real mobile keyboards/safe areas,
  browser zoom percentages and the older B19–B49 manual walkthroughs are still unverified. These are lab
  numbers, not real-user INP or production measurements.

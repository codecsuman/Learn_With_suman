# Java skeleton verification

> **Historical verification record — updated status (2027-01-01):** this page records the early Java skeleton
> step when only the 1 course / 6 parts / 61 modules containers existed (0 topics). The Java course later
> imported and supplemented all supplied material: the standalone HTML course and complete CSS course were
> added afterwards, so the full registry now validates at **1519 entities / 0 errors** (137 containers + 1382
> Markdown files: **1270 published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references;
> 0 pending CSS lessons**). The Java portion remains **68 containers + 1316 Markdown files: 1204 published
> learning articles, 112 source references, 0 pending Java topics**. Course reader TOC/progress, syntax highlighting and hybrid content study state are now
> implemented as well. Items below marked pending describe the earlier skeleton snapshot unless also
> listed as still pending in [content-architecture.md](content-architecture.md).

This was a partial implementation of the later master prompt, bounded by the owner's explicit instruction to wait for the full roadmap before creating topics.

## Delivered counts

| Item | Actual count |
| --- | ---: |
| Main course | 1 |
| Parts | 6 |
| Modules | 61 |
| Topics extracted | 0 |
| Markdown article files | 0 |
| Pending articles | 0 |
| Draft articles | 0 |
| Published articles | 0 |
| Registry validation errors | 0 |

Module counts by part are 12, 23, 2, 2, 8 and 14. The course plus its parts and modules comprise 68 JSON configuration files. No example topic tables have been imported, no target of 950 questions has been manufactured, and no Java answer bodies have been added. Pending topics will be created only from the actual roadmap.

## Source and mapping

The supplied prompt is retained in `docs/sources/java-skeleton-request.txt`; the ordered module manifest is `docs/sources/java-module-outline.json`. IDs and relative configuration paths for every container are in [Java course structure](java-course-structure.md). Its generator reads the actual registry rather than a hardcoded tracker table.

## Application changes

New runtime files: `server/src/content/contentTracker.js`, `client/src/components/learning/ContentStatusBadge.jsx`, and `server/scripts/report-java-content.js`.

Updated runtime files: `server/src/content/contentRegistry.js`, `server/src/services/unifiedContentService.js`, `server/src/routes/content.js`, `server/scripts/content.js`, `server/content/templates/article.template.md`, `client/src/api/content.js`, `client/src/pages/CoursesPage.jsx`, `client/src/pages/admin/ContentManagerPage.jsx`, root and server `package.json` scripts.

New tests: `server/tests/javaSkeleton.test.js`. Documentation added: this verification record, Java course structure, Java content tracker, adding learning answers, content authoring rules, and retained source/manifest. README, PROGRESS, content architecture/schema/authoring, syllabus implementation and API docs updated.

## Checks

- Initial combined isolated tests: 14 passed, 0 failed. After adding detail/navigation coverage, the six-test Java skeleton suite passed separately. Fixtures use temporary directories, never the real Java content folder.
- `npm.cmd run content:validate`: 68 entities, zero errors.
- `npm.cmd run content:java-report -- --write-doc`: successfully regenerates the complete part/module mapping from the registry.
- Syntax checks passed for the registry, tracker, content routes, generator and Java report script.
- Final frontend production build passed: 1,811 modules transformed. This verifies compilation, not browser interactions.
- First full server test output reported 158 passed, 0 failed. PowerShell treated npm's stderr notices as a NativeCommandError and returned a nonzero wrapper exit code. The final direct Node subprocess run passed **159 tests, 0 failed, 33 suites**, in 116 seconds with process exit code 0, including the added detail/navigation test. Historical disappearing-record failures were not reproduced; their original cause has not been diagnosed.
- The configured automated database name was checked without exposing connection details: `lms_test`. No production database schema changes, imports, resets or file-body inserts were performed. Existing database API tests exercise the preserved features.
- Browser verification was not performed. No connected browser tool was available in the tool discovery. Mobile layout, keyboard navigation, themes, clipboard behavior, owner preview and downloads need a browser walkthrough before release approval.

## Remaining work (updated status)

The earlier bullets below were written at skeleton time. Current status:

- The supplied six-part / 61-module Java roadmap and all supplied Java lessons are imported; `mss.md`
  audits the roadmap. The Java portion contributes 68 containers + 1316 Markdown files (**1204 published
  learning articles**, **112 source references**, **0 pending Java topics**); the full Java+HTML+CSS
  registry reports **1519 entities / 0 errors** (1270 published learning articles across the three courses,
  112 Java references, 0 pending CSS lessons). Publication is not a guarantee of instructional correctness;
  full content review remains separate.
- File-based done/favourite/notes/revision state is now integrated through `ContentStudyState` and merged
  progress/favorites/revision/search; backup export/validate/restore supports optional
  `contentStudyStates`. Manual browser verification remains pending.
- Syntax highlighting (lazy `highlight.js`), table of contents, reading progress, content study and
  backup compatibility are implemented. Still pending: mixed-source child CRUD/recovery, deeper
  topic-group entities, ranked file-body search, local asset handling, incremental watcher/push refresh
  and complete-part/mixed-source exports.
- Current reader/API refresh is request-driven; use Reload and validate or refresh the browser after file
  edits. Registry changes alone do not push updates to an open browser.
- Public exports and reading navigation exclude pending/draft articles; published file articles feed the
  existing export renderers. Desktop export/viewer behavior and browser rendering remain unverified.

## Frontend walkthrough (current; manual browser verification pending)

Start the server and client with the existing development commands. Open `/courses/file%3Ajava`; confirm
the course has six expandable parts and 61 modules with published lessons (1204 learning articles plus
112 references; 0 pending topics). Open a lesson to check the reader table of contents, reading progress,
syntax highlighting, Copy button, study controls and both themes at mobile/tablet/desktop widths. Sign in
and open `/admin/content`; expect parts 6, modules 61, a populated topic list, validation with 0 errors
and preparation counts derived from published learning topics (references excluded). Check keyboard
focus, the charcoal dark palette and frozen light appearance, then record results honestly in
`PROGRESS.md`.

The earlier skeleton walkthrough expected 0 topics/0% preparation; that snapshot is superseded by the
imported content. For future corrections, use [Adding learning answers](adding-learning-answers.md) and
never send an answer for an invented or ambiguous topic.

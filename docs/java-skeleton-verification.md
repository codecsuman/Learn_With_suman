# Java skeleton verification

This is a partial implementation of the later master prompt, bounded by the owner's explicit instruction to wait for the full roadmap before creating topics.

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

## Remaining work

- Full topic source, topic groups, problem numbers, difficulties, practice/reference sections and exact topic ordering are not available yet. No claim of complete roadmap coverage can be made.
- File-based learning completion, favourites, notes, revision and reading history remain unintegrated. This tracker counts preparation only and does not fabricate personal completion.
- Mixed-source child CRUD/recovery, deeper topic-group entities, ranked body search, syntax highlighting, TOC, local asset handling, incremental watcher/push refresh and expanded backup compatibility remain pending from the broader architecture request.
- Current reader/API refresh is request-driven; use Reload and validate or refresh the browser after file edits. Registry changes alone do not push updates to an open browser.
- Public exports and reading navigation exclude pending/draft articles. Future published file articles feed existing export renderers; desktop export behavior remains unverified.

## Frontend walkthrough

Start the server and client with the existing development commands. Open `/courses/file%3Ajava`; confirm six expandable parts and 61 modules, with a message explaining the awaited topic roadmap. Sign in and open `/admin/content`; expect parts 6, modules 61, topics 0, preparation 0%, and no published articles. Check both themes, mobile width and keyboard navigation.

Next input required: the full topic roadmap. After it is imported, supply the first answer with exact part/module/topic and its permanent ID or source path using [Adding learning answers](adding-learning-answers.md). Do not send an answer for an invented or ambiguous topic.

# Hybrid content verification

## Automated checks (current)

- Full server suite (`npm --prefix server test`, 2026-12-26): **255 tests, 255 passed, 0 failed, 54 suites** against `lms_test`. Includes `content.phase16.test.js` (9), `javaSkeleton.test.js` (6), `javaMaterialImport.test.js` (4), `javaAuthoredCompletion.test.js` (2), `contentStudy.phase17.test.js` (6), `contentMetadata.test.js` (3), `moduleColors.test.js` (3), `trackerTopics.test.js` (2), `adminSystem.test.js` (2), `unifiedContentRead.test.js` (2), plus `userAccounts`, `userStudy`, `noteBoards`, `adminUsers`, preferences/avatar/profile/account-security suites.
- Client suite (`npm --prefix client test`, 2026-12-26): **56 tests, 56 passed, 0 failed** across 12 files, including `apiBase`, `backgroundPalette`, `highlightCode`, `lightThemeFreeze`, `pages`, `pageThemes`, `themeStorage`, `preferences`, `contentTree`, `requestPool`, `sidebarStorage` and `topicNotes`. Playwright + axe cover Chromium rendering (see below); Firefox/WebKit, physical devices and screen readers remain unverified.
- `contentStudy.phase17.test.js` uses a temporary file fixture plus `lms_test` and covers: content study defaults/field isolation/owner auth/400-404 validation; merged progress excluding references and pending/draft; merged favorites/revision/search with `source`/`href` and no answer HTML leak; backup export/validate/restore of optional `contentStudyStates`.
- `npm.cmd run content:validate`: **1384 entities, 0 errors** (68 containers + 1316 articles/references; Java Fundamentals has 11 published topics: the 10-topic roadmap plus a module-wide practice article; Control Flow and Basic Java Programming Questions each have 27 published lessons; Pattern Programming has 22 published lessons; Methods has 14 published lessons; Object-Oriented Programming has 26 published lessons; Strings has 11 published lessons; Modules 8–12 retain their bulk-import files and add 14, 27, 15, 17 and 21 published supplement lessons respectively; DSA Part 2 Modules 1–7 retain their bulk-import files and add 9, 27, 18, 17, 17, 13 and 13 published supplement lessons respectively; DSA Part 2 Modules 8–23 retain their bulk-import files and add 126 published supplement lessons, with 7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6, 6, 5, 3 and 13 in Sliding Window through Advanced Data Structures).
- `npm --prefix client run build` (or `npm run build:client`, 2026-12-26): production build passed on the current tree: **1862 modules**, CSS 123.38 kB / gzip 22.58 kB.
- Browser suite (`npm --prefix client run test:browser`, Chromium via local Chrome, isolated `lms_browser_test` fixtures on port 4175): **83/83 passed** in one clean run (22.0 min), adding `account-settings.spec.js` (9) and `background-contrast.spec.js` (1) to the prior 73-test baseline (responsive 320–3840 px both themes, workflow, layout-overlap, resizable syllabus, sidebar, study checkbox and topic-note coverage). A pre-fix run passed 77/83 and caught the closed desktop account-menu layout regression, fixed in `components/settings.css`; recorded in [`PROGRESS.md`](../PROGRESS.md).
- Earlier export smoke on an imported article: DOCX/PPTX/PDF file signatures passed (not a desktop-viewer check).

## Manual browser checklist (pending)

1. Create a disposable course, module and article with generators; publish all three.
2. Browse `/courses`, select the course and open its article; check syllabus collapse, TOC anchors, reader progress bar and prev/next.
3. Check syntax highlighting, code copying, tables, mobile layout (390/768/1024/1440 px), keyboard navigation and both themes (frozen light mode vs charcoal dark palettes, teal accent, contrast).
4. Change the article filename while retaining its ID; refresh and verify the link still opens.
5. Signed out: mark a published article Done and verify the checkbox survives reload in the same browser and appears on `/admin/learners` when signed in as owner; verify a different browser starts empty and reset works. Signed in: also Favorite, add a private note, mark it Review again; verify Home/Sidebar progress, `/favorites`, `/revision` and `/search` reflect the file article alongside database content, then verify signed-out access to notes/favourites/revision/admin stays blocked.
6. Make metadata invalid; reload `/admin/content`, inspect errors and verify the prior valid content remains readable; test copy buttons and authoring command snippets.
7. Check anonymous access to `/api/content/report` returns 401.
8. Export published file question/module/skill in PDF, DOCX and PPTX and open the resulting files.
9. Backup/restore round trip with file study state included; confirm legacy backups without `contentStudyStates` still validate.
10. Confirm original database content, admin CRUD and study flows still work.
11. Register two learner accounts and the owner in separate browsers/tabs; check `/profile`, private avatar upload/remove, field validation, `/settings` sections, unsaved-change guards, account switching and `X-LWS-Account` isolation (no cached/draft preference bleed, no admin access, 409 conflict resolution).
12. Check System/Light/Dark mode, OS theme change while System is active, reading/density/motion settings, personal background preview vs Apply, per-theme/per-workspace isolation, contrast on real displays, keyboard/focus order and screen-reader announcements on `/profile`, `/settings`, compact mobile account menu and `/admin/profile` + `/admin/settings`.

The older B19–B49 manual walkthroughs and real-device checks remain unverified; Playwright + axe cover the Chromium responsive matrix automatically. Full requested TC01–TC30 acceptance is not yet achieved.

## Performance report

Command: `node server/scripts/benchmark-content.js` (or `npm.cmd run content:benchmark`). Generated fixtures live in a temporary directory and are removed afterwards. Node v24.18.0, current Windows workstation, tiny generated articles; no HTTP transport or database queries included. RSS is whole-process memory after each run and can include earlier allocations. Values are a single measured run, not averages or capacity targets.

| Articles | Initial scan ms | Metadata list ms | Cached rescan ms | Process RSS MB | Validation errors |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 228 | 0.52 | 14 | 67 | 0 |
| 1,000 | 2,191 | 1.63 | 144 | 90 | 0 |
| 10,000 | 18,548 | 12.81 | 1,055 | 218 | 0 |

The synchronous request-triggered full directory walk and retained article bodies need replacement with an incremental watcher and bounded lazy article cache before claiming efficient large-library operation. Startup and memory will increase with realistic article lengths.

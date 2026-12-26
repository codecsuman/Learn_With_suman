# Hybrid content verification

## Automated checks (current)

- Full server suite (`npm --prefix server test`, 2026-12-26): **242 tests, 242 passed, 0 failed, 54 suites**, ~250 s against `lms_test`. Includes `content.phase16.test.js` (9), `javaSkeleton.test.js` (6), `javaMaterialImport.test.js` (4), `javaAuthoredCompletion.test.js` (2), `contentStudy.phase17.test.js` (6), `contentMetadata.test.js` (3), `moduleColors.test.js` (3), `trackerTopics.test.js` (2), `adminSystem.test.js` (2), `unifiedContentRead.test.js` (2) plus `userAccounts`, `userStudy`, `noteBoards` and `adminUsers` (43).
- Client suite (`npm --prefix client test`, 2026-12-19): **38 tests, 34 passed, 0 failed** across 8 files (`apiBase`, `highlightCode`, `lightThemeFreeze`, `pages`, `pageThemes`, `themeStorage`, `contentTree`, `requestPool`). Playwright + axe now cover Chromium rendering (see below); Firefox/WebKit, physical devices and screen readers remain unverified.
- `contentStudy.phase17.test.js` uses a temporary file fixture plus `lms_test` and covers: content study defaults/field isolation/owner auth/400-404 validation; merged progress excluding references and pending/draft; merged favorites/revision/search with `source`/`href` and no answer HTML leak; backup export/validate/restore of optional `contentStudyStates`.
- `npm.cmd run content:validate`: **1384 entities, 0 errors** (68 containers + 1316 articles/references; Java Fundamentals has 11 published topics: the 10-topic roadmap plus a module-wide practice article; Control Flow and Basic Java Programming Questions each have 27 published lessons; Pattern Programming has 22 published lessons; Methods has 14 published lessons; Object-Oriented Programming has 26 published lessons; Strings has 11 published lessons; Modules 8–12 retain their bulk-import files and add 14, 27, 15, 17 and 21 published supplement lessons respectively; DSA Part 2 Modules 1–7 retain their bulk-import files and add 9, 27, 18, 17, 17, 13 and 13 published supplement lessons respectively; DSA Part 2 Modules 8–23 retain their bulk-import files and add 126 published supplement lessons, with 7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6, 6, 5, 3 and 13 in Sliding Window through Advanced Data Structures).
- `npm --prefix client run build` (or `npm run build:client`): production build passed after the responsive/performance extension: **1837 modules**, main JS 294.36 kB / gzip 93.88 kB, lazy editor chunk 437.14 kB / gzip 138.31 kB, CSS 84.85 kB / gzip 16.75 kB (no chunk-size warning).
- Browser suite (`npm --prefix client run test:browser`, Chromium via local Chrome, isolated `lms_browser_test` fixtures): **38 responsive tests passed** (24 route examples × 17 widths 320–3840 px × both themes, no document overflow, no unexpected console errors, axe scans) and **4 workflow tests passed** (owner create/edit/delete, learner study persistence, all module types, theme persistence, search navigation, prompts, exports, import, backup/restore round trip, slow/failed API retry, empty results, study-read dedupe).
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

The older B19–B49 manual walkthroughs and real-device checks remain unverified; Playwright + axe cover the Chromium responsive matrix automatically. Full requested TC01–TC30 acceptance is not yet achieved.

## Performance report

Command: `node server/scripts/benchmark-content.js` (or `npm.cmd run content:benchmark`). Generated fixtures live in a temporary directory and are removed afterwards. Node v24.18.0, current Windows workstation, tiny generated articles; no HTTP transport or database queries included. RSS is whole-process memory after each run and can include earlier allocations. Values are a single measured run, not averages or capacity targets.

| Articles | Initial scan ms | Metadata list ms | Cached rescan ms | Process RSS MB | Validation errors |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 228 | 0.52 | 14 | 67 | 0 |
| 1,000 | 2,191 | 1.63 | 144 | 90 | 0 |
| 10,000 | 18,548 | 12.81 | 1,055 | 218 | 0 |

The synchronous request-triggered full directory walk and retained article bodies need replacement with an incremental watcher and bounded lazy article cache before claiming efficient large-library operation. Startup and memory will increase with realistic article lengths.

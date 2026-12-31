# Hybrid content architecture

**Learning import update:** supplied material now exists under the Java module folders. The original byte-preserved text and line/ID/hash manifest live in `docs/sources/`. References (`role: reference`) are excluded from preparation counts and use separate reader navigation. Java Fundamentals also received the separately supplied 10-topic roadmap and a module-wide practice article; all 11 topics are now published and **0 topics remain pending**. Earlier empty-syllabus statements below are historical. See [import audit](java-material-import.md).

**HTML and CSS course additions (2027-01-01):** `server/content/courses/html/` is a standalone file-backed course with skill id `html`, topic family `html` and 5 phase parts containing 20 modules and 26 published lessons (3 Start Here lessons, 18 chapter notes, 5 practical project guides). `server/content/courses/css/` is a third standalone course with skill id `css`, topic family `css`, 8 phase parts, 34 modules and 40 published lessons: 3 Start Here lessons, Chapters 1–29, the Phase 1 mini project/practice wrap-up, the Phase 2–4 responsive dashboard/practice wrap-up, five practical project guides and the final Phase 5–8 interview/exercise/course wrap-up. All CSS phases are published and public, with 0 pending CSS lessons. Both use the same registry loader; schema changes add `html` and `css` to `TOPIC_VALUES`, and the client adds topic configs with sky-family HTML tokens and indigo-family CSS tokens. See [HTML course structure](html-course-structure.md) and [CSS course structure](css-course-structure.md). Current registry validation is **1519 entities / 0 errors** (137 JSON containers + 1382 Markdown files: 1270 published learning articles, 112 Java references, 0 pending CSS lessons, 0 draft learning articles). The Java inventory details below remain Java-specific and unchanged.

## Java skeleton update

`server/content/courses/java/` now contains one course, six parts and 61 modules in the exact order supplied by the later master prompt. The bulk import and the separately supplied Module 1–12 and DSA Part 2 Modules 1–23 material populate 1316 Markdown files (1204 published learning articles, 0 pending topics, 112 source references). Java Fundamentals has 11 published topics (the 10-topic roadmap plus a module-wide practice article); Control Flow and Basic Java Programming Questions each have 27 published lessons; Pattern Programming has 22 published lessons; Methods has 14 published lessons; Object-Oriented Programming has 26 published lessons; Strings has 11 published lessons. Modules 8–12 retain their preserved bulk-import files and add 14, 27, 15, 17 and 21 published supplement lessons respectively. DSA Part 2 Modules 1–4 retain their preserved bulk-import files and add 9, 27, 18 and 17 published supplement lessons respectively; DSA Part 2 Modules 5–7 retain their preserved bulk-import files and add 17, 13 and 13 published supplement lessons respectively. DSA Part 2 Modules 8–23 retain their preserved bulk-import files and add 7, 10, 10, 10, 9, 6, 6, 5, 6, 12, 12, 6, 6, 5, 3 and 13 published supplement lessons respectively (the final batch includes the shared placement priority order, pattern-recognition cheat sheet and standard coding-lesson format). The source request and ordered module manifest are retained under `docs/sources/`; see `docs/java-course-structure.md` for IDs and paths generated from the registry.

File articles have pending/draft/published status validation. Private owner syllabus/detail routes support pending outlines and draft preview; public APIs and exports retain published-only access. The owner preparation tracker derives scope counts from the registry and never writes personal completion. Personal file-article study state is stored in the parallel `ContentStudyState` collection keyed by `(ownerId, contentId)` and exposed through `/api/study/content/:contentId` and the merged study/search endpoints; legacy `StudyState` remains untouched. The course reader exposes Done/Favorite/notes/revision controls, a client-built table of contents, reading progress and lazy `highlight.js` syntax highlighting with a dark code palette. Mixed-source CRUD, local assets, mathematics/diagrams and push refresh remain incomplete.

## Implemented structure

```
server/content/
  categories.json
  courses/                    # Java, HTML and CSS courses + any code-authored courses
  shared-assets/
  templates/
    skill.template.json
    part.template.json
    module.template.json
    article.template.md
server/src/content/contentRegistry.js
server/src/services/unifiedContentService.js
server/src/routes/content.js
server/scripts/content.js
server/scripts/benchmark-content.js
server/tests/content.phase16.test.js
client/src/api/content.js
client/src/pages/CoursesPage.jsx
client/src/pages/admin/ContentManagerPage.jsx
```

Existing MongoDB models, old APIs and study records are preserved. There is no migration and no production database write in this implementation. The additive `/api/content` API normalizes skills, modules and articles from MongoDB and files. Categories are reserved configuration, not yet a rendered grouping.

A file course contains `skill.json`; optional nested parts contain `part.json`; modules contain `module.json`; optional group containers inside modules use `group.json`; articles are Markdown in a module (or group) directory. Course overview and syllabus helpers count/filter topics through supported group nesting. IDs are explicit metadata IDs prefixed with `file:`. Never change an ID after publishing: titles, filenames, paths and order can change independently. Duplicate IDs across all entity kinds are reported as errors.

The registry scans at most once per two seconds on demand. A per-file modification-time/size cache avoids re-reading and rendering unchanged files. Public API responses omit source paths, drafts, descendants of draft ancestors and article bodies in the syllabus. The owner report includes drafts and relative source paths. Invalid edits retain the previous valid entity when available; invalid new files do not interrupt other courses. Renaming uses the same ID. Removed files are removed from the registry. Symlinks are excluded.

Markdown uses existing marked and sanitize-html; the reader applies DOMPurify again and reuses exact code-copy controls from AnswerRenderer. The provider never inserts file bodies into MongoDB. Website-created content remains editable through existing administration pages. File entities advertise read-only capabilities. No generic file-write API exists.

## Extension contracts and unfinished integration

This is an architecture foundation with incremental extensions implemented, not completion of every broader
Phase 15–25 acceptance criterion. Current state:

- File `parentRef` overrides the folder parent. File parent kind checks are enforced. MongoDB parent reference existence checks, mixed-source creation/reassignment and the missing-parent recovery workflow remain to implement.
- Existing `StudyState` retains ObjectId question references and its existing unique index. File study state lives in `ContentStudyState` keyed by `(ownerId, contentId)` and is exposed through owner-only `/api/study/content/:contentId` plus the merged progress/favorites/revision/search endpoints; legacy `StudyState` records are untouched. Backup export/validate/restore accepts optional `contentStudyStates` so older backups remain valid. Manual browser verification of these flows is still pending.
- Database export paths remain intact. Published file articles feed the existing PDF/DOCX/PPTX renderers. Complete-part and mixed-source exports, backup reference recovery and desktop viewer verification remain pending.
- Global `/api/search` and favorites/revision merge published file articles with database content using `source` and `href`; `/api/content?q=` still matches metadata only. Pagination and safe highlight snippets beyond the current caps remain pending.
- The reader provides a table of contents, reading progress and lazy `highlight.js` syntax highlighting (Java/Spring/JavaScript/Python/SQL etc.) with sanitised span output and the dark code palette. Local assets, aliases/friendly slugs, mathematics, diagrams, reading settings and focus mode remain pending.
- Automatic scanning occurs when data is requested; no filesystem watcher, push notification or automatic browser refresh is installed. Refresh the page or use the owner reload control.
- Article HTML is held in the registry, not a bounded lazy-body cache. Benchmark results describe current limitations, not a scalability guarantee.

No paid services or AI provider were introduced; highlighting uses the local client-side `highlight.js`
dependency and course content remains free/local.

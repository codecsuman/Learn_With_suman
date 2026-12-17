# Java content tracker

**Current content totals:** preparation excludes articles with `role: reference`; source references have a separate count and remain available in the course sidebar. Current learning totals are **796 planned, 625 published and 171 pending**; **112 reference excerpts** are counted separately. Java Fundamentals has 10 topics (1 published Introduction to Java lesson, 9 pending); Control Flow has 27 published lessons; Basic Java Programming Questions has 27 published lessons; Core Java modules 4–7 remain empty. These are source-derived content counts, not completed-study counts. See [import audit](java-material-import.md).

Open `/admin/content` after owner sign-in. The tracker reads `/api/content/report` and calculates counts from the current file registry. It does not use hardcoded topic totals or practice targets. Use **Reload and validate** after saving source files.

The summary shows parts, modules, planned topics, published/pending/draft topics and preparation percentage. Part and module rows use their actual descendant articles. Preparation is published topics divided by planned topics, or zero when none are planned. Empty modules remain visible with zero topics when their source material has not arrived. Reference excerpts do not count as learning topics.

Filter topics by status, part, module, difficulty or title/ID/path search. Each topic row includes its permanent ID, relative source path, Copy File Path action and a view/preview/read link. The page also includes copyable authoring commands (`content:create-skill`, `content:create-part`, `content:create-module`, `content:create-article`) and publishing rules. Clipboard failure is reported with a manual-copy alternative. File content is edited in VS Code; existing website-created content remains in the existing admin pages.

`npm.cmd run content:java-report` generates a fresh JSON report from the registry, including paths, IDs, counts and scope summaries. `npm.cmd run content:java-report -- --write-doc` regenerates `docs/java-course-structure.md` from the same source. The JSON report is the live CLI tracker; a generated Markdown snapshot must be refreshed after outline changes.

Content availability and personal learning completion are separate. The Content Manager never writes `ContentStudyState`; it shows preparation only. Personal file-article completion, favorites, notes and revision are shown in the course reader, Home/Sidebar progress and the study pages after owner sign-in. Existing database study controls remain available for database articles, and the merged study endpoints include both sources with separate totals.

Draft and pending topic bodies are not returned by public content routes or exports. The complete unpublished outline and draft preview require the owner session. Previous/Next links skip pending and draft articles. Owner-only endpoints must remain protected even if a caller sets arbitrary query parameters.

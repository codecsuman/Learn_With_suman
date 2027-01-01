# Adding learning answers

**Start Here completed:** all four guide lessons now contain published content. JavaScript has 67/67 published lessons, zero pending, and 100% content preparation. This measures available material, not learner mastery. Earlier snapshots below are historical.

**Current JavaScript publication:** all supplied Parts 1-8 and Chapters 1-35 are now populated, including 24 project outlines. Inventory: 8 parts, 43 modules, 67 lessons; 64 published and 3 pending Start Here guides. Preparation: 95.52%; syllabus coverage: 35/35. Registry validation: 1638 entities, zero errors. Project outlines describe work to practice; they do not indicate completed applications. Earlier publication snapshots below are historical.

**Current state:** Java, HTML and all CSS lessons are published. **JavaScript Parts 1-3 published (2027-01-01):** `file:javascript` has **8 parts, 40 modules and 64 planned lessons: 17 published / 47 pending**. Published content is the supplied roadmap, Chapters 1-13 and three part-level project/practice lessons. Parts 2 and 3 add the Product Management and Shopping Cart System (57 exercises) and Modern JavaScript Course Management System (37 exercises). The course and Parts 1-3 are public; Parts 4-8 and the other three Start Here guides remain pending/unpublished. Public JavaScript reads expose **38 entities**. Preparation is **17/64 = 26.56%**; Part 1 is **7/10 = 70%** (three guides pending), Parts 2 and 3 are **100%**, and chapter coverage is **13/35 = 37.1%**. Registry totals are **1632 entities** (186 JSON containers + 1446 Markdown files: **1287 published learning articles**, 112 Java references, **47 pending JavaScript lessons**, 0 pending CSS lessons). Java, HTML, CSS and existing lesson IDs are unchanged. See [JavaScript course structure](javascript-course-structure.md) for IDs and the incremental answer workflow.

The Java course's six parts and 61 modules contain the source-backed imported material. If a new source-backed correction or replacement is provided, find the existing article in the tracker and keep its permanent ID, parent relationship, slug and order; ask for clarification rather than guessing when a title appears in several modules.

For a correction or new answer to an existing article, send:

```text
Course: Java + DSA + Placement Preparation
Part: [exact existing part title]
Module: [exact existing module title]
Topic: [exact existing topic title]
Permanent ID or relative Markdown path: [from the content tracker]

Learning material:
[paste your complete answer]
```

Find the existing Markdown file using the tracker. If the title occurs in several modules, use its permanent ID or full hierarchy; ask for clarification rather than guessing. Never create a duplicate topic to insert an answer.

Preserve `schemaVersion`, permanent `id`, parent relationship, title, slug and order. Add the supplied material below the closing front-matter delimiter. Preserve explanations, tables, examples, practice problems and fenced code exactly where intended; code fences should identify the language. Do not insert invented learning material. Set `contentStatus: draft` with `published: false` while preparing the answer. The owner can preview it; public readers cannot.

When ready, set both `contentStatus: published` and `published: true`. Published articles require nonempty sanitized learning content. Run `npm.cmd run content:validate`, reload the owner tracker, and open the article from the syllabus. Check rendering, code copy, links, preparation counts, published-only Previous/Next navigation and exports. Verify browser behavior before recording it as verified. Source file bodies stay on disk, not in MongoDB.

The filesystem watcher refreshes changed course files; a 30-second lazy refresh is the fallback. The existing SSE/shared-content refresh path and the owner Reload and validate action expose saved changes.

Adding or correcting an answer must not change personal study progress, unrelated topics or permanent IDs.
Java, HTML and CSS planned topics are published; JavaScript has 17 published lessons and 47
pending lessons ready for supplied answers (see [JavaScript course structure](javascript-course-structure.md)).
For JavaScript answers, keep each permanent ID/slug/order, fill only the supplied chapter or project lesson,
publish the article and its ancestor containers incrementally, and update `server/tests/javascriptCourse.test.js`
before running validation/tests/build. If a genuinely new topic is requested later, obtain and validate its
source-backed topic metadata first rather than inventing it or manufacturing additional pending placeholders.

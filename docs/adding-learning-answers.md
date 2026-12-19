# Adding learning answers

**Current state:** all supplied learning text has been imported and the registry validates at **1384 entities / 0 errors** (6 parts, 61 modules, 1316 Markdown files: 1204 published learning articles and 112 source references; **0 pending topics**). This includes all 11 Java Fundamentals topics (10-topic roadmap + practice article) plus the Core Java and DSA supplements. Use `/admin/content` to locate an existing article by permanent ID/path when correcting or extending an answer; do not regenerate imported files or duplicate an existing topic. See [import audit](java-material-import.md).

The six parts and 61 modules contain the source-backed imported material. If a new source-backed correction or replacement is provided, find the existing article in the tracker and keep its permanent ID, parent relationship, slug and order; ask for clarification rather than guessing when a title appears in several modules.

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

The registry discovers saved changes on the next content request after its two-second refresh window. The frontend currently requires a page refresh or the owner's Reload and validate action; there is no push-based refresh.

Adding or correcting an answer must not change personal study progress, unrelated topics or permanent IDs.
All planned learning topics are currently published; if a genuinely new topic is requested later, obtain
and validate its source-backed topic metadata first rather than inventing it or manufacturing pending
placeholders.

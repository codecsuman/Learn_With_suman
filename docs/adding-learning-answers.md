# Adding learning answers

**Current state:** the supplied learning text has now been imported. Select an existing pending topic from `/admin/content` and supply its exact permanent ID/path with your answer. Core Java Modules 1–12 have supplied material; the nine remaining Java Fundamentals topics are pending and empty. Do not regenerate imported files or duplicate an existing topic. See [import audit](java-material-import.md).

The six parts and 61 modules now contain the source-backed imported material. Locate an existing pending topic using the tracker and provide its permanent ID/path. Only the nine Java Fundamentals topics still lack supplied source material; provide those chapters or their explicit topic list before filling them. Earlier requests to wait for the topic roadmap have been superseded by the supplied learning-text import.

For your next existing pending topic, send:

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

Adding an answer must not change personal study progress, unrelated topics or permanent IDs. If the topic file does not exist yet, finish the source-backed topic import first.

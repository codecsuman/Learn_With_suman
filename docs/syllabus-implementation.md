# Syllabus implementation: Step 1

**Java content update (2026-12-19 snapshot):** the supplied Java learning-text attachments and supplementary modules have all been imported into the six-part, 61-module Java course. The Java portion contributes 68 containers + 1316 Markdown files — **1204 published learning articles, 112 source references, 0 pending Java topics**; Java Fundamentals has 11 published topics (10-topic roadmap + practice article). The standalone HTML course and complete CSS course were added afterwards; the full Java+HTML+CSS registry now validates at **1519 entities, 0 errors** (1270 published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons). Syntax highlighting, table of contents, reading progress and hybrid content study state are implemented as well; see [content architecture](content-architecture.md), [source coverage and limitations](java-material-import.md) and [content testing](content-testing.md). The earlier review below is retained as historical context; pending items such as "nine Java Fundamentals topics" and unimplemented study/highlighting are superseded.

Status update: the later skeleton request now supplies all six part names and 61 module names. These containers have been implemented. The user explicitly chose to wait for the full roadmap before any topics are created. See [Java course structure](java-course-structure.md) for the registry-generated mapping. The earlier review below is retained as historical context; the real course directory is no longer empty.

The latest user instructions supersede the earlier request to implement all hybrid phases together. Work in small steps, verify the current step, report results, and wait for explicit approval before starting the next step. Existing single-owner authentication and working features must be reused.

## Source of truth

The user references `Pasted text(1).txt`, describing a six-part Java + DSA + Placement Preparation syllabus. That document's contents are not present in the current message, repository, or available text attachments inspected during this step. The earlier hybrid architecture attachment includes examples, not the authoritative six-part syllabus.

No part names, module names, topic names, subtopics, counts, lessons, or practice questions have been inferred from those examples. The real course directory remains empty. Exact syllabus import cannot be marked complete until the source is available and compared with the imported outline.

## Existing architecture, verified against source

| Area | Present implementation | Gap for the requested syllabus |
| --- | --- | --- |
| Runtime | React 18/Vite client, Express API, Mongoose/MongoDB | Reuse these components; no replacement stack needed |
| Database hierarchy | Skill -> Module -> Question | Parts, explicit topics/subtopics and separate practice records are absent |
| File hierarchy | Skill -> optional Part -> Module -> Markdown Article | Topic/article mapping exists only conceptually; no separate topic/subtopic entities |
| Identity | MongoDB ObjectIds; explicit `file:` permanent IDs | Preserve IDs when importing, renaming, moving or revising content |
| Ordering | Numeric order, stable ID as tie-breaker | Import unique sibling positions from the syllabus; tie-breakers must not substitute for source order |
| Unified content | `/api/content` metadata and detail reads from both sources | Mixed-source CRUD and external parent validation remain incomplete |
| Navigation | `/courses` and syllabus/article pages | Deeper topic/subtopic navigation needs expansion; current renderer stops recursion after a fixed depth |
| Lesson reader | Sanitized HTML, Markdown conversion, existing code-copy enhancement | Explicit lesson structure, examples and practice relationships are not yet implemented |
| Study state | Private owner + MongoDB question ID; done/favourite/note/revision | File IDs, topic progress, part progress, practice attempts and reading history are not connected |
| Backup | Existing database content and private study state | New entity/reference types require backward-compatible backup validation and restore tests |
| Authentication | Existing single-owner session and protected write routes | Reuse it; multi-user registration is not authorized by this step |
| Verification | Existing server tests plus isolated hybrid fixtures | Legacy test failures from the previous run remain unresolved; browser checks are pending |

Relevant implementation: `server/src/content/contentRegistry.js`, `server/src/services/unifiedContentService.js`, `server/src/models/{Module,Question,StudyState}.js`, `server/src/controllers/studyController.js`, `server/src/services/backupService.js`, and `client/src/pages/CoursesPage.jsx`.

## Target hierarchy and compatibility decisions

The course remains the enclosing container. Inside it preserve the syllabus as:

```text
Course
  Part (source heading and original position)
    Module (source heading and original position)
      Topic (source heading and original position)
        Subtopic (when the source contains one)
          Lesson / learning content
          Examples
          Practice questions
```

Lessons, examples and practice may attach directly to a topic when it has no subtopics. Do not invent intermediate headings to force uniform depth. A legacy Question continues to serve its existing article role; future practice questions must have a distinct role so a lesson is never silently converted into an exercise. A future mapping layer should keep old question URLs and study records valid.

For each source heading retain its exact display text, its occurrence in the source, its parent, and its sibling position. Technical IDs and slugs are separate fields and must not alter display headings. Repeated headings under different parents must remain separate occurrences with separate stable IDs. Do not merge or deduplicate by title. Later edits must preserve IDs rather than derive them from changing paths or titles.

The future import should retain the supplied source with a checksum and map every heading to an outline entry. Checksum equality verifies the saved source; an ordered heading-by-heading comparison verifies coverage. Any ambiguous nesting must be resolved with the user, not guessed.

Topic content must eventually support explanations, Java examples, practical examples, complexity where applicable, interview questions and exercises. These are content requirements, not permission to generate lessons now. Track whether material is authored separately from whether a learner has completed it.

## Proposed progress semantics for review

Implement progress in the later progress step, after schema approval. Proposed behavior:

- Store private completion against permanent topic/content IDs, preserving existing question study records.
- Aggregate module and part progress from descendant topics, counting each topic once. Do not average module percentages because modules can contain different numbers of topics.
- Use the published learning outline for learner totals; report authored/published syllabus coverage separately so an empty outline cannot appear complete.
- Keep practice outcomes, reading position and completion independent. Scrolling or opening a lesson must not mark it complete.
- Present empty scopes as having no available topics rather than 100% complete.
- Define lesson/subtopic completion rules and any practice prerequisites with the user before implementing automatic rollups.

These are proposed rules, not implemented database or API behavior.

## Step 1 acceptance gate

1. Read the actual supplied six-part syllabus.
2. Preserve its original source and build its exact ordered outline without lesson bodies.
3. Compare every heading and its nesting/order against the source; verify six parts only after reading them.
4. Review this architecture mapping and resolve source ambiguities.
5. Run isolated structure validation and report actual results.
6. Stop and wait for the user's additional requirements and explicit Step 2 approval.

Items 1-3 and exact-source structure validation remain blocked. This step changes documentation only; no new runtime features, schemas, migrations or course records have been introduced.

## Proposed Step 2, not started

Design and implement the approved syllabus schema and owner-only management after the exact outline is reviewed. Use explicit parent references and ordered child queries, preserve both content sources, validate parent types and uniqueness, and separate topics/lessons from practice questions. Extend backup compatibility and test against `lms_test` with an explicit database safety guard. Prove existing IDs, routes and records remain readable before running any optional migration. No destructive migration or production data import is authorized by this document.

The later authentication step should verify and reuse the existing owner session, not rebuild authentication or assume a multi-user requirement.

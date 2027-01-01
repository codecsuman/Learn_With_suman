# Content schema v1

**Start Here completed:** all four guide lessons now contain published content. JavaScript has 67/67 published lessons, zero pending, and 100% content preparation. This measures available material, not learner mastery. Earlier snapshots below are historical.

**Current JavaScript publication:** all supplied Parts 1-8 and Chapters 1-35 are now populated, including 24 project outlines. Inventory: 8 parts, 43 modules, 67 lessons; 64 published and 3 pending Start Here guides. Preparation: 95.52%; syllabus coverage: 35/35. Registry validation: 1638 entities, zero errors. Project outlines describe work to practice; they do not indicate completed applications. Earlier publication snapshots below are historical.

**JavaScript Parts 1-3 published (2027-01-01):** `file:javascript` has **8 parts, 40 modules and 64 planned lessons: 17 published / 47 pending**. Published content is the supplied roadmap, Chapters 1-13 and three part-level project/practice lessons. Parts 2 and 3 add the Product Management and Shopping Cart System (57 exercises) and Modern JavaScript Course Management System (37 exercises). The course and Parts 1-3 are public; Parts 4-8 and the other three Start Here guides remain pending/unpublished. Public JavaScript reads expose **38 entities**. Preparation is **17/64 = 26.56%**; Part 1 is **7/10 = 70%** (three guides pending), Parts 2 and 3 are **100%**, and chapter coverage is **13/35 = 37.1%**. Registry totals are **1632 entities** (186 JSON containers + 1446 Markdown files: **1287 published learning articles**, 112 Java references, **47 pending JavaScript lessons**, 0 pending CSS lessons). Java, HTML, CSS and existing lesson IDs are unchanged. See [JavaScript course structure](javascript-course-structure.md) for IDs and the incremental answer workflow.

Articles now support authoritative `contentStatus`: `pending`, `draft`, `published`. If present it must agree with `published`; pending/draft mean false and published means true. Pending bodies must be empty; published bodies must contain meaningful sanitized content. Legacy metadata without contentStatus infers published or draft from its existing boolean.

New owner-only reads: `/api/content/owner` (unpublished unified metadata), `/api/content/owner/:id` (private draft detail), and `/api/content/report` now includes registry-derived preparation counts and per-scope summaries. Public endpoints retain published-only behavior; owner preview navigation skips pending/draft siblings.

All entities require `schemaVersion: 1`, explicit permanent `id`, `slug`, nonblank `title` (up to 200 characters), finite numeric `order` and boolean `published`. IDs and slugs use lowercase letters, digits and hyphens, start with a letter/digit, and have at most 120 characters. IDs are globally unique across file entity kinds. Public IDs are `file:<id>`; existing MongoDB IDs remain unchanged.

Optional metadata: `description`, `tags` (string array), `updatedAt`, `aliases` (reserved), and `parentRef`. Skill-only presentation fields can include `category` and `icon`. Optional organization metadata remains available in normalized responses. Module `type` must be qa, notes, cheatsheet, roadmap or prompt.

Optional learning metadata (all validated, all optional so older files stay valid):

| Field | Allowed on | Rules |
| --- | --- | --- |
| `topic` | part, module (inherited by descendants) | `java`, `dsa`, `sql`, `backend`, `cs`, `placement`, `aptitude`, `html`, `css` or `javascript`. Unknown values fail with a clear error. |
| `color` | module only | One of the 12 palette names: `orange`, `violet`, `blue`, `fuchsia`, `cyan`, `rose`, `gold`, `emerald`, `indigo`, `lime`, `sky`, `stone`. Saved once and never changed by reordering. |
| `difficulty` | article | `easy`, `medium` or `hard` for problem difficulty. Legacy level values (`beginner`, `intermediate`, `advanced`, `beginner-to-advanced`) remain accepted. |
| `leetcodeNumber` | article | Positive integer. |
| `estimatedMinutes` | article | Positive integer reading estimate. |

`topic` resolves article → module → part, with the teal UI default when nothing is set. `server/scripts/assign-module-colors.js` assigns and prints module colours (dry run by default, `--apply` to save). The tracker (`buildContentTracker`) also reports per-topic totals.

`parentRef` is a permanent file ID or 24-character MongoDB ID. Otherwise the nearest containing configuration determines the parent. Allowed file edges: skill → part, skill → module, part → module, module → group, module → article and group → article. This typed graph cannot contain a cycle. External MongoDB references currently have syntax validation only; mixed-source existence and orphan recovery checks remain pending.

Normalized public entities include `id`, `kind` (skill/part/group/module/article), `source` (file/database), `title`, `topic` (resolved; null means the teal default), `parentRef`, `order`, `published`, `capabilities`. Optional `group.json` containers sit inside modules and hold articles; course/syllabus helpers count and filter those nested topics. File article detail adds `answerHtml`, `plainText`, `readingTimeMinutes`; learning-article navigation adds `previousId` and `nextId` in whole-course syllabus order (continuing across modules and parts), skipping unpublished file topics and source references. Containers and source references keep same-parent sibling navigation. File `sourcePath` is owner-only. Syllabus responses omit article bodies. File input is capped at 500 KB per file; unknown YAML constructs fail validation.

See `server/content/templates/` for reusable examples.

## Additive API

| Method | Path | Result |
| --- | --- | --- |
| GET | `/api/content` | Published unified metadata array in `{ data }` |
| GET | `/api/content?q=text` | Metadata title/description/tag filter |
| GET | `/api/content/:id` | Published entity detail and course reading navigation |
| GET | `/api/content/report` | Owner-only file entities and validation errors; forces reload |

Existing `/api/skills`, `/api/modules` and `/api/questions` retain their database-only contracts. The additive hybrid behavior is documented in [API](api.md) and the root README:

- `/api/search` merges published file articles (and reference extracts) into its results with `source: "file"` and a course-reader `href`; database results keep `source: "database"`. Answer HTML is never returned.
- `/api/study/progress` adds `contentOverall`, `doneContentIds`, `favoriteContentIds`, `courses`, `parts` and `contentModules` while preserving the existing database `overall`/`skills`/`modules` fields. Only published learning articles count toward content totals; reference extracts are excluded.
- `/api/study/favorites` and `/api/study/revision` merge published file articles with database questions. Each item carries `source` and `href`; file cards use their sanitized article HTML as the revision answer. Reference extracts are excluded from revision/progress totals but can be favorited and searched.
- `/api/study/content/:contentId` and its `/progress`, `/favorite`, `/note` and `/revision` writes manage owner-private `ContentStudyState` rows for published `file:` articles only. They are field-scoped, owner-scoped and return an honest default when no row exists.
- Backup schema remains `schemaVersion: 1`; `data.contentStudyStates` / `counts.contentStudyStates` and `data.noteBoards` / `counts.noteBoards` are optional and appear only when owner file study state or note boards exist. Older backups without them still validate.
- `/api/exports/question|module|skill/:id?format=pdf|docx|pptx` additionally accepts published file IDs. Drafts and pending entries are excluded.

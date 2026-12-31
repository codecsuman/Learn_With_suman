# Database — Personal MERN LMS

Database: **MongoDB** (local service `mongodb://127.0.0.1:27017/lms`, or MongoDB Atlas in production).
Driver: Mongoose 8. Automated tests use a **separate** database `lms_test` (guard: name must end with
`_test`). Website-created content and private study state live in MongoDB; code-authored Java/DSA course
content and source references live as Markdown/JSON under `server/content/courses/` (see [content
architecture](content-architecture.md) and [content schema](content-schema.md)).

## 1. Rules that apply to every collection

- `timestamps: true` → `createdAt`, `updatedAt` (ISO 8601 in JSON).
- `_id` is a Mongo `ObjectId`, serialised as `id` (string) by `utils/serialize.js`.
- `__v` is hidden from API responses.
- Names/titles are trimmed and stored with a **normalised** duplicate key (`normalizedName`,
  `normalizedTitle`) that is lower-cased with collapsed whitespace. This catches `Java`, `java ` and
  ` JAVA`.
- Lists sort by `order` ascending, then `_id` ascending. `order` is a float so items can be inserted
  between neighbours later.
- Child lists always use an indexed parent reference. No unbounded arrays of children.

## 2. Collections

### 2.1 `skills`

| Field | Type | Rules |
| --- | --- | --- |
| `_id` | ObjectId | |
| `name` | String | required, trimmed, 1–120 chars |
| `normalizedName` | String | required, unique index, derived from `name` |
| `description` | String | trimmed, ≤ 2000 chars, default `""` |
| `order` | Number | default `0`, index |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: `{ normalizedName: 1 }` unique, `{ order: 1, _id: 1 }`.

### 2.2 `modules`

| Field | Type | Rules |
| --- | --- | --- |
| `skillId` | ObjectId → `skills` | required, indexed, must reference an existing skill |
| `title` | String | required, trimmed, 1–160 chars |
| `normalizedTitle` | String | required, derived from `title` |
| `order` | Number | default `0` |
| `type` | String enum | `qa` \| `notes` \| `cheatsheet` \| `roadmap` \| `prompt`; default `qa` |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: `{ skillId: 1, normalizedTitle: 1 }` unique (titles unique **within** a skill),
`{ skillId: 1, order: 1, _id: 1 }` for ordered child lists.

### 2.3 `questions`

| Field | Type | Rules |
| --- | --- | --- |
| `moduleId` | ObjectId → `modules` | required, indexed |
| `title` | String | required, trimmed, 1–200 chars |
| `normalizedTitle` | String | required, derived from `title` |
| `answer` | String | required on create; sanitised HTML (server allow-list); code whitespace preserved |
| `tags` | [String] | lower-cased, trimmed, deduplicated, ≤ 20 tags |
| `order` | Number | default `0` |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: `{ moduleId: 1, order: 1, _id: 1 }`, `{ tags: 1 }`, and the `question_search` text index on
`title`, `tags` and `answer`. The text index is kept for future ranked search; Phase 4 does not query it
directly (see §4b).

Notes:
- The same title **is allowed** in different modules, and even inside one module; it is not blocked and not
  flagged, because two different answers to the same question title can be legitimate.
- `answer` stores HTML produced by the editor and sanitised on the server. `<pre>` content keeps newlines
  and indentation exactly as pasted. Updating a title never rewrites the answer.
- Deleting a question also deletes its `studystates` and `gueststudystates` rows in the same request.
- There is no `answerText` field, and Phase 4 did **not** require a schema or index migration. Search
  strips HTML into a plain-text projection at query time (§4b).

### 2.4 `studystates` (private, per account)

| Field | Type | Rules |
| --- | --- | --- |
| `ownerId` | ObjectId → `owners` or `users` | required, indexed; stores the `_id` of whichever account wrote the row (no ref, ids never collide across the two collections) |
| `questionId` | ObjectId → `questions` | required, indexed |
| `done` | Boolean | default `false` |
| `favorite` | Boolean | default `false` |
| `note` | String | plain text, ≤ 20 000 chars, default `""` |
| `revisionResult` | String enum | `""` \| `got-it` \| `review` |
| `lastReviewedAt` | Date \| null | |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: `{ ownerId: 1, questionId: 1 }` **unique**. Updates are `upsert` operations that touch only the
field being changed (e.g. toggling `favorite` must not clear `note` or `done`).

Implemented in Phases 8–11 (`controllers/studyController.js`): every study write is
`findOneAndUpdate({ ownerId, questionId }, { $set: <own field(s)>, $setOnInsert: { ownerId, questionId } }, { upsert: true })`.
- progress → `$set: { done }`
- favorite → `$set: { favorite }`
- note → `$set: { note }` (≤ 20 000 characters)
- revision → `$set: { revisionResult, lastReviewedAt }`

The account is always taken from the session (`req.account.id`), never from the request body. No schema
migration was needed — existing owner rows keep working because the field only stores an ObjectId; the
owner document and registered-user documents simply both fit in it.

### 2.4b `contentstudystates` (private, per account)

Parallel collection for file-backed articles. Legacy `studystates` is untouched and keeps ObjectId
`questionId` references.

| Field | Type | Rules |
| --- | --- | --- |
| `ownerId` | ObjectId → `owners` or `users` | required, indexed; same account rule as `studystates` |
| `contentId` | String | required, permanent `file:<id>` (120-char key max) |
| `done` | Boolean | default `false` |
| `favorite` | Boolean | default `false` |
| `note` | String | plain text, ≤ 20 000 chars, default `""` |
| `revisionResult` | String enum | `""` \| `got-it` \| `review` |
| `lastReviewedAt` | Date \| null | |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: `{ ownerId: 1, contentId: 1 }` **unique**. Writes are field-scoped upserts over `/api/study/content/:contentId/*` for published `file:` articles only. Progress rollups exclude `role: reference` articles from totals; favorite/search/revision may include them. Backup schema stays `schemaVersion: 1`: `data.contentStudyStates` and `counts.contentStudyStates` are optional and omitted when there is no file study state.

### 2.4c `gueststudystates` and `guestcontentstudystates` (anonymous checkbox progress)

Separate collections keep signed-out browser progress isolated from owner-only study data.

| Collection | Fields | Rules |
| --- | --- | --- |
| `gueststudystates` | `guestId`, `questionId` (ObjectId), `done`, `createdAt`, `updatedAt` | `guestId` is a random `guest_<uuid>` from the signed `lms_guest` cookie; index `{ guestId: 1 }`, `{ questionId: 1 }` and unique `{ guestId: 1, questionId: 1 }`. |
| `guestcontentstudystates` | `guestId`, `contentId` (`file:<id>`), `done`, `createdAt`, `updatedAt` | unique `{ guestId: 1, contentId: 1 }`; only published `file:` learning articles are writable through the API. |

Guests only have `done`: unchecking deletes the row instead of leaving an empty state, so the owner’s
`GET /api/admin/guests` list only includes browsers with actual completed items. `DELETE
/api/admin/guests/:guestId/progress` removes both kinds of rows for one guest. Question deletion cascades
`gueststudystates`, owner `studystates` and `noteboards` rows whose `topicId` matches the question id;
owner backup export/restore includes the owner's own study rows and note boards, preserves other accounts'
private rows, and does not include guest rows.

### 2.5 `owners` (Phase 2 — implemented)

| Field | Type | Rules |
| --- | --- | --- |
| `username` | String | required, unique, trimmed, lower-cased (normalised in a `pre('validate')` hook) |
| `passwordHash` | String | bcrypt hash (cost 12), `select: false`; never returned by any endpoint |
| `displayName` | String | optional, ≤ 80 chars |
| `lastLoginAt` | Date \| null | updated on successful sign-in |
| `profile` | Object | added by shared `accountFields`: `fullName` ≤ 100, `bio` ≤ 1000, `location` ≤ 100, `education` ≤ 160, `profession` ≤ 160, `website`/`githubUrl`/`linkedinUrl` ≤ 300 — all trimmed strings, `""` defaults; API validates URLs and allow-lists fields |
| `sessionVersion` | Number | default `0`, min `0`; embedded in session JWT as `sv`; missing legacy value means 0. Incremented by password change/session revoke to invalidate older cookies |
| `avatarPresent` | Boolean | default `false`; metadata only (source of truth is the unique `accountavatars` row) |
| `avatarVersion` | Number | default `0`; incremented on avatar upload/delete so clients can refresh cached blob keys |

Indexes: unique `username`. Created by `npm --prefix server run owner:create`, which reads
`OWNER_USERNAME` / `OWNER_PASSWORD` / optional `OWNER_DISPLAY_NAME` from the environment, normalises the
username (trimmed, NFKC, lower-case), hashes the password with bcrypt cost 12 and never logs the password.
It creates a new owner when the normalised username is absent and otherwise reports that the owner already
exists; `-- --force` resets the password and display name for that same username. `POST /api/auth/register`
never writes to this collection (owner usernames are rejected with `409 USERNAME_TAKEN`, so the owner cannot be
shadow-registered). Operationally the app expects **exactly one owner document**: changing
`OWNER_USERNAME` on a database that already has an owner does not rename the old document and can create a
second owner, so back up first and update/remove the old owner deliberately. Keep real credentials in
ignored env files or the deployment host's secret store only. All new fields are additive and backward
compatible; no migration is required for existing owner documents.

### 2.6 `users` (registered learners)

| Field | Type | Rules |
| --- | --- | --- |
| `username` | String | required, trimmed, NFKC + lower-case normalised in a `pre('validate')` hook, 3–60 chars after normalisation, **unique across `users` and `owners`** (checked at registration; an owner name → `409 USERNAME_TAKEN`) |
| `passwordHash` | String | bcrypt hash (cost 12), `select: false`; never returned by any endpoint |
| `displayName` | String | optional, ≤ 80 chars, default `""` |
| `lastLoginAt` | Date \| null | updated on successful sign-in |
| `profile` | Object | same shared `accountFields.profile` shape and field limits as `owners` |
| `sessionVersion` | Number | default `0`, min `0`; invalidates old sessions after password change/revoke |
| `avatarPresent` | Boolean | default `false` |
| `avatarVersion` | Number | default `0`, incremented on upload/delete |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: unique `username`. Created only by `POST /api/auth/register` (rate-limited 10 / hour / IP).
There is no password-reset flow; signed-in users can change their password with the current password
from Settings. Deleting users is not exposed through the API — the owner reviews them in
`/admin/learners`. Study rows written by a user keep `ownerId = user._id`, so owner data and user data
never mix. Profile/session/avatar additions are backward-compatible defaults requiring no bulk migration.

### 2.7 `noteboards` (sticky / side notes for accounts)

| Field | Type | Rules |
| --- | --- | --- |
| `ownerId` | ObjectId → `owners` or `users` | required; account that owns the board (no ref) |
| `kind` | String enum | `sticky` \| `side` |
| `topicId` | String | required, ≤ 200 chars (`module:<id>`, `part:<id>`, `file:<id>`…) |
| `notes` | Mixed | full board array as saved by the client (validated on write: sticky ≤ 25 items, side ≤ 40) |
| `createdAt` / `updatedAt` | Date | automatic |

Indexes: unique `{ ownerId: 1, kind: 1, topicId: 1 }` — one board per account, kind and page. Written by
`PUT /api/study/boards/:kind/:topicId` (whole-board replace, unknown fields stripped) and read by
`GET /api/study/boards/:kind/:topicId`. Anonymous viewers never reach this collection: their boards live
in `sessionStorage` for the lifetime of the browser session.

### 2.8 `accountpreferences` (private account preferences)

| Field | Type | Rules |
| --- | --- | --- |
| `accountKind` | String enum | `owner` \| `user`, required |
| `accountId` | ObjectId | required; `_id` of the owning `owners` or `users` document |
| `revision` | Number | required, default `0`; API-visible optimistic concurrency version, starts at 1 when a row is created and increments on each successful save |
| `preferences` | Mixed | required, validated by `shared/preferences.js` before every write (`minimize: false` preserves empty maps); no raw CSS or unknown keys |
| `createdAt` / `updatedAt` | Date | automatic |

Index: unique `{ accountKind: 1, accountId: 1 }`. Written only by `PATCH /api/account/preferences`
(`revision: 0` insert or compare-and-swap `findOneAndUpdate` on exact `{ accountKind, accountId, revision }`);
a stale revision returns `409 PREFERENCE_CONFLICT` without overwriting. Reads return validated defaults with
revision 0 when no document exists, so rows are created lazily on first save. No version key.

### 2.9 `accountavatars` (private binary profile photos)

| Field | Type | Rules |
| --- | --- | --- |
| `accountKind` | String enum | `owner` \| `user`, required |
| `accountId` | ObjectId | required; `_id` of the owning account |
| `contentType` | String enum | `image/png` \| `image/jpeg` \| `image/webp`, required |
| `bytes` | Buffer | required, private inline binary data, `select: false` so ordinary queries never load it; max 2 MB and validated PNG/JPEG/WebP signatures/dimensions (≤ 4096×4096) on upload |
| `createdAt` / `updatedAt` | Date | automatic |

Index: unique `{ accountKind: 1, accountId: 1 }`. Avatar is stored separately from credentials/study rows,
upserted atomically before owner/user metadata (`avatarPresent`/`avatarVersion`) is updated; delete removes
the row and clears metadata. Responses are private (`Cache-Control: private, no-store`, `nosniff`,
`Content-Security-Policy: default-src 'none'`). No version key.

## 3. Relationships

```
skills 1 ──── n modules 1 ──── n questions 1 ──── 1 studystates (per account)
   │               │                │
   └─ order        └─ type          └─ tags[], answer(HTML)

owners 1 ──── n contentstudystates (per ownerId + file contentId)
users  1 ──── n contentstudystates (per ownerId + file contentId)

owners/users 1 ──── n noteboards (per ownerId + kind + topicId)
owners/users 1 ──── 0..1 accountpreferences (per accountKind + accountId)
owners/users 1 ──── 0..1 accountavatars (per accountKind + accountId)

guest_<uuid> 1 ──── n gueststudystates (per guestId + questionId)
guest_<uuid> 1 ──── n guestcontentstudystates (per guestId + file contentId)
```

A question's skill is derived: `question → module → skill`. It is never duplicated onto the question.
File-backed course entities keep their own hierarchy in the content registry and never insert article
bodies into MongoDB; only private file-article study state is stored in `contentstudystates` and
`guestcontentstudystates`.

## 4. Query patterns

| Screen | Query |
| --- | --- |
| Home / skill cards | `skills` sorted `order,_id` + aggregation count of modules and questions per skill |
| Skill page | `modules.find({skillId})` sorted `order,_id` + question counts per module |
| Module page | module by id + `questions.find({moduleId})` sorted `order,_id` (title/tags/order only) |
| Question page | question by id + its module + its skill + sibling ids for prev/next |
| Search (Phase 4) | regex prefilter on `title`/`tags`/`answer`, then plain-text verification in the service; response includes skill + module names |
| Progress (Phase 8) | `find` over skills/modules/questions plus the owner's done/favorite `studystates`; counts rolled up in Node by module and skill (no per-row queries, no stored counters) |
| Favorites (Phase 9) | owner's `favorite: true` states sorted by `updatedAt`, then `Question.find({ _id: { $in } })`; optional `q` filtered with the same plain-text service rules; capped at 100 |
| Revision (Phase 11) | modules in scope (skill/module filter) → questions in `order` → owner's `revisionResult`/`lastReviewedAt` states; `scope=review` keeps only `review` cards |
| Export (Phase 5) | same ordered reads as the learner pages (question → module + skill; module → skill + questions; skill → modules + questions), never `studystates` or `owners` |
| Backup (Phase 7 + hybrid study) | full `find().sort(...)` of skills, modules, questions and the owner's `studystates`, plus optional `contentstudystates` and `noteboards`; restore validates and replaces content plus only the owner's private state (learners' rows stay intact), parents → children with original ids; pre-restore safety snapshot is written first |
| Import (Phase 12) | reads existing normalized titles in the destination module for duplicate detection; `insertMany` of sanitised new questions appended after `max(order)` |
| Prompt library (Phase 13) | `modules.find({type:'prompt'})` → `questions.find({moduleId:{$in}})` ordered by module then item order; title filter + tag facet/filter done in Node; `plainText` derived per returned item; capped at 200 with real `total`; read-only, never touches `studystates` |

### 4b. Search implementation (Phase 4)

1. `services/searchService.js` converts the sanitised `answer` HTML into plain text (tags become spaces,
   block boundaries become spaces, entities are decoded) at query time.
2. Mongo narrows candidates with an escaped, case-insensitive regex over `title`, `tags` and `answer` using
   the first query term.
3. Every candidate is verified in Node: all whitespace-separated terms must appear in the title, tags or
   plain-text answer. This prevents markup names (`strong`, `code`, `h2`) and URL attributes from creating
   false matches.
4. Matches are scored (title > tags > answer, plus a phrase bonus), sorted, and capped at 50 with the real
   total kept in the response.
5. No `answerText` column, no extra index and no backfill were needed, so the real `lms` data was never
   rewritten. If the library grows large enough that the scan hurts, add a derived `answerText` field and a
   proper text index in a later phase with a documented migration.

## 5. Integrity rules

1. `skillId` must reference an existing skill → `404 NOT_FOUND` on create; a malformed id is `400 INVALID_ID`.
2. `moduleId` must reference an existing module → same rule.
3. Deleting a skill with modules → `409 HAS_CHILDREN` with the real count; nothing is deleted.
4. Deleting a module with questions → `409 HAS_CHILDREN` with the real count; nothing is deleted.
5. Deleting a question removes that question's `studystates` (owner study data), `gueststudystates`
   (anonymous checkbox state) and `noteboards` rows keyed by `topicId` in the same request; the admin UI
   asks for the exact title before confirming.
6. Creating a record without `order` appends it (`max(order)+1`); a reorder PATCH must list every sibling
   exactly once (`400 INVALID_ORDER` otherwise) and rewrites `order` to the array index.
7. Orphan records are reported by the backup validator (Phase 7) and never silently repaired.
8. Account preference updates are compare-and-swap on `{ accountKind, accountId, revision }`; an absent row
   on update or duplicate create returns `PREFERENCE_CONFLICT` and never partially writes preferences.
9. Avatar binary upsert/delete and `avatarPresent`/`avatarVersion` metadata are owner-scoped from the
   session (`req.account`), never from the request body; SVG, HTML, unsupported content, animated WebP and
   images over 2 MB or 4096×4096 are rejected before storage.
10. Password change uses compare-and-swap on the current `passwordHash` (stale hash → `409
    ACCOUNT_CHANGED`) then increments `sessionVersion`; older tokens fail `requireOwner`/`requireAccount`
    until re-authenticated. Profile/avatar/preferences remain additive per-account records.

## 6. Migrations and field mapping

Before adding a field, existing documents are inspected with `mongosh` and existing names are mapped rather
than renamed. Every schema change is recorded in `PROGRESS.md` with the command used. No destructive
migration is run against `lms` without a verified `mongodump` backup.

## 7. Backup strategy (Phase 7 — implemented)

| Layer | What | Where |
| --- | --- | --- |
| App JSON export/restore | Versioned logical backup (`learn-with-suman-backup`, schema 1) with skills, modules, questions, the owner's database study state, optional file-article `contentStudyStates` and optional sticky/side `noteBoards`; **excludes** owners/users, password hashes, sessions, account preferences, avatars, guest rows and other accounts' private state | Downloaded from `/admin/backup`; pre-restore safety snapshots written to `server/backups/pre-restore-<timestamp>.json` (git-ignored) |
| Personal account export | Logged-in owner/learner's own `version`, `exportedAt`, `kind`, profile, question/article study rows, note boards and preferences; no password hash, tokens or avatar bytes; `Cache-Control: no-store` | Downloaded from Settings → Data and Privacy; not a full disaster-recovery backup |
| `mongodump` | Binary BSON dump (optional, documented; not installed on this machine). Includes `accountpreferences`/`accountavatars` along with every other collection when run against the database | `server/backups/dump-<timestamp>/` (git-ignored) |
| Off-device copy | Manual copy of the backup folder | Another drive / cloud drive chosen by the owner |

Restore replaces all skills, modules, questions plus the owner's study state, optional
`contentStudyStates` and optional note boards in one confirmed operation: the server validates the whole
file, requires `confirm: "REPLACE"`, writes a pre-restore safety snapshot (`BACKUP_DIR`, default
`server/backups/`) and then clears and re-inserts with original ids preserved and answers re-sanitised.
Other accounts' study state and note boards are not touched. Older backups without `contentStudyStates` or
`noteBoards` remain valid. If an insert fails mid-restore it restores the previous content and owner
snapshot (best effort — there are no multi-document transactions). For a full binary restore, restore into
`lms_restore` first, verify counts, then switch `MONGODB_URI`.

## 8. Useful `mongosh` commands

```js
// connect
mongosh "mongodb://127.0.0.1:27017/lms"

// inspect
db.skills.find().sort({ order: 1 }).pretty()
db.modules.find({ skillId: ObjectId("<id>") }).sort({ order: 1 })
db.questions.countDocuments({ moduleId: ObjectId("<id>") })

// verify indexes
db.skills.getIndexes()
db.modules.getIndexes()
db.questions.getIndexes()
db.studystates.getIndexes()
db.contentstudystates.getIndexes()
db.owners.find({}, { passwordHash: 0 }).pretty()
db.users.find({}, { passwordHash: 0 }).pretty()
db.noteboards.getIndexes()
db.accountpreferences.find().pretty()
db.accountpreferences.getIndexes()
db.accountavatars.find({}, { bytes: 0 }).pretty()
db.accountavatars.getIndexes()
```

## 9. Test database safety

`server/tests/helpers/testDb.js` refuses to run unless the database name ends with `_test`. Tests clear
only collections in that database. `lms` is never referenced by test code.


## Hybrid content extension

See [content architecture](content-architecture.md) and [content schema/API](content-schema.md) for additive
file content support and explicit integration limitations. Existing MongoDB models and indexes have not
been migrated. The file registry currently validates **1519 entities / 0 errors** (Java: 6 parts, 61 modules,
1204 learning articles, 112 references; HTML: 5 parts, 20 modules, 26 learning articles; CSS: 8 parts, 34
modules, 40 published lessons and 0 pending; 137 containers + 1382 Markdown files); optional `contentStudyStates`
in backups is tested by `contentStudy.phase17.test.js`. Manual browser QA remains pending.

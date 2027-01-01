# API — Personal MERN LMS

**Current JavaScript publication:** all supplied Parts 1-8 and Chapters 1-35 are now populated, including 24 project outlines. Inventory: 8 parts, 43 modules, 67 lessons; 64 published and 3 pending Start Here guides. Preparation: 95.52%; syllabus coverage: 35/35. Registry validation: 1638 entities, zero errors. Project outlines describe work to practice; they do not indicate completed applications. Earlier publication snapshots below are historical.

## Owner syllabus extension and hybrid study

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/content` (`?q=`) | public | Unified published metadata from MongoDB + file courses; `q` filters metadata case-insensitively. |
| `GET` | `/api/content/:id` | public | Detail for one published content entity; `file:<id>` must be URL-encoded. Unknown/draft/pending → `404 NOT_FOUND`. |
| `GET` | `/api/content/owner` | owner | Unified metadata including unpublished file entries. |
| `GET` | `/api/content/owner/:id` | owner | Owner-only detail/preview including drafts/pending outlines. |
| `GET` | `/api/content/report` | owner | Owner metadata + validation `errors` + registry-derived `tracker` (preparation totals and course/part/module summaries); forces a reload. |

**JavaScript Parts 1-3 published (2027-01-01):** `file:javascript` has **8 parts, 40 modules and 64 planned lessons: 17 published / 47 pending**. Published content is the supplied roadmap, Chapters 1-13 and three part-level project/practice lessons. Parts 2 and 3 add the Product Management and Shopping Cart System (57 exercises) and Modern JavaScript Course Management System (37 exercises). The course and Parts 1-3 are public; Parts 4-8 and the other three Start Here guides remain pending/unpublished. Public JavaScript reads expose **38 entities**. Preparation is **17/64 = 26.56%**; Part 1 is **7/10 = 70%** (three guides pending), Parts 2 and 3 are **100%**, and chapter coverage is **13/35 = 37.1%**. Registry totals are **1632 entities** (186 JSON containers + 1446 Markdown files: **1287 published learning articles**, 112 Java references, **47 pending JavaScript lessons**, 0 pending CSS lessons). Java, HTML, CSS and existing lesson IDs are unchanged. See [JavaScript course structure](javascript-course-structure.md) for IDs and the incremental answer workflow.

`GET /api/content/:id` and `/api/content/owner/:id` include `previousId` / `nextId` for learning articles
in whole-course syllabus order, so "Previous topic" and "Next topic" continue across modules and parts
(for example every CSS chapter lesson links to the next chapter). Unpublished file topics and source
references are skipped; containers and source references keep same-parent sibling navigation.

Public `/api/content` and `/api/content/:id` responses send `Cache-Control: public, max-age=0, must-revalidate`
with an ETag, so browsers revalidate (and receive `304 Not Modified` when unchanged) while edits appear
immediately. Owner content endpoints (`/api/content/owner*`, `/api/content/report`) send `Cache-Control: no-store`.
Text/JSON responses of at least 1 KB are compressed with brotli/gzip (`Content-Encoding` + `Vary: Accept-Encoding`);
the `/api/content/changes` SSE stream is explicitly excluded via `no-transform`. The API preloads the file registry
at startup and the filesystem watcher pushes refreshes immediately; the lazy rescan TTL is a 30 s fallback
(`CONTENT_REFRESH_TTL_MS`).

File-article study state is stored separately in `ContentStudyState` keyed by `(ownerId, contentId)` for the
owner and `GuestContentStudyState` keyed by `(guestId, contentId)` for anonymous guest browsers.
`GET/PUT /api/study/content/:contentId` plus `/progress` manage only published `file:` articles for either
the owner, a registered learner or a guest learner; `/favorite`, `/note` and `/revision` are
account-scoped (owner or learner), field-limited writes.
Existing `/api/study/progress`, `/api/study/favorites`, `/api/study/revision` and `/api/search` add published
file results and rollups while preserving their database fields (`source` and `href` identify each result;
progress adds `contentOverall`, `doneContentIds`, `favoriteContentIds`, `courses`, `parts`,
`contentModules`). Reference extracts (`role: reference`) are searchable/favoritable but excluded from
progress and revision totals. Backups keep `schemaVersion: 1` and include optional
`data.contentStudyStates` / `counts.contentStudyStates` only when file study state exists; anonymous guest
rows are separate and not exported by the owner backup contract. See [content schema](content-schema.md) and
the root README for the endpoint/screen map.

Base URL: `http://127.0.0.1:5000/api`
Content type: `application/json; charset=utf-8` (avatar upload accepts raw `image/png`, `image/jpeg` or `image/webp`)
Auth: HttpOnly cookie `lms_session` for the owner **and** for registered learners (the token carries
`kind: "owner" | "user"` and `sv` sessionVersion), plus the anonymous checkbox-only cookie `lms_guest` for signed-out
visitors. Public reads require no auth; owner-only routes require an owner session, learner routes accept
either account kind, while checkbox progress writes require an account session or a valid signed guest
cookie. Anyone can browse and keep session-scoped notes without an account.

Account binding: signed-in browser sessions send `X-LWS-Account: <kind>:<id>` on protected requests.
`requireOwner`, `requireAccount` and every `/api/account/*` route reject a mismatched value with
`409 ACCOUNT_CHANGED`; `/api/auth/me` intentionally does not send/require the header so it can re-discover
the current tab's session. `/api/account/*` responses set `Cache-Control: private, no-store`.

## Conventions

- Success envelope: `{ "data": ... }`
- Error envelope: `{ "error": { "code": "STRING_CODE", "message": "Human readable", "details": {...} } }`
- Database IDs are 24-char ObjectId strings. File-course IDs are permanent strings prefixed with `file:` (URL-encode the colon as `%3A`).
- Dates are ISO 8601 strings.
- Unknown query parameters are ignored; unknown routes return `404 ROUTE_NOT_FOUND`.
- Every response includes `x-request-id` (uuid) for log correlation.

### Error codes

| Code | HTTP | Meaning |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | Body/query failed validation (`details.fields` or message) |
| `INVALID_ID` | 400 | Malformed ObjectId |
| `INVALID_ORDER` | 400 | Reorder list is not exactly the current sibling set |
| `INVALID_AVATAR` | 400 | Avatar is not a valid PNG/JPEG/WebP within size/dimension limits |
| `INCORRECT_PASSWORD` | 400 | Current password verification failed |
| `UNAUTHORIZED` | 401 | Missing or invalid session, or invalidated by `sessionVersion` |
| `SESSION_EXPIRED` | 401 | Token expired; the cookie is cleared |
| `FORBIDDEN` | 403 | Account kind lacks the permission (e.g. learner changing owner-only dashboard preferences) |
| `FORBIDDEN_ORIGIN` | 403 | Write attempted from a non-allow-listed origin |
| `NOT_FOUND` | 404 | Record, parent or avatar does not exist |
| `ROUTE_NOT_FOUND` | 404 | No such endpoint |
| `DUPLICATE` | 409 | Unique name/title conflict (`details.fields`) |
| `USERNAME_TAKEN` | 409 | Registration username already exists (owner or learner) |
| `HAS_CHILDREN` | 409 | Delete blocked by child records (`details.count`) |
| `ACCOUNT_CHANGED` | 409 | `X-LWS-Account` does not match the cookie account, or concurrent password update lost CAS |
| `PREFERENCE_CONFLICT` | 409 | Preference `revision` is stale or a concurrent create won |
| `PAYLOAD_TOO_LARGE` | 413 | Body above limit (avatar upload limit is 2 MB) |
| `TOO_MANY_ATTEMPTS` | 429 | Login rate limit (10 / 15 min / IP) or sign-up rate limit (10 / hour / IP) |
| `RATE_LIMITED` | 429 | Sensitive account action limit (15 / 15 min / account, in-memory) |
| `AUTH_NOT_CONFIGURED` | 503 | `JWT_SECRET` missing or too short |
| `DB_UNAVAILABLE` | 503 | MongoDB not connected |

---

## Phase 1 endpoints (implemented)

### `GET /api/health`

Liveness + database state. Never requires auth.

```json
200 {
  "data": {
    "status": "ok",
    "uptimeSeconds": 42,
    "db": { "state": "connected", "name": "lms", "readyState": 1 },
    "version": "0.15.0",
    "timestamp": "2026-12-15T10:00:00.000Z"
  }
}
```

`503` when `db.state !== "connected"`, with `error.code = "DB_UNAVAILABLE"` and the same `db` block inside
`error.details`.

### `GET /api/skills`

```json
200 {
  "data": [
    {
      "id": "665f...",
      "name": "Java",
      "description": "Core Java, DSA and interview answers.",
      "order": 1,
      "moduleCount": 3,
      "questionCount": 18,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

Sorted by `order`, then `id`. Returns `[]` when empty (not `404`).

### `GET /api/skills/:id`

```json
200 {
  "data": {
    "skill": { "id": "...", "name": "Java", "description": "...", "order": 1, "moduleCount": 3, "questionCount": 18 },
    "modules": [
      { "id": "...", "title": "Java Fundamentals", "type": "qa", "order": 1, "questionCount": 4 }
    ]
  }
}
```

`404 NOT_FOUND` for an unknown id, `400 INVALID_ID` for a malformed id.

### `GET /api/modules?skillId=<id>`

`skillId` is optional. Without it, all modules are returned (the admin question editor uses this for its
skill/module pickers).

```json
200 {
  "data": [
    {
      "id": "...",
      "skillId": "...",
      "skillName": "Java",
      "title": "Java Fundamentals",
      "type": "qa",
      "order": 1,
      "questionCount": 4,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

`400 INVALID_ID` for a malformed `skillId`. An unknown-but-valid `skillId` returns `[]`.

### `GET /api/modules/:id`

```json
200 {
  "data": {
    "module": { "id": "...", "title": "Java Fundamentals", "type": "qa", "order": 1, "questionCount": 4 },
    "skill": { "id": "...", "name": "Java" },
    "questions": [
      { "id": "...", "title": "What is Java?", "tags": ["java"], "order": 1, "updatedAt": "..." }
    ]
  }
}
```

The question list intentionally omits `answer` (keeps payload small). Fetch the answer from
`GET /api/questions/:id`.

### `GET /api/questions?moduleId=<id>`

`moduleId` optional, same semantics as `modules`.

```json
200 {
  "data": [
    { "id": "...", "moduleId": "...", "moduleTitle": "Java Fundamentals", "skillId": "...", "skillName": "Java",
      "title": "What is Java?", "tags": ["java"], "order": 1, "updatedAt": "..." }
  ]
}
```

### `GET /api/questions/:id`

```json
200 {
  "data": {
    "question": {
      "id": "...",
      "title": "What is Java?",
      "answer": "<h2>What is Java?</h2><p>Java is a programming language…</p><pre><code>…</code></pre>",
      "tags": ["java"],
      "order": 1,
      "createdAt": "...",
      "updatedAt": "..."
    },
    "module": { "id": "...", "title": "Java Fundamentals", "type": "qa" },
    "skill": { "id": "...", "name": "Java" },
    "navigation": { "previousId": null, "nextId": "..." }
  }
}
```

`navigation` is computed from the sibling order inside the same module, which keeps prev/next correct
after a refresh or a direct link.

---

## Phase 2 endpoints (implemented)

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | `{ username, password }` | Dual login: resolves the owner first, then a registered learner. Sets the `lms_session` cookie. `401 UNAUTHORIZED` for a wrong password **and** an unknown username (same generic message for both account kinds). `400 VALIDATION_ERROR` when a field is missing. `429 TOO_MANY_ATTEMPTS` after 10 attempts / 15 min per IP. `403 FORBIDDEN_ORIGIN` for an unknown browser origin. |
| `POST` | `/api/auth/register` | `{ username, password, displayName? }` | Public. Creates a registered learner and signs them in (`201` + session cookie). Username 3–60 chars, normalised (trimmed, NFKC, lower-case) and unique across **both** owners and learners (`409 USERNAME_TAKEN` with `details.fields.username` when taken — owner usernames are blocked at sign-up). Password 8–72 UTF-8 bytes. `displayName` ≤ 80 chars. `429 TOO_MANY_ATTEMPTS` after 10 attempts / hour per IP (counted before validation; a successful sign-up also counts). |
| `GET` | `/api/auth/me` | — | `{ data: { account: { kind: "owner" \| "user", id, username, displayName, lastLoginAt, hasAvatar, avatarVersion }, owner: { … } } }` for owner sessions, `{ data: { account, user: { … } } }` for learner sessions. `401 UNAUTHORIZED`, `SESSION_EXPIRED` for an expired token, or `UNAUTHORIZED` when `sessionVersion` changed |
| `POST` | `/api/auth/logout` | — | `204`, clears `lms_session` |
| `GET` | `/api/admin/stats` | — | Owner only. Real counts + the 5 most recently updated questions |
| `GET` | `/api/admin/system` | — | Owner only. Read-only API version/uptime, database state/name, content registry counts/errors and owner-session status. Never returns secrets |
| `GET` | `/api/admin/guests` | — | Owner only. Anonymous guest browsers with checkbox progress: `{ total, guests: [{ id, createdAt, lastActivityAt, doneCount, doneQuestionIds[], doneContentIds[], items: [{ id, kind: "database" \| "file", title, href, updatedAt }] }] }` |
| `DELETE` | `/api/admin/guests/:guestId/progress` | — | Owner only. Deletes all guest checkbox rows for that anonymous browser; returns `{ guestId, deletedQuestions, deletedContent, deleted }`. Invalid ids → `400 INVALID_ID`. |
| `GET` | `/api/admin/users` | — | Owner only. Registered learners (the owner is excluded): `{ total, users: [{ id, username, displayName, createdAt, lastLoginAt, lastActivityAt, counts: { states, done, favorites, notes, reviewed, boards } }] }` |
| `GET` | `/api/admin/users/:userId/study` | — | Owner only. Everything one learner stored on the server: `{ user, questions: [{ id, title, done, favorite, note, revisionResult, lastReviewedAt, updatedAt }], content: [same shape for `file:` articles], boards: [{ kind: "sticky" \| "side", topicId, notes[], updatedAt }] }`. Invalid ids → `400 INVALID_ID`; unknown learner → `404 NOT_FOUND` |

### Login (owner or registered learner)

```http
POST /api/auth/login
Content-Type: application/json

{ "username": "your-username", "password": "…" }
```

```http
200 OK
Set-Cookie: lms_session=…; Max-Age=43200; Path=/; HttpOnly; SameSite=Lax

{ "data": {
    "account": { "kind": "owner", "id": "…", "username": "your-username", "displayName": "Your Name", "lastLoginAt": "…" },
    "owner": { "id": "…", "username": "your-username", "displayName": "Your Name", "lastLoginAt": "…" }
} }
```

One endpoint signs in both account kinds: the single owner document is resolved first, then the `users`
collection. A learner session answers with `data.account` (`kind: "user"`) plus `data.user` instead of
`data.owner`. The 401 message is deliberately identical for an unknown username and a wrong password, and
does not reveal which account kind was attempted.

The submitted username is normalised (trimmed, NFKC, lower-case) before lookup; the owner's `displayName`
comes from `OWNER_DISPLAY_NAME` (or falls back to the username) and is stored on the single owner document.
The login page's username placeholder is only a hint for the configured deployment, never validation.
Create/reset the owner with `npm --prefix server run owner:create` (reads `OWNER_USERNAME`,
`OWNER_PASSWORD`, `OWNER_DISPLAY_NAME` from the environment; `--force` resets the password/display name
for that same normalised username). Changing the username does not rename an existing owner document;
back up first and never record real credentials in API docs or logs.

### Register (optional learner account)

```http
POST /api/auth/register
Content-Type: application/json

{ "username": "suman-learner", "password": "…", "displayName": "Suman" }
```

```http
201 Created
Set-Cookie: lms_session=…; Max-Age=43200; Path=/; HttpOnly; SameSite=Lax

{ "data": {
    "account": { "kind": "user", "id": "…", "username": "suman-learner", "displayName": "Suman", "lastLoginAt": "…" },
    "user": { "id": "…", "username": "suman-learner", "displayName": "Suman", "createdAt": "…", "lastLoginAt": "…" }
} }
```

Browsing never requires an account: anonymous visitors keep notes in `sessionStorage` and checkbox
progress in the signed `lms_guest` cookie. Registering only persists a learner's private study data
(question/article study state plus sticky/side note boards) on the server. Owner usernames are blocked
here (`409 DUPLICATE` with `details.fields.username`), and registration is rate-limited per IP at
10 attempts / hour — the counter increments before validation, so hammering the endpoint with bad input
still counts and a successful sign-up also counts.

### Session token

The cookie holds a 12 h HS256 JWT (`iss: learn-with-suman`, `sub: <account id>`, `kind: "owner" | "user"`, `sv: <sessionVersion>`).
Tokens minted before this feature (no `kind`/`sv`) are treated as owner sessions with `sv: 0`. The token
is verified against the account document on every protected request: a missing account, role mismatch or
`sv` differing from the account's `sessionVersion` clears the cookie and returns `401 UNAUTHORIZED`
(`Your session is no longer valid. Sign in again.`); expired tokens return `SESSION_EXPIRED`. Password
change and session revoke increment `sessionVersion` and reissue a cookie for the current session. It is
never returned in the body and never readable from JavaScript. `Secure` is added when
`NODE_ENV=production`.

### Stats

```json
{
  "data": {
    "counts": { "skills": 1, "modules": 1, "questions": 1, "done": 0, "favorites": 0, "notes": 0 },
    "recentQuestions": [
      {
        "id": "…",
        "title": "What is Java?",
        "moduleId": "…",
        "moduleTitle": "Java Fundamentals",
        "skillName": "Java",
        "updatedAt": "…"
      }
    ],
    "generatedAt": "…"
  }
}
```

All counts are `countDocuments` results. `done`, `favorites` and `notes` read `studystates`; since
Phases 8–10 they reflect the owner's real study state (`done: true`, `favorite: true`, non-empty `note`).

## Account, profile, preferences and avatar endpoints (implemented)

All routes below require a verified owner or learner session via `requireAccount`; guest tokens are
rejected with `401`. Every response sets `Cache-Control: private, no-store`. A non-empty `X-LWS-Account`
header must equal `<kind>:<id>` or the request is rejected with `409 ACCOUNT_CHANGED` before reading or
writing data. Sensitive mutations (`PATCH /password`, `POST /sessions/revoke`, avatar `PUT`/`DELETE`) share
an in-memory per-account limit of **15 requests / 15 minutes**, returning `429 RATE_LIMITED`.

| Method | Path | Request | Success response / notes |
| --- | --- | --- | --- |
| `GET` | `/api/account/profile` | — | `{ data: { kind, profile } }` |
| `PATCH` | `/api/account/profile` | Any subset of `{ displayName, fullName, bio, location, education, profession, website, githubUrl, linkedinUrl }` (strings) | `{ data: { kind, profile } }`. Unknown keys or non-strings → `400 VALIDATION_ERROR`. Trims values; length caps: `displayName` 80, `fullName` 100, `bio` 1000, `location` 100, `education`/`profession` 160, URL fields 300. Text URLs must be public `http(s)` with no embedded credentials; `githubUrl` host must be `github.com`; `linkedinUrl` host must be `linkedin.com` or `www.linkedin.com`. |
| `GET` | `/api/account/preferences` | — | `{ data: { preferences, revision, updatedAt } }`. Missing row returns validated defaults with `revision: 0` and `updatedAt: null`. |
| `PATCH` | `/api/account/preferences` | Exactly `{ revision, preferences }`; `revision` non-negative safe integer | Validates the full document with `shared/preferences.js`. `revision: 0` creates (`revision` becomes 1; duplicate create → `409 PREFERENCE_CONFLICT`); positive revision uses compare-and-swap `{ accountKind, accountId, revision }` and increments on success; stale/missing row → `409 PREFERENCE_CONFLICT`. A learner changing `adminWorkspace` from defaults → `403 FORBIDDEN`. Response `{ data: { preferences, revision, updatedAt } }`. |
| `PATCH` | `/api/account/password` | `{ currentPassword, newPassword }` | `newPassword` 8+ chars and ≤ 72 UTF-8 bytes, different from current. Wrong current password → `400 INCORRECT_PASSWORD`; concurrent password write loses hash compare-and-swap → `409 ACCOUNT_CHANGED`. Increments `sessionVersion`, sets a fresh `lms_session` cookie, returns `{ data: { message } }`. |
| `POST` | `/api/account/sessions/revoke` | `{ currentPassword }` | `400 INCORRECT_PASSWORD` when wrong. Increments `sessionVersion`, sets a fresh cookie for this session and invalidates other sessions. `{ data: { message } }`. |
| `PUT` | `/api/account/avatar` | Raw binary body, `Content-Type: image/png`, `image/jpeg` or `image/webp` | Max 2 MB (`413 PAYLOAD_TOO_LARGE`), PNG/JPEG/WebP signature/container validated, dimensions ≤ 4096×4096, SVG/animated/other input rejected with `400 INVALID_AVATAR`. Atomically upserts avatar bytes plus metadata (`avatarPresent: true`, increments `avatarVersion`). `{ data: { message } }`. |
| `GET` | `/api/account/avatar` | — | Binary avatar for the current account; `404 NOT_FOUND` when none. Headers include `Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: default-src 'none'`, `Content-Disposition: inline; filename="avatar"`. |
| `DELETE` | `/api/account/avatar` | — | Removes avatar bytes and sets `avatarPresent: false`, increments `avatarVersion`. `204`. |
| `GET` | `/api/account/stats` | — | Real private study summary: `{ data: { completedQuestions, completedTopics, favorites, notes, reviewed, activity } }`; `activity` has up to 10 latest rows `{ label, href, done, updatedAt }`. Missing/deleted content is labelled archived and links to `/courses`. |
| `GET` | `/api/account/export` | — | `{ data: { version: 1, exportedAt, kind, profile, questions, articles, boards, preferences } }`. Includes profile, question/content study rows, note boards and preferences; never includes password hashes, session tokens or avatar bytes. `Cache-Control: no-store`. |

Profile object shape:

```json
{
  "data": {
    "kind": "user",
    "profile": {
      "id": "…",
      "username": "suman-learner",
      "displayName": "Suman",
      "fullName": "",
      "bio": "",
      "location": "",
      "education": "",
      "profession": "",
      "website": "",
      "githubUrl": "",
      "linkedinUrl": "",
      "createdAt": "…",
      "updatedAt": "…",
      "hasAvatar": false
    }
  }
}
```

`profile.hasAvatar` is computed from the current account's `accountavatars` row. `displayName` remains the
original owner/learner field; the other profile fields live under `profile.*` in MongoDB and are expanded
as flat fields in the API response.

## Phase 3 endpoints (implemented)

Every write below requires the owner session (`requireOwner`) and passes the global trusted-origin check.
Requests without a valid cookie return `401 UNAUTHORIZED` and change nothing.

### Skills

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/skills` | `{ name, description?, order? }` | `201` + `{ data: { skill } }`. Name trimmed, 1–120 chars. Duplicate normalised name → `409 DUPLICATE`. |
| `PATCH` | `/api/skills/:id` | any of `name`, `description`, `order` | `200` + `{ data: { skill } }`. Empty body → `400 VALIDATION_ERROR`. |
| `DELETE` | `/api/skills/:id` | — | `204`. Modules still exist → `409 HAS_CHILDREN` with `details.count`; nothing is deleted. |
| `PATCH` | `/api/skills/reorder` | `{ orderedIds: [] }` | List must contain **every** current skill exactly once; `order` becomes the array index. Returns `{ data: [skill] }` in the new order. |

### Modules

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/modules` | `{ skillId, title, type?, order? }` | `201` + `{ data: { module } }`. `type` defaults to `qa` and must be `qa\|notes\|cheatsheet\|roadmap\|prompt`. Unknown skill → `404 NOT_FOUND`; duplicate title inside that skill → `409 DUPLICATE` (the same title in another skill is allowed). |
| `PATCH` | `/api/modules/:id` | any of `title`, `type`, `order` | `200`. Duplicate title in the same skill → `409`. |
| `DELETE` | `/api/modules/:id` | — | `204`; questions still exist → `409 HAS_CHILDREN`. |
| `PATCH` | `/api/modules/reorder` | `{ skillId, orderedIds: [] }` | Same full-set rule as skills; returns `{ data: [module] }`. |

### Questions

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/questions` | `{ moduleId, title, answer, tags?, order? }` | `201` + `{ data: { question, module, skill } }`. `answer` is required, sanitised, and rejected with `400 VALIDATION_ERROR` if it is blank or becomes empty after sanitisation. |
| `PATCH` | `/api/questions/:id` | any of `title`, `answer`, `tags`, `order` | `200`. `answer` is sanitised again on every save. `moduleId` is **not** accepted: a question cannot be moved after creation. |
| `DELETE` | `/api/questions/:id` | — | `204`; also deletes that question's own `studystates`, `gueststudystates` and `noteboards` rows keyed by the question id. |
| `PATCH` | `/api/questions/reorder` | `{ moduleId, orderedIds: [] }` | Same full-set rule; returns `{ data: { questions, module, skill } }`. |

Creation without `order` appends after the last sibling (`max(order)+1`). Tags are trimmed, lower-cased,
NFKC-normalised, de-duplicated and capped at 20.

### Answer sanitisation (server-side)

`sanitize-html` runs before every question insert/update:

- Allowed tags: `p`, `br`, `h1`–`h4`, `strong`, `b`, `em`, `i`, `u`, `s`, `del`, `ul`, `ol`, `li`,
  `blockquote`, `hr`, `a`, `code`, `pre`, `table`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`, `img`.
- Allowed attributes: `a[href,title,target,rel]`, `img[src,alt,title,width,height]`, `code/pre[class]`
  (only one `language-*` survives), `th/td[colspan,rowspan,scope]`, `ol[start]`.
- Schemes: `http`, `https`, `mailto`, relative URLs, plus `data:` for `img` only.
- External links gain `target="_blank" rel="noopener noreferrer nofollow"`.
- Scripts, event handlers, `style`, iframes, forms, unknown tags and `javascript:` URLs are discarded.
- Whitespace inside `<pre>` is preserved exactly (code indentation survives).
- Maximum answer length 300 000 characters; the JSON body limit is 2 MB.

### Example write

```powershell
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
Invoke-RestMethod http://127.0.0.1:5000/api/auth/login -Method Post -WebSession $session `
  -ContentType 'application/json' -Body (@{ username = 'your-owner-name'; password = '…' } | ConvertTo-Json) | Out-Null

Invoke-RestMethod http://127.0.0.1:5000/api/skills -Method Post -WebSession $session `
  -ContentType 'application/json' -Body (@{ name = 'Java' } | ConvertTo-Json)
```

## Phase 4 endpoints (implemented)

### `GET /api/search?q=<text>&skillId=<id>&moduleId=<id>`

Public read — no session required. Returns at most 50 results plus the real total.

| Query | Required | Rules |
| --- | --- | --- |
| `q` | yes | Trimmed, whitespace-collapsed, 1–200 characters. Missing/blank/overlong/repeated → `400 VALIDATION_ERROR` (`details.fields.q`) |
| `skillId` | no | ObjectId. Malformed → `400 INVALID_ID`; unknown → `404 NOT_FOUND` |
| `moduleId` | no | ObjectId. Same rules. If both filters are sent they must agree; a valid but contradictory pair returns an empty result |

Matching rules:

- Case-insensitive **substring** matching, so `HashMap`, `hashmap` and code identifiers such as `c++` work.
- The query is split on whitespace; **every** term must appear in the title, the tags, or the visible text of
  the answer (AND).
- HTML is stripped before matching, so querying `strong`, `h2` or `code` does not match markup, and URL
  attribute values inside links are not searchable.
- Ranking: title matches outrank tag matches, which outrank answer-only matches; a contiguous phrase hit in
  the title adds a bonus. Ties fall back to newest `updatedAt`, then title.
- `snippet` is plain text (no HTML) with up to ~90 characters of context around the first matching term.
- The stored answer HTML is never returned. Open the question route for the full lesson.

```json
200 {
  "data": {
    "query": "java",
    "terms": ["java"],
    "filters": { "skillId": null, "moduleId": null },
    "total": 1,
    "limit": 50,
    "truncated": false,
    "results": [
      {
        "id": "6b2175c25a7e487af9400c15",
        "title": "What is Java?",
        "tags": ["java"],
        "snippet": "What is Java? Java is a programming language. A JVM runs compiled Java bytecode…",
        "matchedIn": "title",
        "module": { "id": "…", "title": "Java Fundamentals", "type": "qa" },
        "skill": { "id": "…", "name": "Java" },
        "updatedAt": "2026-12-15T10:00:00.000Z"
      }
    ]
  }
}
```

`matchedIn` is one of `title`, `tags`, `answer`. When `total > 50`, `truncated` is `true`; the UI tells the
owner to narrow the search rather than pretending the extra matches do not exist.

## Phase 5–12 endpoints (implemented)

### `GET /api/exports/:scope/:id?format=pdf|docx|pptx` (Phase 5)

Public read — no session required. `scope` is `question`, `module` or `skill`; `format` is `pdf`, `docx`
or `pptx`. `400 UNSUPPORTED_SCOPE`, `400 UNSUPPORTED_FORMAT`, `400 INVALID_ID`, `404 NOT_FOUND`.

Success is the file itself (not JSON): matching `Content-Type`, `Content-Length`,
`Content-Disposition: attachment; filename="learn-with-suman-<scope>-<slug>-<yyyymmdd>.<ext>"` and
`Cache-Control: no-store`. Only learner content is loaded (ordered by `order`, `_id`); study state, notes
and the owner are never read.

### `GET /api/modules/:id/content` (Phase 6)

Public read. Returns the full module content with ordered, sanitised answers (used by non-Q&A readers):

```json
200 {
  "data": {
    "module": { "id": "…", "title": "…", "type": "notes", "order": 1, "questionCount": 2 },
    "skill": { "id": "…", "name": "Java" },
    "questions": [
      { "id": "…", "moduleId": "…", "title": "…", "answer": "<h2>…</h2>", "plainText": "…", "tags": ["java"], "order": 1, "createdAt": "…", "updatedAt": "…" }
    ]
  }
}
```

`plainText` is the plain-text projection of the sanitised answer (block breaks preserved; code-block
whitespace and `{{placeholders}}` copied exactly; no viewer chrome). Prompt cards copy it verbatim.

`GET /api/modules/:id` still returns the summary list **without** answers. Both return `400 INVALID_ID` /
`404 NOT_FOUND` for bad or missing ids.

### Backup (Phase 7) — owner only

Every `/api/backup/*` route requires the owner session, including export and validate.

| Method | Path | Body | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/backup/export` | — | JSON attachment `learn-with-suman-backup-YYYYMMDD.json`, `no-store`. Shape: `{ format: "learn-with-suman-backup", schemaVersion: 1, appVersion, exportedAt, counts, data: { skills, modules, questions, studyStates } }`; when file-article study state exists, optional `data.contentStudyStates` / `counts.contentStudyStates` are included; when the owner has sticky/side note boards, optional `data.noteBoards` / `counts.noteBoards` are included with `{ kind, topicId, notes }` and no `ownerId`. Older backups without these optional fields remain valid. No owner, password hash, token or `.env` value. |
| `POST` | `/api/backup/validate` | `{ backup }` | Dry run, never writes. `{ data: { valid, errors: [{ path, message }], counts, destination, replaceRequired } }`. Collects **all** errors: wrong format/version, missing arrays, invalid fields, duplicate ids, broken references and orphan modules/questions/study states; validates optional `contentStudyStates` and `noteBoards` (kind/topic/notes rules shared with the note-board API) when present. Destination study counts are owner-scoped. |
| `POST` | `/api/backup/restore` | `{ backup, confirm }` | `400 INVALID_BACKUP` (`details.errors`) when invalid; `400 CONFIRMATION_REQUIRED` unless `confirm === "REPLACE"`. Writes a pre-restore safety snapshot first (`500 SAFETY_BACKUP_FAILED` if that fails, nothing restored), then replaces skills/modules/questions plus the owner's studyStates, optional contentStudyStates and `noteBoards` preserving ids and re-sanitising answers. Other accounts' private study state and note boards are left untouched. Returns `{ data: { restored: { skills, modules, questions, studyStates }, safetyBackup: "<path>" } }` (`restored.contentStudyStates` / `restored.noteBoards` when present). Re-inserts the previous content and owner snapshot on a mid-restore error (best effort). |

The safety snapshot is written to `BACKUP_DIR` (default `server/backups/`, git-ignored) as
`pre-restore-<timestamp>.json`.

### Study state (Phases 8–11 + hybrid content study + guest checkboxes + registered learners)

Account study state requires the `lms_session` cookie (owner **or** registered learner — the routes below
use `requireAccount` for favourites/notes/revision and `requireLearner` which additionally accepts the
anonymous guest cookie for checkbox-only reads/writes). Anonymous browsers can call
`POST /api/study/guest/session` once to receive/refresh a signed `lms_guest` HttpOnly `SameSite=Lax`
cookie; `GET /api/study/progress`, `PUT /api/study/progress/bulk`, `GET /api/study/:questionId`,
`PUT /api/study/:questionId/progress`, `GET /api/study/content/:contentId` and
`PUT /api/study/content/:contentId/progress` accept either an account session or a valid guest cookie.
An account session always wins when both cookies are present. Favourites, notes and revision
(`/favorites`, `/revision`, `.../favorite`, `.../note`, `.../revision`) require a registered account
(owner or learner) and still return `401 UNAUTHORIZED` for anonymous guests.

Each database-question account `PUT` is a field-scoped upsert (`$set` only its own field plus
`$setOnInsert: { ownerId, questionId }`), so marking done never clears a favourite, note or revision
result. `ownerId` stores the `_id` of whichever account wrote the row (owner **or** user — the two
collections never collide because ids are unique across them). Successful writes return
`{ data: { study } }` with the complete state:
`{ questionId, done, favorite, note, revisionResult, lastReviewedAt, updatedAt }`. For file articles,
routes `GET /api/study/content/:contentId` and
`PUT /api/study/content/:contentId/{progress,favorite,note,revision}` use the same field-scoped semantics
against `ContentStudyState` `(ownerId, contentId)` for published `file:` articles only; merged
`/api/study/progress`, `/favorites`, `/revision` and `/api/search` add `source`/`href` file results and
`contentOverall`/`doneContentIds`/`favoriteContentIds`/`courses`/`parts`/`contentModules` rollups.
Guest progress lives in separate `GuestStudyState` (`guestId`, `questionId`) and
`GuestContentStudyState` (`guestId`, `contentId`) rows storing only `done`; unchecking an item deletes
its guest row, so the admin list only shows actual completed items. See the hybrid content section above.

| Method | Path | Body / query | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/study/guest/session` | `{}` | Public bootstrap; sets/refreshes signed HttpOnly `lms_guest` cookie. Returns `{ guestId, created }`. Repeating in the same browser keeps the same anonymous id; no account or personal data. |
| `GET` | `/api/study/progress` | — | Owner or guest. `{ overall: { done, total, percent }, doneQuestionIds[], favoriteQuestionIds[], skills: [{ id, name, done, total, percent }], modules: [{ id, skillId, title, done, total, percent }], contentOverall, doneContentIds[], favoriteContentIds[], courses, parts, contentModules }`. `0 of 0 → 0%`. Current questions/articles only; guest favourites are always empty. |
| `GET` | `/api/study/favorites` | `q?` | Account (owner or learner). The account's favourites, newest first: `{ query, terms, total, limit: 100, truncated, results: [{ id, title, tags, snippet, matchedIn, module, skill, updatedAt }] }`. `q` is optional; omitted or blank lists all favourites, longer than 200 characters or repeated → `400 VALIDATION_ERROR`. Search uses the same all-terms plain-text rules as `/api/search`. |
| `GET` | `/api/study/revision` | `skillId?`, `moduleId?`, `scope?` | Account (owner or learner). `scope` is `review` (default — only questions marked `review`) or `all`. Returns `{ scope, filters: { skillId, moduleId }, total, missedCount, cards: [{ id, title, answer, tags, module, skill, revisionResult, lastReviewedAt, updatedAt }] }`, ordered by module order then question order. `400 INVALID_ID`, `400 VALIDATION_ERROR`, `404 NOT_FOUND`; valid but contradictory filters return an empty deck. |
| `GET` | `/api/study/boards/:kind/:topicId` | — | Account (owner or learner). Sticky/side note board for one page: `kind` is `sticky` or `side`; `topicId` is any ≤ 200 char string (`module:<id>`, `part:<id>`, `file:<id>`…). Returns `{ board: { kind, topicId, notes: [...], updatedAt } }`; an empty board returns `notes: []`. `400 VALIDATION_ERROR` for a bad `kind`/`topicId`. Anonymous visitors never call this — their boards stay in `sessionStorage`. |
| `PUT` | `/api/study/boards/:kind/:topicId` | `{ notes: [...] }` | Account (owner or learner). Replaces the whole board (upsert on the unique `(ownerId, kind, topicId)` index). Server validation mirrors the client: sticky ≤ 25 notes (title ≤ 100, text ≤ 2000, `color` enum, `pinned` bool, `updatedAt` null\|safe int), side ≤ 40 notes (text ≤ 4000, `createdAt` finite ≥ 0), ids ≤ 128 chars and unique per board; unknown fields are stripped. Returns `{ board: [...] }`. |
| `GET` | `/api/study/:questionId` | — | Account or guest. `{ data: { study } }`; the learner's row or a default state with `updatedAt: null`. |
| `PUT` | `/api/study/progress/bulk` | `{ ids: string[], done: boolean }` | Owner or guest bulk `done` write for up to 2000 mixed `file:` article and Mongo question ids. Every id is validated before writing (`400 INVALID_ID`/`VALIDATION_ERROR`, `404 NOT_FOUND`); unpublished/missing ids cause no partial writes. Returns `{ ids, updated, done }`. Owner writes preserve `favorite`/`note`/`revisionResult`/`lastReviewedAt`; guest writes only touch guest progress rows (and delete rows when `done` is false). |
| `PUT` | `/api/study/:questionId/progress` | `{ done: boolean }` | Account or guest. Touches only `done`. |
| `PUT` | `/api/study/:questionId/favorite` | `{ favorite: boolean }` | Account (owner or learner). Touches only `favorite`. |
| `PUT` | `/api/study/:questionId/note` | `{ note: string }` | Account (owner or learner). Plain text ≤ 20 000 characters; touches only `note`. |
| `PUT` | `/api/study/:questionId/revision` | `{ revisionResult }` | Account (owner or learner). `""`, `"got-it"` or `"review"`. Sets `lastReviewedAt = now` for a non-empty result, `null` when cleared. |

All question-id routes return `400 INVALID_ID` for a malformed id and `404 NOT_FOUND` for a missing
question. Checkbox routes return `401 UNAUTHORIZED` without an account or guest session (or for a tampered
cookie) and `401 SESSION_EXPIRED` for an expired token. Favourites/notes/revision return `401 UNAUTHORIZED`
for anonymous visitors. Notes are never returned by public endpoints, search, favourites snippets or
module content. Deleting a question removes both account and guest rows for that question.

### Bulk import (Phase 12) — owner only

Both routes require the owner session and take
`{ skillId, moduleId, format: "json" | "markdown" | "text", content }`. The module must exist and belong to
the chosen skill. Limits: 500 rows, 500 000 characters per request.

| Method | Path | Extra body | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/import/preview` | — | Dry run, never writes. Returns `{ format, destination: { skill, module }, summary: { total, ready, duplicate, error }, rows: [{ row, title, tags, preview, status: "new" \| "duplicate" \| "error", duplicate, errors[] }] }`. `duplicate` is `{ type: "existing", questionId }` or `{ type: "in-file", row }`. |
| `POST` | `/api/import/commit` | `confirm: true` | Missing/false `confirm` → `400 VALIDATION_ERROR`. Revalidates everything, inserts only `new` rows with sanitised answers appended after the current max `order`, skips duplicates, and returns `{ format, destination, summary: { total, created, skipped, failed }, created[], skipped[], failed[] }`. Retrying is idempotent (created titles are then duplicates). |

Input formats:

- `json` — a top-level array or `{ "questions": [...] }`; items have `title`, `answer` and optional `tags`.
  Markdown in `answer` is rendered with `marked` and sanitised.
- `markdown` — only `##` headings **outside fenced code** start a new item; deeper headings stay in the
  answer. Content without a `##` heading produces a row error and writes nothing.
- `text` — items are separated by lines containing `---`; the first line is the title and remaining line
  breaks survive.

Every answer goes through the same server sanitizer as editor content; blank or script-only answers become
row errors.

### Prompt library (Phase 13) — public read

`GET /api/prompts?q=&tag=`

Returns every item that lives in a module of type `prompt`, across all skills, ordered by module order then
item order. No owner session is required and no study state is read. `q` searches **titles only**: trimmed,
whitespace-separated terms, every term required, case-insensitive, max 200 characters. `tag` filters one
normalised (trimmed, lower-case) tag, max 60 characters. Repeated query values or overlong values return
`400 VALIDATION_ERROR` with `details.fields`. Blank `q`/`tag` is allowed and means "no filter".

```json
200 {
  "data": {
    "query": "",
    "tag": "",
    "tags": [{ "tag": "writing", "count": 2 }, { "tag": "code", "count": 1 }],
    "total": 3,
    "limit": 200,
    "truncated": false,
    "results": [
      {
        "id": "…",
        "title": "Explain {{topic}} simply",
        "answer": "<h2>Explain {{topic}}</h2>…",
        "plainText": "Explain {{topic}}\n\n…",
        "tags": ["writing", "code"],
        "module": { "id": "…", "title": "Blog prompts" },
        "skill": { "id": "…", "name": "Writing" },
        "updatedAt": "…"
      }
    ]
  }
}
```

- `tags` is the tag facet with counts over the items matching the current `q` (the selected `tag` is not
  applied to the facet, so another chip can be chosen without clearing the search).
- `results` is capped at 200 (`limit`); `total` is the real filtered count and `truncated` is true when
  more items exist. An empty library returns `{ query, tag, tags: [], total: 0, limit: 200, truncated:
  false, results: [] }`.
- `plainText` is produced on the server (`services/promptService.js`): headings/paragraphs become blank-line
  separated blocks, `<br>` becomes a newline, list items become `- item`, table rows become `a | b`,
  entities are decoded, and `<pre><code>` content keeps its internal newlines, indentation and fences
  exactly. Copy prompt copies this string verbatim, so placeholders and code blocks are byte-for-byte.
- Tag matching is exact and lower-case (tags are normalised on write).
- If `tag` is supplied that matches nothing, the response is an honest empty result list with the real
  `tags` facet from the `q` filter.

### Prompt library — Phase 13 frontend

- Route `/prompts` (`PromptLibraryPage.jsx`), sidebar **Prompts** entry.
- URL is the source of truth: `?q=&tag=` (written with `replace`). Title search debounces 300 ms; tag chips
  apply immediately. The **All** chip, pressing the active chip again, the input clear button and **Clear
  filters** restore the full library.
- Shared `PromptCard` is used both on `/prompts` and inside `prompt`-type module pages.
- States: loading skeleton, `ErrorState` with Retry, honest empty library state, "No prompts match these
  filters" with clear action, and a real count line with `aria-live` (including "showing the first 200"
  when truncated).

## Manual verification (PowerShell)

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
Invoke-RestMethod http://127.0.0.1:5000/api/skills | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/modules?skillId=<skillId>" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/questions?moduleId=<moduleId>" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/search?q=java" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/search?q=bytecode&skillId=<skillId>" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/prompts" | ConvertTo-Json -Depth 6
Invoke-RestMethod "http://127.0.0.1:5000/api/prompts?q=explain&tag=writing" | ConvertTo-Json -Depth 6
Invoke-RestMethod "http://127.0.0.1:5000/api/questions/<questionId>" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/content" | ConvertTo-Json -Depth 5
Invoke-RestMethod "http://127.0.0.1:5000/api/content/file%3Ajava" | ConvertTo-Json -Depth 5
```

Expected failure check:

```powershell
try { Invoke-RestMethod http://127.0.0.1:5000/api/questions/000000000000000000000000 } catch {
  $_.Exception.Response.StatusCode.value__   # 404
}
```


## Hybrid content extension

See [content architecture](content-architecture.md) and [content schema/API](content-schema.md) for additive
file content support and explicit integration limitations. Existing MongoDB models and indexes have not
been migrated. Current file registry inventory is **1519 entities / 0 validation errors** (Java: 6 parts, 61
modules, 1204 learning articles, 112 references; HTML: 5 parts, 20 modules, 26 learning articles; CSS: 8 parts,
34 modules, 40 published lessons and 0 pending; 137 containers + 1382 Markdown files). Automated
server and client tests cover the contracts, including `htmlCourse.test.js` and `cssCourse.test.js`; the HTML/CSS
course themes have not had a fresh manual browser checklist run.

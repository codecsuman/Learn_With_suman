# Authentication and Security — Personal MERN LMS

Threat model: the app runs locally on loopback and in hosted production (Vercel client + Render API +
MongoDB Atlas), for one owner. The realistic risks are (a) accidental public exposure or misconfigured
hosting/CORS, (b) another local user/process writing data, (c) malicious HTML pasted from a chat, (d)
losing content, (e) secrets leaking into Git/history, example files, chat or logs. Security work targets
those.

## 1. Authentication model (Phase 2 + learner accounts)

- **One owner account (admin).** Created locally or via host environment, no registration endpoint for
  the owner itself.
  `npm --prefix server run owner:create` reads `OWNER_USERNAME` / `OWNER_PASSWORD` / optional
  `OWNER_DISPLAY_NAME` from the environment (ignored `server/.env`, `server/.env.production`, or host
  variables), normalises the username (trimmed, NFKC, lower-case), hashes the password with `bcrypt`
  (cost 12), creates the owner only if that normalised username does not exist, never logs the password,
  and requires `-- --force` to reset the password/display name for the same username. Changing the env
  username does not rename an existing owner document; keep exactly one owner and back up before changes.
  Sign-in validates against the database owner document and normalises the submitted username; the admin
  login username placeholder (for example `Suman`) is only a UI hint, never validation or a secret.
  `GET /api/auth/me` returns the owner's `displayName`.
- **Optional registered learners.** Anyone can browse without an account. `POST /api/auth/register`
  creates a `users` document (username 3–60, password 8–72, optional `displayName` ≤ 80), signs the
  browser in immediately (`201` + the same `lms_session` cookie) and gives that learner persistent
  server-side storage for their private study data. Owner normalised usernames are blocked at
  registration (`409 USERNAME_TAKEN`), so the admin can never be shadow-registered. Sign-up is rate-limited
  to 10 attempts / hour / IP, counted **before** validation (a successful sign-up also counts and is
  never cleared), which bounds enumeration attempts against the username-uniqueness check.
- **Anonymous viewers.** No account, no server storage: notes live in `sessionStorage` (gone when the
  browser session ends) and checkbox progress lives in the signed `lms_guest` cookie. Nothing about a
  viewer is written to `users`, `studystates` or `noteboards`.
- **Session = JWT in an HttpOnly cookie.**
  | Attribute | Value | Reason |
  | --- | --- | --- |
  | name | `lms_session` | fixed, easy to clear |
  | `HttpOnly` | true | blocks `document.cookie` theft via XSS |
  | `SameSite` | `Lax` | CSRF defence; same-site Vite → API is cross-origin but same-site on localhost |
  | `Path` | `/` | sent to `/api/*` |
  | `Secure` | false on `http://127.0.0.1`, true if `NODE_ENV=production` + HTTPS | local HTTP |
  | `Max-Age` | `SESSION_TTL_HOURS * 3600` (12 h default) | expiring session |
- **JWT claims:** `sub` (account id), `kind` (`"owner"` or `"user"`), `sv` (account `sessionVersion`), `iat`, `exp`,
  `iss: "learn-with-suman"`. Signed with `JWT_SECRET`
  (at least 32 characters required; 48 random bytes / hex recommended). Tokens minted before the learner
  feature (no `kind`) are treated as owner sessions; missing `sv` is treated as 0 for legacy tokens. Every
  protected request re-reads the account and rejects `sv !== account.sessionVersion ?? 0`, so password
  change/session revoke invalidate all other cookies. The secret exists only in ignored env files or the
  hosting dashboard's secret environment store, never in Git or `VITE_*`.
- **No refresh tokens, no local storage, no tokens in URLs.** The browser holds an opaque cookie.

## 2. Endpoints

| Method | Path | Auth | Behaviour |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | public, rate-limited | `{username,password}` → owner first, then registered learner; sets cookie, returns `{account, owner}` or `{account, user}`; wrong credentials → `401` with the **same generic message for both account kinds**; same timing for unknown user (dummy hash compare) |
| POST | `/api/auth/register` | public, rate-limited | `{username,password,displayName?}` → creates a learner, sets cookie, `201 {account, user}`; owner username → `409 USERNAME_TAKEN` (`details.fields.username`); weak/overlong input → `400 VALIDATION_ERROR`; 10 attempts / hour / IP → `429 TOO_MANY_ATTEMPTS` + `Retry-After` |
| GET | `/api/auth/me` | cookie | `{account: {kind, id, username, displayName, lastLoginAt, hasAvatar, avatarVersion}, owner: {…}}` or `{account, user: {…}}`; or `401 UNAUTHORIZED`/`SESSION_EXPIRED` |
| POST | `/api/auth/logout` | cookie | clears cookie, `204` |
| `/api/account/*` | account endpoints | owner or learner cookie, account binding header | Private profile/preferences/avatar/stats/export and rate-limited password/session revoke; see §17 and [API docs](api.md) |

Failed **login** attempts are limited to 10 per 15 minutes per IP by a small in-memory limiter
(`server/src/middleware/loginRateLimit.js`; no extra dependency). Only `401` credential failures consume
the quota; a successful sign-in clears the counter for that IP, and blocked requests return
`429 TOO_MANY_ATTEMPTS` with a `Retry-After` header. Registration uses its own in-memory limiter
(`server/src/middleware/signupRateLimit.js`, 10 / hour / IP) that counts every attempt including
successful ones and is never cleared by success.

## 3. Authorization

- `requireOwner` middleware: reads cookie → verifies JWT → rejects guest-role tokens, **`kind: "user"`
  tokens** and malformed owner subjects → loads owner → checks `sv === owner.sessionVersion ?? 0` → enforces
  `X-LWS-Account` binding → attaches `req.owner`. Missing, expired, malformed, guest, learner, unknown-owner
  or stale-session tokens all return `401 UNAUTHORIZED` (expired token uses `SESSION_EXPIRED`); a mismatched
  account header returns `409 ACCOUNT_CHANGED`. No route is "soft" protected.
- `requireAccount` middleware: owner **or** registered learner. Verifies the JWT, requires `kind` to be
  `"owner"` or `"user"` (legacy kindless tokens are owner), loads the matching `Owner`/`User`, checks
  `sv === sessionVersion ?? 0`, enforces `X-LWS-Account` binding, then sets
  `req.account = { kind, id, doc }` plus `req.owner` (owner sessions) or `req.user` (learner sessions).
  Applied to: `/api/study/favorites`, `/api/study/revision`, `.../favorite`, `.../note`, `.../revision`
  (question and file-article variants), `/api/study/boards/:kind/:topicId`, `/api/auth/me` and every
  `/api/account/*` route.
- `requireLearner` middleware resolves checkbox progress: an owner or learner cookie wins when present;
  otherwise a signed `lms_guest` token is accepted for the checkbox-only routes (`GET /api/study/progress`,
  `PUT /api/study/progress/bulk`, question/file state and `/progress` writes). Account sessions get
  `req.account` / `req.learner = { kind, id }`. Missing, expired, tampered
  or wrong-role guest tokens return `401` (`UNAUTHORIZED` or `SESSION_EXPIRED`) and clear the bad cookie.
  `POST /api/study/guest/session` is the only public bootstrap; it mints/reuses a random `guest_<uuid>` id
  in an HttpOnly `SameSite=Lax` cookie (365-day default via `GUEST_SESSION_DAYS`).
- Applied `requireOwner` (unchanged surface): every database content write (`POST/PATCH/DELETE` on
  skills, modules and questions), `/api/admin/*` (including `/api/admin/system`, `/api/admin/guests`,
  `/api/admin/users*` and guest reset), all `/api/backup/*`
  (including `GET /api/backup/export` and `POST .../validate`), `/api/import/*`,
  `/api/content/owner`, `/api/content/owner/:id` and `/api/content/report`. The admin studio therefore
  shows exactly what the owner sees — plus the registered learners' stored data — and learners can never
  reach it.
- Public reads (skills, modules, questions, search, prompts, exports, published `/api/content` and
  `/api/content/:id`) stay unauthenticated by design. File courses have no generic HTTP file-write route;
  they are authored on disk and published through the registry.
- **Anonymous visitors can only access checkbox progress** for database questions and file articles. Their
  rows live in `gueststudystates` and `guestcontentstudystates`, keyed by the anonymous `guestId` and
  storing only `done`; account `studystates` and `contentstudystates` are never mixed with guest rows.
  Notes, favourites, revision results, note boards, admin routes and backups require a registered account
  and return `401` for guests. The owner can review anonymous guest progress and reset it from
  `/admin/learners` via `/api/admin/guests`, and review each registered learner's full stored data via
  `/api/admin/users`. Owner backup export/restore keeps its existing schema, includes the owner's own
  note boards and never exports or overwrites guest rows or other `users` accounts' private state. Public
  content reads exclude pending/draft file articles and references are not counted in progress/revision.

## 4. CSRF and origin checks

- Both `lms_session` and `lms_guest` are `HttpOnly`, `SameSite=Lax` cookies, so cross-site form posts do
  not carry them. The same rule means the UI and API must be same-site in production: Vercel proxies
  `/api/*` to Render (`client/vercel.json`) and `resolveApiBaseUrl` uses `/api` on HTTPS pages. A
  cross-site API origin would never receive the cookies on XHR. Guest bootstrap and checkbox writes pass
  through the same trusted-origin check; a guest token placed in `lms_session` is rejected by
  `requireOwner` and `requireLearner`.
- `requireTrustedOrigin` additionally rejects non-GET requests whose `Origin`/`Referer` is not in
  `ALLOWED_ORIGINS` (`403 FORBIDDEN_ORIGIN`). Requests with no `Origin` header from a local tool are
  allowed only when `NODE_ENV !== "production"`.
- CORS uses an explicit allow-list, `credentials: true`, and a fixed method list — never `*`.

## 5. Content security (pasted HTML)

Two layers, both required:

1. **Server sanitisation** (`services/answerSanitizer.js`, implemented in Phase 3) using a strict
   allow-list: tags `p, br, h1–h4, strong, b, em, i, u, s, del, ul, ol, li, blockquote, hr, a, code, pre,
   table, thead, tbody, tfoot, tr, th, td, img`; per-tag attributes only (`a[href,title,target,rel]`,
   `img[src,alt,title,width,height]`, `code/pre[class]`, `th/td[colspan,rowspan,scope]`, `ol[start]`);
   URL schemes `http`, `https`, `mailto` and relative paths, plus `data:` for images only. `<script>`,
   `<style>`, `<iframe>`, `<object>`, `<embed>`, form controls, event handlers (`on*`) and `javascript:`
   are discarded. `<code>` keeps at most one `language-*` class. External links get
   `target="_blank" rel="noopener noreferrer nofollow"`. Sanitisation happens on **write**, so stored data
   is clean, and a blank answer after sanitisation is rejected (`400 VALIDATION_ERROR`).
2. **Render-time sanitisation** with DOMPurify in `AnswerRenderer`, using its own allow-list. This protects
   legacy or imported content that predates a sanitiser change.

Code blocks keep whitespace exactly: `<pre>` content is never re-indented, and the Copy button reads
`textContent`, not rendered HTML.

## 6. Transport and binding

- `app.listen(PORT, HOST)` with `HOST=127.0.0.1`. Vite `server.host = '127.0.0.1'`. Nothing is reachable
  from the LAN unless the owner deliberately changes `HOST` — documented as "do not do this without
  HTTPS + a strong password".
- `helmet` sets `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`,
  `Cross-Origin-Resource-Policy`. CSP is enabled in production builds only, because Vite dev needs inline
  styles/websockets.
- Hosted production terminates HTTPS at Render/Vercel (or nginx in the container stack); cookies keep
  `Secure` and `SameSite=Lax`, and `TRUST_PROXY=1` lets Express see the real client IP behind the proxy.
  Allowed origins must be the exact deployed origin(s), with no wildcard.

## 7. Secrets handling

- `.gitignore` excludes `.env`, `.env.production`, `.env.*` (except example files), `server/backups/`,
  `*.log`, `dist/`, `node_modules/`. Only ignored `.env` / `.env.production` files or the host dashboard
  store real values.
- Example files (`server/.env.example`, `server/.env.production.example`, client examples) must contain
  placeholders only and are reviewed before commits. A real MongoDB Atlas URI was previously committed in
  the tracked production example; it has been removed from the working tree at the tip, but it still exists
  in Git history (commit `80adeb8`). **Treat that credential as compromised: rotate the Atlas database user
  password and allow-list, and remove/rotate any other credential ever exposed.** Removing text from the
  tip does not erase history. Never copy the old URI or credentials into docs, chat or reports.
- No secret is ever placed in `VITE_*` (those are public by definition).
- `JWT_SECRET` generation:
  `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
- Rotating `JWT_SECRET` invalidates all sessions — content is untouched. Rotate `OWNER_PASSWORD` with
  `owner:create -- --force` for the same username after backing up the owner document; keep dashboard
  `OWNER_*` values in sync for future `owner:create` runs.
- The owner content backup excludes `owners`, `users`, `passwordHash`, `JWT_SECRET`, cookie values, any
  token, account preferences, avatar bytes, anonymous guest progress and other registered users' rows. It
  contains content, the owner's database study state, optional file-article `contentStudyStates` and
  optional sticky/side `noteBoards`; protect backup files accordingly. Restore only replaces the owner's
  private state and leaves learners' own rows untouched. A full `mongodump` includes all collections
  (credentials/preferences/avatars), so it needs equivalent protection. Personal export
  (`GET /api/account/export`) covers only the requesting account's profile/preferences/study rows/boards
  and never credentials, tokens or avatar bytes.

## 8. Error and log hygiene

- Clients receive stable codes and short messages. Stack traces, Mongo error text and collection names stay
  server-side.
- Login failures are logged as `{event:"login.failed", ip, usernameAttemptedLength}` — never the password.
- No request body logging for `/api/auth/*` or `/api/study/*`.

## 9. Session UX rules

- `401` on a protected request → `client/src/api/client.js` dispatches `lms:unauthorized`, `AuthContext` drops
  the account state, and `RequireOwner`/`RequireAccount` redirect to `/admin/login` or `/login`. A
  `409 ACCOUNT_CHANGED` response dispatches `lms:account-changed`, prompting `AuthContext` to clear stale
  state and re-check the current session. The editor keeps its own unsaved text only while the component
  is mounted, so a session expiring mid-save loses changes that were never saved. The `beforeunload` guard
  covers reload/close but not this redirect. Profile forms use `useUnsavedChanges` (link interception and
  `beforeunload`), and unsynchronized preference drafts are kept in per-tab `sessionStorage` until saved or
  explicitly discarded; sign-out confirms when dirty drafts exist.
- Signed-out visitors get a guest session automatically through `StudyContext` (`POST /api/study/guest/session`).
  If a guest checkbox request returns `401`, the provider drops the stale guest id and bootstraps a fresh
  anonymous browser session; owner-only controls stay hidden because `signedIn` is true only for a
  registered account (owner or learner). The sidebar hides the Admin studio entry for learners.
- A session expiring, a closed browser or an exhausted AI-agent token budget never deletes content: only
  explicit owner deletes do. Signing in again and re-pasting is the recovery path; content that reached
  MongoDB before the expiry is safe.

## 10. Dependency and data hygiene

- `npm audit` reviewed at Phase 14; fixes must not break the lockfile contract.
- No telemetry, no external CDNs, no remote fonts.
- Uploads (Phase 1–13 images in answers, plus private profile avatars) are size-limited and
  type-checked. Avatar uploads are restricted to raster PNG/JPEG/WebP, ≤ 2 MB and ≤ 4096×4096 px,
  signature/container-validated server-side (SVG/HTML/animated WebP rejected); the client also decodes and
  re-encodes to a max 512 px PNG to strip metadata. Binary responses are private/no-store with `nosniff`
  and a restrictive CSP.
- Client syntax highlighting (`highlight.js`) is lazy-loaded, local and escapes source text; Copy reads
  original text, and light/dark theme tests guard tokens/hygiene. No telemetry, CDN or AI provider was
  added.

## 11. Phase 1 security status

- No authentication yet because **no writes exist**. There is nothing to protect against unauthenticated
  modification.
- Public reads expose only lesson content: `answer` HTML, titles, tags, order, timestamps. `studystates`
  (notes, progress, favourites) is never joined into public responses.
- `helmet`, CORS allow-list, body-size limit, sanitised-at-render output and loopback binding are active.

## 12. Phase 2 security status (implemented)

What is live now:

| Control | Implementation |
| --- | --- |
| Password storage | bcrypt, cost 12, `passwordHash` has `select: false` |
| Session token | HS256 JWT, 12 h, `iss` checked on verify, secret ≥ 32 chars required |
| Cookie | `lms_session` for the owner and `lms_guest` for anonymous checkbox progress; both `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` in production |
| "Remember me" | none — every session expires |
| Owner re-check | the owner row is re-read on each request; deleting it kills live sessions |
| Login rate limit | 10 failed attempts / 15 min / IP, cleared on success, in-memory, `429 TOO_MANY_ATTEMPTS` + `Retry-After` |
| User enumeration | unknown user and wrong password return the same message and do similar bcrypt work |
| CSRF layer 1 | `SameSite=Lax` |
| CSRF layer 2 | `requireTrustedOrigin` on every non-GET/HEAD/OPTIONS request with an `Origin` header |
| CSRF layer 3 | CORS allow-list rejects unknown origins before routing |
| Logout | server-side cookie clear, `204` |
| Error leakage | `401` bodies never say whether the username exists; no stack traces in responses |
| Config failure | missing/short `JWT_SECRET` → reads still work, sign-in returns `503 AUTH_NOT_CONFIGURED` |
| Owner identity | single `owners` document with normalised unique `username`, cost-12 bcrypt `passwordHash` (`select:false`) and optional `displayName` from `OWNER_DISPLAY_NAME`; no public registration/rename endpoint |

Known limits, deliberately accepted for a single-owner loopback app:

- The rate-limit counter lives in process memory; restarting the API clears it.
- No HTTPS locally, so `Secure` stays off until `NODE_ENV=production` behind TLS.
- No refresh tokens, no multi-device session list and no password reset by email (the owner local script
  resets it; signed-in accounts can change password or revoke other sessions from Settings with the
  current password).
- Logout clears the cookie client/server rather than incrementing `sessionVersion`; password change and
  session revoke increment it and invalidate other copies. A stolen live token remains valid until its
  12 h expiry unless the account changes/revokes its password. `sessionVersion` checking protects against
  reuse after those actions.
- `sessionVersion` checking relies on the custom `X-LWS-Account` header for cross-tab/account-switch
  binding; the header is a conflict detector only, never an authentication factor.

Tests covering this: `server/tests/auth.phase2.test.js` (15 tests) — cookie flags, generic errors,
origin rejection, rate limiting (including successful sign-ins clearing the failure quota), expiry,
forged signature, deleted owner, protected admin route. The owner display-name/username flow was also
verified locally and against production with `/api/auth/login` + `/api/auth/me` on 2026-12-19 without
recording credentials; the `owner:create` no-op behavior for an existing username was verified, and the
full current server suite passes **282 tests / 58 suites** (current tree with complete courses and account settings).

## 13. Phase 3 security status (implemented)

| Control | Implementation |
| --- | --- |
| Write authentication | every content write is behind `requireOwner`; anonymous calls return `401` and change nothing (tested for all 12 write routes) |
| Write authorisation scope | only the owner session can create/edit/delete; public reads remain open |
| Input validation | server-side before Mongoose: required/trimmed text, maximum lengths, module type enum, tag cap, non-empty PATCH |
| Duplicate protection | explicit normalised duplicate check plus the unique indexes (`409 DUPLICATE`, field message) |
| Delete safety | `409 HAS_CHILDREN` with real counts; the UI disables child deletes while counts are known, confirms first, and questions require typing the exact title; stale child races close the dialog, show the server message and refresh counts |
| Referential integrity | unknown parent → `404`; the client cannot save an orphan |
| HTML sanitisation | `sanitize-html` allow-list on every save (see §5); scripts/handlers/iframes/`javascript:` removed |
| Stored-XSS defence in depth | DOMPurify again at render; the editor also sanitises Markdown before insertion |
| Reorder integrity | the payload must be exactly the current sibling set (`400 INVALID_ORDER`) |
| Study-data cascade | deleting a question removes only its own `studystates`, `gueststudystates` and `noteboards` rows |
| Secret hygiene | no new secrets; `sanitize-html`, TipTap and `marked` are local dependencies, no CDN |

Tests covering this: `server/tests/crud.phase3.test.js` (21 tests) — write-surface 401s, CRUD, duplicates,
`HAS_CHILDREN`, reorder set validation, hostile-HTML sanitisation, blank/overlong answers, tag
normalisation, cascade delete, and public reads after writes.

## 14. Phase 4 search exposure (implemented)

Search is intentionally public, like every other learner read:

| Control | Implementation |
| --- | --- |
| Read only | `GET /api/search` has no write path and requires no session |
| Input bounds | `q` trimmed and capped at 200 characters; repeated parameters rejected |
| Injection safety | the Mongo prefilter regex is escaped; no user text is evaluated as a pattern |
| Output safety | responses contain plain-text snippets only — never the stored answer HTML; published file-article results use `source`/`href` and never expose private notes |
| Scope | database filters are object ids; unknown parents return `404`, malformed ids `400`; file results are published-only (references may appear, pending/draft never do) |
| Data isolation | owner study data (`studystates`, `contentstudystates`) is not read for search snippets |
| Existing controls | loopback/proxy binding, CORS allow-list and the global JSON/body limits still apply |

Tests covering this: `server/tests/search.phase4.test.js` (18 tests), including no-answer-HTML and
markup-name checks, plus `contentStudy.phase17.test.js` for merged search/study behavior.

## 15. Post-14 extensions (implemented; manual browser QA pending)

| Area | Control / status |
| --- | --- |
| Hybrid file courses | Java, HTML and CSS course content lives under `server/content/courses/` with no public write route; `/api/content` and `/api/content/:id` return published items only (all 8 CSS phases are public, with no pending CSS lessons), while `/api/content/owner*` and `/api/content/report` require `requireOwner` and remain available for future unpublished additions or diagnostics. Validation currently reports **1519 entities / 0 errors** (1270 published learning articles, 112 Java references, 0 pending CSS lessons). |
| Content study state | `ContentStudyState`/`contentstudystates` is keyed by `(ownerId, contentId)`, has unique index and owner-only field-scoped routes for published `file:` articles only. Merged progress/favorites/revision/search expose `source`/`href` and owner-scoped rollups; notes are never public. |
| Backup/restore | Owner-only `/api/backup/*`; optional `contentStudyStates` and `noteBoards` in export/validate/restore preserve older backups, restore only owner-private state, and never export `owners`/hashes/tokens or learners' rows. Safety snapshot is written before restore. |
| Admin system status | `/api/admin/system` is owner-only and returns runtime/database/content summary; `/admin/api` is guarded by `RequireOwner`; no secrets are returned. |
| Theme/highlighting | Five-layer token system with frozen light snapshot, centralized `--dc-*`/`--dk-*` primitives and independent `--bg-*` background primitives, `--pg*`-only page blocks (25 identities), no hardcoded colour literals in JS/JSX, no new `!important`, Tailwind `<alpha-value>` preserved, `lms-theme` pre-paint script/key (`light`/`dark`/`system`) preserved. Client suite **67/67** passes (palette/contrast/background/hygiene/preferences/highlighting/theme storage/pages/request pool). |
| Verification limits | Playwright + axe + Lighthouse now run against Chromium/local Chrome: the responsive matrix passes at 320–3840 px in both themes and lab CLS is 0.000. Physical devices, Firefox/WebKit, screen readers, mobile keyboards/safe areas and the older B19–B49 manual walkthroughs remain unverified. Report automated tests separately from real-device checks. |

Tests covering the post-14 work: `contentStudy.phase17.test.js` (6), `adminSystem.test.js` (2),
`content.phase16.test.js` and related content/Java/registry suites, plus the client suites in
`client/tests/` (56 tests in the current tree).

## 16. Registered learner accounts (implemented)

Optional sign-up: browsing never requires an account, and the owner sees everything a learner sees plus
their stored data in the admin studio.

| Control | Implementation |
| --- | --- |
| Password storage | same bcrypt cost-12 `passwordHash` with `select: false`, in the separate `users` collection |
| Username rules | 3–60 chars after trim/NFKC/lower-case normalisation, unique across `owners` **and** `users`; owner names are rejected at registration (`409 USERNAME_TAKEN`), so the single owner document can never be shadow-created |
| Password rules | 8–72 chars (bcrypt truncation bound), validated server-side; `displayName` ≤ 80 |
| Session | identical `lms_session` HttpOnly cookie; JWT gains `kind: "owner" \| "user"`; legacy kindless tokens remain owner sessions |
| Generic 401 | unknown username and wrong password return the same message **and** the same bcrypt work for both account kinds — no enumeration of owner vs learner vs nonexistent |
| Sign-up rate limit | 10 attempts / hour / IP, counted before validation, success also counts, never cleared; `429 TOO_MANY_ATTEMPTS` + `Retry-After`; test helper `resetSignupAttempts()` |
| Login rate limit | unchanged: 10 failed attempts / 15 min / IP, cleared on success |
| Data isolation | learners only ever read/write their own rows (`req.account.id`); `requireOwner` rejects `kind: "user"` tokens on every admin/backup/content-write route; another learner's data is `404`/empty, never leaked |
| Admin review | `GET /api/admin/users` + `GET /api/admin/users/:userId/study` are owner-only and list registered learners only (the owner is excluded); notes are returned there because the admin is the data owner's operator |
| Client storage | viewers keep notes in `sessionStorage` only (seeded from legacy `localStorage` keys, never writing back); accounts migrate an existing session note into the server once when the server copy is empty, then autosave server-side |
| UI gating | sidebar shows **Sign in** when signed out, the account name + **Sign out** when signed in, and hides **Admin studio** for learners; `/login` is a public page, `/admin/login` stays for the owner |

Known limits, deliberately accepted: no password reset flow for learners (delete/recreate is not exposed
either — accounts are review-only in the admin UI), no email verification, in-memory rate-limit counters
cleared by a restart, and no per-user account deletion endpoint.

Tests covering this: `server/tests/userAccounts.test.js` (registration/login/me, rate limit, username
rules), `server/tests/userStudy.test.js` (learner study data + isolation + owner-visibility),
`server/tests/noteBoards.test.js` (board validation and persistence) and
`server/tests/adminUsers.test.js` (owner-only listing and per-user study detail), plus the updated
client suite (56 tests) and Playwright workflow/note suites.

## 17. Account profile, preferences, avatar and session security (implemented 2026-12-26)

| Control | Implementation |
| --- | --- |
| Ownership | `/api/account/*` mounts `requireAccount` first; every query/write uses `req.account.kind`/`id` from the verified session, never an id in the body/query. Guests are rejected. |
| Cross-tab/account binding | Client sends `X-LWS-Account: <kind>:<id>` on protected requests. Server rejects any mismatch with `409 ACCOUNT_CHANGED` before reading/writing; `/auth/me` omits it to discover the session. This is a conflict guard, not authentication. |
| Private responses | All `/api/account/*` responses set `Cache-Control: private, no-store`; avatar adds `nosniff`, `Content-Security-Policy: default-src 'none'`, inline disposition; personal export `Cache-Control: no-store`. |
| Profile validation | Allow-listed string fields only; trim and max lengths (displayName 80, fullName 100, bio 1000, location 100, education/profession 160, URLs 300). Text URLs must be public `http(s)` without credentials; GitHub host `github.com`; LinkedIn host `linkedin.com`/`www.linkedin.com`. Unknown keys/non-strings rejected with `400 VALIDATION_ERROR`. |
| Preferences | Shared `shared/preferences.js` validator rejects unknown keys/enum values/raw CSS, bounds numeric sliders, and forbids learners from changing owner-only `adminWorkspace` preferences (`403 FORBIDDEN`). Server stores validated documents per account with optimistic `revision`; stale writes return `409 PREFERENCE_CONFLICT` and never overwrite. |
| Avatar | Raw `image/png|jpeg|webp` only, 2 MB body limit (`413`), server container/signature/dimension checks (`400 INVALID_AVATAR`), SVG/HTML/animated WebP rejected, stored in separate `accountavatars` collection with unique account index and `bytes` excluded by default. Client decodes/re-encodes to max 512 px PNG and revokes blob URLs. |
| Password change | Requires current password (`400 INCORRECT_PASSWORD`), new password 8+ chars and ≤ 72 UTF-8 bytes and different, bcrypt cost 12, compare-and-swap on old hash (`409 ACCOUNT_CHANGED` on race), increments `sessionVersion`, reissues cookie for current session and invalidates other sessions. |
| Session revoke | Requires current password, increments `sessionVersion`, reissues current cookie, invalidates other sessions. No invented device/location inventory. |
| Sensitive rate limit | `PATCH /password`, `POST /sessions/revoke`, avatar `PUT`/`DELETE` share an in-memory per-account limit of 15 requests / 15 minutes; overflow → `429 RATE_LIMITED`. Restart clears counters, like login limits. |
| Personal export | Returns only the requesting account's profile, preferences, question/file study rows and note boards; never password hashes, tokens or avatar bytes. Owner content backup includes the owner's own study rows/boards but still excludes credentials/preferences/avatars/guest rows and learner state. |
| Client isolation | Account/device preference caches are namespaced by identity (`lws-preferences:v1:<kind>:<id>` / `device`), dirty drafts per-tab in `sessionStorage`, account switch/sign-out clears caches, dirty remote loads require explicit keep-local/load-server resolution. Legacy picker keys are read without deleting originals. |
| Admin variant | `/admin/profile` and `/admin/settings/:section?` sit behind `RequireOwner` + `requireOwner`; learner-only routes use `RequireAccount`. Screens share UI but server identity/role checks remain authoritative. |

Tests covering this: `server/tests/accountSettings.test.js` (profile/preferences/avatar/password/session/export/conflicts;
full server suite currently **282 tests / 58 suites**), client `backgroundPalette.test.js`,
`preferences.test.js`, `themeStorage.test.js`, and Playwright `account-settings.spec.js` (9 tests) plus
`background-contrast.spec.js` (1 test). The full Chromium suite passed **83/83** in one clean run
(22.0 min) against `lms_browser_test`; physical devices, Firefox/WebKit, screen readers and deployment
QA remain unverified.

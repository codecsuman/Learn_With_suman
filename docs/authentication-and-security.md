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
  registration (`409 DUPLICATE`), so the admin can never be shadow-registered. Sign-up is rate-limited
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
- **JWT claims:** `sub` (account id), `kind` (`"owner"` or `"user"`), `iat`, `exp`,
  `iss: "learn-with-suman"`. Signed with `JWT_SECRET`
  (at least 32 characters required; 48 random bytes / hex recommended). Tokens minted before the learner
  feature (no `kind`) are treated as owner sessions. The secret exists only in ignored
  env files or the hosting dashboard's secret environment store, never in Git or `VITE_*`.
- **No refresh tokens, no local storage, no tokens in URLs.** The browser holds an opaque cookie.

## 2. Endpoints

| Method | Path | Auth | Behaviour |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | public, rate-limited | `{username,password}` → owner first, then registered learner; sets cookie, returns `{account, owner}` or `{account, user}`; wrong credentials → `401` with the **same generic message for both account kinds**; same timing for unknown user (dummy hash compare) |
| POST | `/api/auth/register` | public, rate-limited | `{username,password,displayName?}` → creates a learner, sets cookie, `201 {account, user}`; owner username → `409 DUPLICATE` (`details.fields.username`); weak/overlong input → `400 VALIDATION_ERROR`; 10 attempts / hour / IP → `429 TOO_MANY_ATTEMPTS` + `Retry-After` |
| GET | `/api/auth/me` | cookie | `{account: {kind, id, username, displayName, lastLoginAt}, owner: {…}}` or `{account, user: {…}}`; or `401 UNAUTHORIZED` |
| POST | `/api/auth/logout` | cookie | clears cookie, `204` |

Failed **login** attempts are limited to 10 per 15 minutes per IP by a small in-memory limiter
(`server/src/middleware/loginRateLimit.js`; no extra dependency). Only `401` credential failures consume
the quota; a successful sign-in clears the counter for that IP, and blocked requests return
`429 TOO_MANY_ATTEMPTS` with a `Retry-After` header. Registration uses its own in-memory limiter
(`server/src/middleware/signupRateLimit.js`, 10 / hour / IP) that counts every attempt including
successful ones and is never cleared by success.

## 3. Authorization

- `requireOwner` middleware: reads cookie → verifies JWT → rejects guest-role tokens, **`kind: "user"`
  tokens** and malformed owner subjects → loads owner → attaches `req.owner`. Missing, expired, malformed,
  guest, learner or unknown-owner tokens all return `401 UNAUTHORIZED` (expired token uses
  `SESSION_EXPIRED`). No route is "soft" protected.
- `requireAccount` middleware: owner **or** registered learner. Sets
  `req.account = { kind, id, doc }` plus `req.owner` (owner sessions) or `req.user` (learner sessions).
  Applied to: `/api/study/favorites`, `/api/study/revision`, `.../favorite`, `.../note`, `.../revision`
  (question and file-article variants) and `/api/study/boards/:kind/:topicId`.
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
  `/api/admin/users`. Owner backup export/restore keeps its existing schema and does not export guest
  rows or `users` accounts. Public content reads exclude pending/draft file articles and references are
  not counted in progress/revision.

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
- Backups exclude `owners`, `users`, `passwordHash`, `JWT_SECRET`, cookie values, any token and anonymous
  guest progress. They contain content, account database study state and optional file-article
  `contentStudyStates`; protect backup files accordingly.

## 8. Error and log hygiene

- Clients receive stable codes and short messages. Stack traces, Mongo error text and collection names stay
  server-side.
- Login failures are logged as `{event:"login.failed", ip, usernameAttemptedLength}` — never the password.
- No request body logging for `/api/auth/*` or `/api/study/*`.

## 9. Session UX rules

- `401` on an admin request → `client/src/api/client.js` dispatches `lms:unauthorized`, `AuthContext` drops
  the owner state, and `RequireOwner` sends the UI to `/admin/login`. The editor keeps its own unsaved text
  only while the component is mounted, so a session expiring mid-save loses changes that were never saved.
  The `beforeunload` guard covers reload/close but not this redirect.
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
- Uploads (none in Phase 1–13 beyond images in answers) are size-limited and type-checked.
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
- No refresh tokens, no multi-device session list, no password reset by email (the local script resets it).
- The JWT is not revoked on logout server-side; the cookie is cleared, and the 12 h expiry bounds the risk.
  A stolen token would stay valid until expiry — acceptable on a single local machine.

Tests covering this: `server/tests/auth.phase2.test.js` (15 tests) — cookie flags, generic errors,
origin rejection, rate limiting (including successful sign-ins clearing the failure quota), expiry,
forged signature, deleted owner, protected admin route. The owner display-name/username flow was also
verified locally and against production with `/api/auth/login` + `/api/auth/me` on 2026-12-19 without
recording credentials; the `owner:create` no-op behavior for an existing username was verified, and the
full current server suite passes **242 tests / 54 suites**.

## 13. Phase 3 security status (implemented)

| Control | Implementation |
| --- | --- |
| Write authentication | every content write is behind `requireOwner`; anonymous calls return `401` and change nothing (tested for all 12 write routes) |
| Write authorisation scope | only the owner session can create/edit/delete; public reads remain open |
| Input validation | server-side before Mongoose: required/trimmed text, maximum lengths, module type enum, tag cap, non-empty PATCH |
| Duplicate protection | explicit normalised duplicate check plus the unique indexes (`409 DUPLICATE`, field message) |
| Delete safety | `409 HAS_CHILDREN` with real counts; the UI confirms first and questions require typing the exact title |
| Referential integrity | unknown parent → `404`; the client cannot save an orphan |
| HTML sanitisation | `sanitize-html` allow-list on every save (see §5); scripts/handlers/iframes/`javascript:` removed |
| Stored-XSS defence in depth | DOMPurify again at render; the editor also sanitises Markdown before insertion |
| Reorder integrity | the payload must be exactly the current sibling set (`400 INVALID_ORDER`) |
| Study-data cascade | deleting a question removes only its own `studystates` rows |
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
| Hybrid file courses | Java/DSA course content lives under `server/content/courses/` with no public write route; `/api/content` and `/api/content/:id` return published items only, while `/api/content/owner*` and `/api/content/report` require `requireOwner`. Validation currently reports **1384 entities / 0 errors** (1204 published learning articles, 112 references, 0 pending topics). |
| Content study state | `ContentStudyState`/`contentstudystates` is keyed by `(ownerId, contentId)`, has unique index and owner-only field-scoped routes for published `file:` articles only. Merged progress/favorites/revision/search expose `source`/`href` and owner-scoped rollups; notes are never public. |
| Backup/restore | Owner-only `/api/backup/*`; optional `contentStudyStates` in export/validate/restore preserves older backups and never exports `owners`/hashes/tokens. Safety snapshot is written before restore. |
| Admin system status | `/api/admin/system` is owner-only and returns runtime/database/content summary; `/admin/api` is guarded by `RequireOwner`; no secrets are returned. |
| Theme/highlighting | Five-layer token system with frozen light snapshot, centralized `--dc-*`/`--dk-*` primitives, `--pg*`-only page blocks, no hardcoded colour literals in JS/JSX, no new `!important`, Tailwind `<alpha-value>` preserved, `lms-theme` pre-paint script/key preserved. Client suite **38/38** passes (palette/contrast/hygiene/highlighting/theme storage/tree/request pool). |
| Verification limits | Playwright + axe + Lighthouse now run against Chromium/local Chrome: the responsive matrix passes at 320–3840 px in both themes and lab CLS is 0.000. Physical devices, Firefox/WebKit, screen readers, mobile keyboards/safe areas and the older B19–B49 manual walkthroughs remain unverified. Report automated tests separately from real-device checks. |

Tests covering the post-14 work: `contentStudy.phase17.test.js` (6), `adminSystem.test.js` (2),
`content.phase16.test.js` and related content/Java/registry suites, plus the 29 client tests in
`client/tests/`.

## 16. Registered learner accounts (implemented)

Optional sign-up: browsing never requires an account, and the owner sees everything a learner sees plus
their stored data in the admin studio.

| Control | Implementation |
| --- | --- |
| Password storage | same bcrypt cost-12 `passwordHash` with `select: false`, in the separate `users` collection |
| Username rules | 3–60 chars after trim/NFKC/lower-case normalisation, unique across `owners` **and** `users`; owner names are rejected at registration (`409 DUPLICATE`), so the single owner document can never be shadow-created |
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
client suite (47 tests) and Playwright workflow/note suites.

# Authentication and Security — Personal MERN LMS

Threat model: the app runs on one Windows machine, on loopback, for one owner. The realistic risks are
(a) accidental public exposure of the port, (b) another local user/process writing data, (c) malicious HTML
pasted from a chat, (d) losing content, (e) secrets leaking into Git. Security work targets those.

## 1. Authentication model (Phase 2)

- **One owner account.** Created locally, no registration endpoint.
  `npm --prefix server run owner:create` reads `OWNER_USERNAME` / `OWNER_PASSWORD` from `server/.env`,
  hashes with `bcrypt` (cost 12), upserts `owners`, and never logs the password.
- **Session = JWT in an HttpOnly cookie.**
  | Attribute | Value | Reason |
  | --- | --- | --- |
  | name | `lms_session` | fixed, easy to clear |
  | `HttpOnly` | true | blocks `document.cookie` theft via XSS |
  | `SameSite` | `Lax` | CSRF defence; same-site Vite → API is cross-origin but same-site on localhost |
  | `Path` | `/` | sent to `/api/*` |
  | `Secure` | false on `http://127.0.0.1`, true if `NODE_ENV=production` + HTTPS | local HTTP |
  | `Max-Age` | `SESSION_TTL_HOURS * 3600` (12 h default) | expiring session |
- **JWT claims:** `sub` (owner id), `iat`, `exp`, `iss: "learn-with-suman"`. Signed with `JWT_SECRET`
  (≥ 48 random bytes). Secret exists only in `server/.env`.
- **No refresh tokens, no local storage, no tokens in URLs.** The browser holds an opaque cookie.

## 2. Endpoints

| Method | Path | Auth | Behaviour |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | public, rate-limited | `{username,password}` → sets cookie, returns `{owner}`; wrong credentials → `401` generic message; same timing for unknown user (dummy hash compare) |
| GET | `/api/auth/me` | cookie | `{owner}` or `401 UNAUTHORIZED` |
| POST | `/api/auth/logout` | cookie | clears cookie, `204` |

Failed login attempts are limited to 10 per 15 minutes per IP by a small in-memory limiter
(`server/src/middleware/loginRateLimit.js`; no extra dependency). Only `401` credential failures consume
the quota; a successful sign-in clears the counter for that IP, and blocked requests return
`429 TOO_MANY_ATTEMPTS` with a `Retry-After` header.

## 3. Authorization

- `requireOwner` middleware: reads cookie → verifies JWT → loads owner → attaches `req.owner`. Missing,
  expired, malformed or unknown-owner tokens all return `401 UNAUTHORIZED`. No route is "soft" protected.
- Applied to: every content write (`POST/PATCH/DELETE` on skills, modules and questions), `/api/admin/*`,
  and all `/api/backup/*` (including `GET /api/backup/export` and `POST .../validate`), `/api/import/*` and
  `/api/study/*` routes.
- Public reads (skills, modules, questions, search, exports) stay unauthenticated by design.
- **Guests never receive** notes, favourites, progress or revision results. Those live in `studystates`
  and are only returned through owner-scoped queries.

## 4. CSRF and origin checks

- Cookie is `SameSite=Lax`, so cross-site form posts do not carry it.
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

## 7. Secrets handling

- `.gitignore` excludes `.env`, `.env.*` (except `.env.example`), `server/backups/`, `*.log`, `dist/`,
  `node_modules/`.
- No secret is ever placed in `VITE_*` (those are public by definition).
- `JWT_SECRET` generation:
  `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
- Rotating `JWT_SECRET` invalidates all sessions — content is untouched.
- Backups exclude `passwordHash`, `JWT_SECRET`, cookie values and any token.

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
- A session expiring, a closed browser or an exhausted AI-agent token budget never deletes content: only
  explicit owner deletes do. Signing in again and re-pasting is the recovery path; content that reached
  MongoDB before the expiry is safe.

## 10. Dependency and data hygiene

- `npm audit` reviewed at Phase 14; fixes must not break the lockfile contract.
- No telemetry, no external CDNs, no remote fonts.
- Uploads (none in Phase 1–13 beyond images in answers) are size-limited and type-checked.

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
| Cookie | `lms_session`, `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` in production |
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

Known limits, deliberately accepted for a single-owner loopback app:

- The rate-limit counter lives in process memory; restarting the API clears it.
- No HTTPS locally, so `Secure` stays off until `NODE_ENV=production` behind TLS.
- No refresh tokens, no multi-device session list, no password reset by email (the local script resets it).
- The JWT is not revoked on logout server-side; the cookie is cleared, and the 12 h expiry bounds the risk.
  A stolen token would stay valid until expiry — acceptable on a single local machine.

Tests covering this: `server/tests/auth.phase2.test.js` (15 tests) — cookie flags, generic errors,
origin rejection, rate limiting (including successful sign-ins clearing the failure quota), expiry,
forged signature, deleted owner, protected admin route.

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
| Output safety | responses contain plain-text snippets only — never the stored answer HTML |
| Scope | filters are object ids; unknown parents return `404`, malformed ids `400` |
| Data isolation | owner study data (`studystates`) is not queried by search |
| Existing controls | loopback binding, CORS allow-list and the global JSON/body limits still apply |

Tests covering this: `server/tests/search.phase4.test.js` (18 tests), including no-answer-HTML and
markup-name checks.

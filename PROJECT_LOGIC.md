# Project Logic

This document explains how **Learn With Suman** runs end to end: bootstrap and routing, theme selection, account preferences and backgrounds, login/registration/session handling, learner study logic, hybrid file/database content, admin operations, and the resizable reader layout.

It complements:

- [`THEME_AND_LAYOUT_README.md`](./THEME_AND_LAYOUT_README.md) — CSS layers, light/dark colours, page identities, background renderer and layout alignment.
- [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) — file/folder map.
- [`docs/architecture.md`](./docs/architecture.md), [`docs/database.md`](./docs/database.md), [`docs/api.md`](./docs/api.md), [`docs/authentication-and-security.md`](./docs/authentication-and-security.md) — detailed contracts.

> Note on naming: there is no `login.md` in this repository. The project's existing runtime/logic document is `PROJECT_LOGIC.md`, so the "login" (logic) request is handled here, including a full login/session section.

---

## 1. System at a glance

```text
Browser (React 18 + Vite SPA, client/)
   │  axios (withCredentials, baseURL resolved from VITE_API_URL or same-origin /api)
   ▼
Express API (server/, ESM, /api)
   ├── Middleware: security headers, CORS allow-list, trusted-origin check, cookies, JSON body,
   │               request id, auth guards, rate limits, error envelope
   ├── Routes → Controllers → Services → Mongoose models (MongoDB)
   └── contentRegistry + unifiedContentService → Markdown/JSON under server/content/courses/
```

- **MongoDB** stores owners, registered learners, account preferences/avatars, website-editable skills/modules/questions, per-account study state, guest checkbox state and note boards.
- **Shared ESM modules** in `shared/backgrounds.js` and `shared/preferences.js` are imported by both client and server for background identifiers/defaults and preference validation. `shared/backgrounds.js` holds identifiers only, never colours.
- **File-backed content** (Java course Markdown/JSON) lives under `server/content/courses/` and is merged into the same read model with permanent `file:<id>` ids.
- The app never calls an AI provider and never requires an external account.
- Public reads expose published content only; owner views include drafts/pending content.

---

## 2. Bootstrap and provider flow

### 2.1 HTML + pre-paint

1. `client/index.html` loads. The inline `<head>` script reads `localStorage["lms-theme"]`: explicit `light`/`dark` win; missing, `system` or invalid values resolve through `prefers-color-scheme`. It toggles `dark` on `<html>` and sets `color-scheme` before first paint.
2. `src/main.jsx` imports global CSS (`styles/index.css`), mounts React at `#root`, and wraps the app in `BrowserRouter`.
3. `App.jsx` composes providers outermost to innermost:

```text
ThemeProvider
└── AuthProvider
    └── PreferencesProvider
        └── StudyProvider
            └── SkillsProvider
                └── AppRoutes
```

### 2.2 Provider responsibilities

| Provider | State / effects |
| --- | --- |
| `ThemeProvider` | Selected `mode` (`light`/`dark`/`system`) from `lms-theme`; OS `prefers-color-scheme` listener resolves `theme` in System mode; syncs `.dark` + `style.colorScheme`; persists selected mode to `lms-theme`; emits `lms:theme-selected` on non-silent `setTheme`; exposes `{ theme, mode, resolvedTheme, setTheme, toggleTheme }`. |
| `AuthProvider` | `account`, `checking`, `error`. On mount calls `GET /api/auth/me` with `AbortController`; 401 is treated as "not signed in", not an error. Sets/removes the `X-LWS-Account: <kind>:<id>` default header used for cross-tab/account-switch binding. Listens for `lms:unauthorized` (clears account) and `lms:account-changed` (clears stale state and refreshes); syncs logout/session changes across tabs via storage events. Exposes `login`, `register`, `logout`, `refresh`, `owner`, `signedIn`, etc. |
| `PreferencesProvider` | Private account preferences (or device defaults when signed out). Loads from cache then `GET /api/account/preferences`; debounces `PATCH` 600 ms; tracks `loading/saved/saving/pending/conflict/error/device`, revision, retry and conflict resolution; applies theme silently, sets root `data-font-size`, reading, density, animations, `data-decorations` and `data-preferences-pending`; listens to `lms:theme-selected` and cross-tab storage events. |
| `StudyProvider` | Depends on `AuthProvider`. For signed-out visitors, calls `POST /api/study/guest/session` to obtain the signed `lms_guest` cookie. Loads progress for the current learner key (`owner:<id>`, `user:<id>` or `guest:<guestId>`), exposes checkbox/progress state, favorites/revision helpers, and a request pool for per-question study state. |
| `SkillsProvider` | One shared `GET /api/skills` request via `useApiResource`, consumed by the sidebar and pages; exposes `{ skills, data, error, loading, reload }`. |

### 2.3 API client

`client/src/api/client.js`:

- Resolves `VITE_API_URL` through `resolveApiBaseUrl` (loopback pages default to `http://127.0.0.1:5000/api`; HTTPS pages use same-origin `/api` so the `SameSite=Lax` cookie can travel; `vercel.json` provides the proxy/rewrite).
- Axios instance: 15 s timeout, `Accept: application/json`, `withCredentials: true`.
- Normal error into `ApiError { message, status, code, details }`, with friendly messages for timeouts and unreachable API.
- `AuthContext` sets `api.defaults.headers.common['X-LWS-Account'] = '<kind>:<id>'` for signed-in accounts and removes it when signed out. Protected account requests send this header; account routes and `requireAccount`/`requireOwner` reject a mismatched value with `409 ACCOUNT_CHANGED` so stale writes from another tab/account cannot land on the new session.
- On a 401 from a protected call (anything other than `/auth/login`, `/auth/me`, `/study/guest/session`), dispatches `lms:unauthorized` so `AuthProvider` drops the account. `StudyProvider` then starts guest mode. On `409 ACCOUNT_CHANGED`, dispatches `lms:account-changed` so `AuthProvider` re-checks the session and clears stale local state.

---

## 3. Routing, shells and page identities

### 3.1 Route table (`client/src/routes/AppRoutes.jsx`)

- **Learner routes** render under `<AppShell />`: `/`, `courses`, `courses/:courseId`, `courses/:courseId/articles/:articleId`, `skills/:skillId`, `modules/:moduleId`, `questions/:questionId`, `search`, `prompts`, `favorites`, `revision`; `*` inside the shell renders `NotFoundPage`.
- **Private account routes** under `<RequireAccount>` inside `AppShell`: `/profile` and `/settings`, `/settings/:section?` (default `appearance`). While auth is checking they show a checking state; anonymous visitors are redirected to `/login` with `state.from`.
- **Public account routes** outside any shell: `/login` (or `/admin/login` for the owner).
- **Owner routes** under `<RequireOwner><AdminShell /></RequireOwner>`: `/admin` (index dashboard), `/admin/learners`, `/admin/content`, `/admin/api`, `/admin/skills`, `/admin/modules`, `/admin/questions`, `/admin/import`, `/admin/backup`, `/admin/questions/new`, `/admin/questions/:questionId/edit`, `/admin/profile`, `/admin/settings`, `/admin/settings/:section?`; `*` under `/admin` renders `NotFoundBlock`. The admin profile/settings routes reuse `ProfilePage`/`SettingsPage` in admin mode and remain owner-only.
- Heavy pages are `React.lazy` imports wrapped in a `Suspense` "Loading page…" status; shells/guards and a few small pages are eagerly imported.

### 3.2 Page identity resolution

- `client/src/config/pages.js` defines `PAGES` (25 keys, including `profile`, `settings`, `admin-profile`, `admin-settings`) and ordered `ROUTE_PAGES` regex rules; first match wins, with profile/settings routes, dynamic/nested learner routes before parent routes and editor routes before `/admin/questions`.
- `pageForPath(pathname)` strips query/hash, matches, and returns the configured page or `FALLBACK_PAGE` (`not-found`).
- `AppShell`/`AdminShell` compute `page = pageForPath(location.pathname)`, set `data-page={page.key}` on the shell root and spread `usePageBackground(page.key)` renderer attributes. `LoginPage` and `AdminLoginPage` set `data-page="sign-in"` and background props themselves.
- `data-page` is the only switch for page surface colours; pages never select palettes. `data-bg*` independently selects the backdrop from account preferences. See `THEME_AND_LAYOUT_README.md` §6–7 for both token mappings and the dark bridge.

### 3.3 Shell behaviour

- `AppShell`:
  - `sidebarCollapsed` initialised from `lms-sidebar-collapsed`; persisted on change.
  - Closes the mobile drawer on every pathname change.
  - On navigation (after first render), scrolls to top and focuses `<main>` unless focus is already inside it (so an auto-focused search input is not stolen).
  - Renders skip link, desktop sidebar (with `AccountMenu` for signed-in accounts or sign-in link), sticky mobile header (menu, brand, search, compact `AccountMenu`, compact theme toggle), drawer modal, workspace (`<main>` + footer), and mobile bottom nav with `home / courses / search / revision / More`.
  - Signed-out visitors can use the quick `PageColorPicker`/device preference defaults; signed-in accounts persist preferences to the server.
- `AdminShell`:
  - Builds navigation groups: Overview (Dashboard, Learner progress), Code content (Content Manager), Database library (Skills, Modules, Questions), Data (Import, Backup), System (API status); owner `AccountMenu`/profile/settings are available from the sidebar/header.
  - Shows `Studio` vs `Admin` in the top strip based on `page.studio`.
  - Applies `data-list-density` from `preferences.adminWorkspace.tableDensity` and `usePageBackground(page.key)` to the root.
  - Logout calls `AuthContext.logout()` then navigates to `/admin/login`.

### 3.4 Client guard `RequireOwner`

- Reads `{ owner, checking }` from `useAuth()`.
- While `checking`: renders full-screen "Checking your session…" status.
- If `owner` is null: `<Navigate to="/admin/login" state={{ from: location.pathname }} replace />`.
- Only after a verified owner session renders children.
- `RequireAccount` is the learner-side equivalent: uses `{ account, checking }`; while checking shows a status, otherwise redirects anonymous users to `/login` with `state.from`.
- These guards are convenience only; the server independently enforces owner/account access on every protected API and admin route.

---

## 4. Theme selection logic

- The visual contract and all token tables are in `THEME_AND_LAYOUT_README.md`.
- Runtime summary:
  1. Pre-paint script sets `.dark` on `<html>` from `lms-theme` (explicit `light`/`dark`) or `prefers-color-scheme` (missing/`system`/invalid).
  2. `ThemeProvider` keeps selected `mode` separate from resolved `theme`; in `system` mode it listens to `matchMedia('(prefers-color-scheme: dark)')` changes. It mirrors `.dark`, `style.colorScheme` and selected mode storage on every change.
  3. `ThemeToggle` flips the resolved theme (leaving System into an explicit light/dark choice). `setTheme` non-silent dispatches `lms:theme-selected`; `PreferencesProvider` captures it into `appearance.theme`, validates and syncs it to the account preference record. During preference hydration `setTheme(..., { silent: true })` avoids echo loops.
  4. Valid selected modes are `light`, `dark`, `system`; `system` is the signed-out default on a first visit. For a new account record (`revision: 0`) with empty server preferences, the device's current `lms-theme` selection is kept rather than overwritten.
  5. CSS: `:root` light roles in `themes/light.css`; `.dark` dark roles in `themes/dark.css`; dark `--code-*`, `--syn-*`, `--module-*` overrides in `tokens.css`; page roles in `pages/identities.css`; the `.dark [data-page]` bridge maps global surface roles onto page roles. Background renderer uses separate `--page-bg-*`/`--bg-*` variables and never changes the theme.
- Light mode is frozen by snapshot tests; dark theme primitives live only in `palette.css`, background colour primitives only in `background-palette.css`. Adding another theme mechanism, storing colours in JS or reading page themes from the API violates the contract.

---

## 5. Login, registration and session logic

### 5.1 Identity kinds

| Kind | Who | Stored credentials | Session token | Storage scope |
| --- | --- | --- | --- | --- |
| `owner` | The single site owner/admin | `owners` collection document; normalised username, bcrypt cost-12 `passwordHash`, optional `displayName`, profile fields, `sessionVersion`, avatar metadata, `lastLoginAt` | JWT `{ sub, kind: 'owner', username, sv }` | HttpOnly `lms_session` cookie |
| `user` | Optional registered learner | `users` collection document; same credentials/profile shape with `sessionVersion` and avatar metadata | JWT `{ sub, kind: 'user', username, sv }` | HttpOnly `lms_session` cookie |
| `guest` | Anonymous browser | None — random guest id only | JWT `{ sub: guestId, kind: 'guest' }` | HttpOnly `lms_guest` cookie |

There is no account credential in `localStorage`; the HttpOnly cookie is the only session, and `GET /api/auth/me` is the client's source of truth.

### 5.2 Login API (`POST /api/auth/login`)

1. `loginRateLimit` middleware checks the caller's IP: at most 10 failed attempts per 15-minute window; exceeding it returns `429 TOO_MANY_ATTEMPTS` with `Retry-After` (message asks the user to wait 15 minutes).
2. `authController.login` normalises `username` and validates that `username` and `password` are present.
3. **Owner is checked first:** `Owner.findOne({ username }).select('+passwordHash')`. If found:
   - `verifyPassword` uses bcrypt; a wrong password records a failed attempt and returns `401 UNAUTHORIZED` `"Incorrect username or password."`.
   - A correct password clears failed attempts, updates `lastLoginAt`, signs a `kind: 'owner'` session, sets the HttpOnly cookie and returns `{ data: { account, owner } }`.
4. **Else learner:** `User.findOne({ username })` with the same verify/record/clear/update/sign flow, signing `kind: 'user'` and returning `{ data: { account, user } }`.
5. **Unknown username:** performs a bcrypt verify against a dummy hash (same work factor) so timing does not reveal whether a username exists, records a failed attempt and returns the same generic 401.
6. The cookie options come from `authService.js` (HttpOnly, `SameSite=Lax` in the current config, `Secure` depending on environment/`COOKIE_SECURE`), expiry from `SESSION_TTL_HOURS` (default 12 h).

### 5.3 Registration API (`POST /api/auth/register`)

- `signupRateLimit` runs before validation: at most 10 sign-up attempts per IP per hour; every request counts, even malformed/failed ones (returns `429 TOO_MANY_ATTEMPTS` with `Retry-After`).
- Registration is optional: browsing, checkbox progress and reader use do not require an account.
- Validates input, ensures the normalised username is not already taken by an owner or user, hashes the password with bcrypt cost 12, creates the `User`, signs a `kind: 'user'` session, sets the session cookie and returns `{ data: { account, user } }`.
- Registration only adds persistent account storage for that learner's own progress/favorites/notes/revision; the owner can review learner data in admin.
- Blocked/unavailable auth configuration: if `JWT_SECRET` is missing or shorter than 32 characters, `authConfigured` is false and auth endpoints return `503 AUTH_NOT_CONFIGURED`; tokens cannot be signed or verified.

### 5.4 Session probe, logout and expiry

- `GET /api/auth/me` runs behind `requireAccount` and returns the current owner/learner account, or 401 when there is no valid account session. It never returns an account for a guest token.
- `POST /api/auth/logout` clears the session cookie; the client calls it and clears local account state even if the request fails.
- Client `AuthProvider`:
  - On mount, `GET /auth/me` → `accountFrom(data)`; a 401 sets `account = null` silently. Network/server errors are stored in `error` but still leave the user signed out.
  - `login(username, password)` and `register({ username, password, displayName })` call the API and set `account` from the response.
  - `logout()` immediately clears account state (incrementing a generation counter so stale in-flight refresh responses are ignored), calls the logout API, and clears again in `finally`.
  - Listens for `lms:unauthorized`: any protected-call 401 clears the account and stops the "checking" state.
- `requireAccount.js` (server): reads `lms_session`, verifies JWT; accepts only `kind: 'owner'|'user'` (legacy tokens without `kind` are treated as owner); confirms the account document still exists and that the token's `sv` claim equals the account's current `sessionVersion` (default 0 for legacy tokens/documents). A mismatch clears the cookie and returns 401 `"Your session is no longer valid. Sign in again."`. It also enforces `X-LWS-Account` binding (if present, must equal `<kind>:<id>`), then attaches `req.account`, `req.owner` or `req.user`. Guest tokens never pass. `requireOwner` calls the same binding check before accepting the owner. Changing or revoking password increments `sessionVersion`, invalidating all other tokens while the current tab receives a fresh cookie; subsequent requests with an old tabs's account header may also receive `409 ACCOUNT_CHANGED`.
- `requireLearner.js` (server): resolves either an account session or a guest token for checkbox-only study. An account cookie takes precedence; if an account cookie is invalid/expired, it clears it and returns 401 (`SESSION_EXPIRED` for expired tokens) instead of silently mixing with a guest identity. With no account cookie, it verifies `lms_guest` (`kind: 'guest'`) and attaches `req.learner = { kind: 'guest', id }`, or returns 401 if absent/invalid.
- `requireOwner.js` (server): verifies the session, rejects guest/user tokens, loads the `Owner` document by `sub`, and attaches `req.owner`. Used for every owner write, admin view, backup/import operation, owner content view/report and owner-private study read; it is not applied to the public PDF/Word/PowerPoint content exports.

### 5.5 Guest session logic

- Signed-out browsing needs no cookie. When checkbox progress is needed, `StudyProvider` calls `POST /api/study/guest/session`.
- `createGuestSession` (server) reuses the existing valid `lms_guest` token's `sub` or generates a new random guest id, signs a fresh guest JWT (`kind: 'guest'`, default 365-day TTL) and sets the `lms_guest` HttpOnly cookie. Response: `{ data: { guestId, created } }`.
- Guest checkbox progress is stored in separate guest collections (`GuestStudyState`, `GuestContentStudyState`) keyed by the guest id, never mixed with account collections.
- Two limits define guest capability:
  - **Checkbox progress** (course/article/question "done" state): available to owner, learner and guest via `requireLearner`.
  - **Favorites, notes, revision, note boards**: require `requireAccount` (owner or registered learner). Anonymous viewers get no server persistence for those; the UI uses `sessionStorage` for private viewer notes and never calls the account-only routes.
- If the guest cookie expires while the page is open, `lms:unauthorized` causes `StudyProvider` to clear the guest state and request a new guest session; if an account session ended, `AuthProvider` clears the account first and `StudyProvider` then bootstraps guest mode.

### 5.6 Owner bootstrap (`owner:create`)

- `server/scripts/create-owner.js` reads `OWNER_USERNAME`, `OWNER_PASSWORD` and optional `OWNER_DISPLAY_NAME` from `server/.env`.
- It normalises the username with `normalizeKey`, requires a password of at least the password-service minimum, hashes with bcrypt cost 12, and connects to the configured database.
- If the normalised owner already exists and `--force` is not passed, the script is a no-op (it does not rename or overwrite). `-- --force` resets the password for that same normalised username only, after a backup.
- Exactly one owner is expected; the DB document is authoritative and the login placeholder is only a UI hint.

### 5.7 Admin page login flow

1. User opens `/admin/...`; `RequireOwner` sees no owner session → redirects to `/admin/login` (passing `state.from`).
2. `AdminLoginPage` posts username/password to `/auth/login`.
3. If the response account has `kind === 'owner'`, `AuthProvider.owner` is set, `RequireOwner` renders `AdminShell`, and the user continues.
4. If a registered learner signs in at the admin form, they get a normal `user` session; `owner` stays null and admin routes remain inaccessible (server guards also reject the user token).
5. `/login` is the optional learner sign-in/registration screen; it links to `/admin/login` for the owner.

---

## 6. Account, profile, preferences and background logic

Full feature reference: [`docs/account-settings-and-backgrounds.md`](./docs/account-settings-and-backgrounds.md).

### 6.1 Account routes and screens

| Route | Guard / shell | Screen |
| --- | --- | --- |
| `/profile` | `RequireAccount` → `AppShell` | Shared `ProfilePage` in learner mode |
| `/settings`, `/settings/:section?` | `RequireAccount` → `AppShell` | Shared `SettingsPage`; default section `appearance` |
| `/admin/profile` | `RequireOwner` → `AdminShell` | Same `ProfilePage` in admin mode |
| `/admin/settings`, `/admin/settings/:section?` | `RequireOwner` → `AdminShell` | Same `SettingsPage`; admin workspace adds `dashboard` instead of `learning` |

- Settings sections: `account`, `appearance`, `backgrounds`, learner `learning` or owner `dashboard`, `security`, `accessibility`, `notifications`, `privacy`. Unknown section names are handled by the page (navigation falls back safely); the sidebar/mobile `AccountMenu` links to these routes and the compact mobile trigger opens an accessible account dialog.
- `ProfilePage` edits `displayName`, `fullName`, `bio`, `location`, `education`, `profession`, `website`, `githubUrl`, `linkedinUrl` through `PATCH /api/account/profile`; uploads/removes a private PNG/JPEG/WebP avatar; shows real study stats/activity from `GET /api/account/stats`. Unsaved edits register `useUnsavedChanges` (link click confirmation, `beforeunload`, `data-profile-dirty` on `<html>`).
- `SettingsPage` Appearance updates immediately (theme via shared theme state, font size, reading size/line height, density, sidebar mode, animations, decorative backgrounds). Account changes use explicit Save. Background previews stay local until "Apply to this page"; Apply-all/Reset workspace require `ConfirmDialog` and affect only the current theme and learner or admin workspace.
- `PageColorPicker` in the shell/settings edits the current page's background immediately for the current theme using the same `usePreferences()` state. `AccountMenu` includes profile/settings links, theme toggle and sign out.

### 6.2 Preferences document and validation

- `shared/preferences.js` is the single contract for both client cache and server validation. `defaultPreferences()` returns version 1:
  - `appearance`: `theme: 'system'`, `fontSize: 'default'`, `readingFontSize: 'default'`, `readingLineHeight: 'comfortable'`, `density: 'comfortable'`, `sidebar: 'remember'`, `animations: true`, `decorativeBackgrounds: true`.
  - `backgrounds`: `{ light: {}, dark: {} }`; each page key maps to an optional partial override `{ preset, effect, intensity, glowIntensity, position, direction }`. Empty means "Page Default".
  - `learning`: `{ revisionShuffle: true, revisionLimit: 20 }` (learner workspace).
  - `adminWorkspace`: `{ tableDensity: 'comfortable', rowsPerPage: 20 }` (owner only; non-owner attempts to change it return `403 FORBIDDEN`).
- Allowed values: theme `light|dark|system`; font/reading sizes `small|default|large|extra-large`; line height `compact|comfortable|relaxed`; density `compact|comfortable|spacious`; sidebar `remember|expanded|collapsed`; backgrounds validated by `validateBackground`/`validatePreferences`, which reject unknown fields/enum values and clamp/round numeric `intensity`/`glowIntensity` bounds. Presets are theme-specific plus legacy aliases; pages/effect defaults come from `shared/backgrounds.js`.
- Server stores the complete validated document in `AccountPreference` keyed by unique `(accountKind, accountId)` with a monotonically increasing `revision` (`0` means no row). `GET /api/account/preferences` returns defaults + revision 0 when absent. `PATCH /api/account/preferences` requires `{ revision, preferences }`: `revision: 0` creates (duplicate key → 409), positive `revision` uses `findOneAndUpdate({ accountKind, accountId, revision }, { $set, $inc: { revision: 1 } })`; a mismatch returns `409 PREFERENCE_CONFLICT` without overwriting. This is optimistic concurrency across tabs/devices.

### 6.3 Client preference storage and sync

- `utilities/preferencesStorage.js` uses keys `lws-preferences:v1:<identity>` where identity is `owner:<id>`, `user:<id>`, or `device` when signed out.
  - Confirmed/clean records and dirty records for an identity are cached in `localStorage`; a dirty per-tab draft is written to `sessionStorage` so another tab does not see unconfirmed edits. `readPreferenceCache` validates on read and falls back to defaults.
  - Signed-out defaults read `lms-theme` and read (without deleting) legacy keys `lws-page-colors` and `lws-page-background-effects`, validating each converted entry and ignoring invalid entries. `clearAccountCache` removes both local/session caches on identity switch/sign-out, and `PreferencesProvider` also clears in-memory state immediately.
- `PreferencesContext` hydrates in order: device/account cache → server `GET` when signed in. A dirty unsynced local draft is never silently overwritten by a remote load; instead `status = conflict` stores the server row and offers explicit "keep local"/"load server" resolution (`resolve`). New account revision 0 inherits the device `lms-theme` choice. Writes debounce 600 ms, send expected revision, and update revision from the response; a 409 turns into conflict/error status; failed writes remain dirty with retry and leave `data-preferences-pending='true'`. `beforeunload` warns while dirty; `storage` events sync clean records across tabs.
- Applied root attributes from `appearance`: `data-font-size`, `data-reading-font-size`, `data-reading-line-height`, `data-density`, `data-sidebar`, `data-animations`, and `data-decorations` (`on/off` from `decorativeBackgrounds`); these are mapped to non-colour sizing/motion rules in `components/settings.css`. Theme is applied through `ThemeContext` (`setTheme(mode, { silent: true })` on hydration). `usePageBackground(page)` reads `preferences.backgrounds[resolvedTheme][page]` and emits `data-bg`, `data-bg-default`, `data-bg-legacy`, `data-bg-effect`, `data-bg-position`, `data-bg-direction`, plus inline intensity CSS variables. Missing override → `defaultBackground(page, resolvedTheme)` from `shared/backgrounds.js`.

### 6.4 Security, avatar and privacy flows

- All `/api/account/*` routes mount `requireAccount` first, then reject mismatched `X-LWS-Account` with `409 ACCOUNT_CHANGED`, set `Cache-Control: private, no-store`, and use `sensitiveLimit` (15 requests / 15 min per account in-memory) for password, session revoke and avatar mutations.
- Profile validation: only allow-listed fields; displayName ≤ 80, fullName ≤ 100, bio ≤ 1000, location ≤ 100, education/profession ≤ 160, URLs ≤ 300; trims; text URLs must be `http(s)` with no embedded credentials; GitHub must be `github.com`; LinkedIn must be `linkedin.com`/`www.linkedin.com`. PATCH returns the updated profile.
- Avatar upload: `PUT /api/account/avatar` with raw `image/png|jpeg|webp` body, max 2 MB (`express.raw` limit); `validateAvatar` verifies container signatures/dimensions (≤ 4096×4096, rejects animated WebP/HTML/SVG) before storing bytes in `AccountAvatar` (unique account index, `bytes` normal queries excluded via `select:false`). Owner/User metadata gets `avatarPresent: true` and incremented `avatarVersion`, invalidating cached avatar URL keys. `GET /api/account/avatar` serves the binary with `private, no-store`, `nosniff`, `Content-Security-Policy: default-src 'none'`, `inline` disposition. Client `ProfileAvatar` fetches as a Blob, renders an object URL, falls back to initials and offers Retry on error. `DELETE` removes the row and clears metadata. Avatar does not count as a login/session asset.
- `PATCH /api/account/password` requires current password and new password 8–72 UTF-8 bytes, different from current; verifies bcrypt, compares-and-swaps on the existing hash to prevent concurrent overwrites, hashes cost 12, increments `sessionVersion`, and issues a fresh HttpOnly session cookie so the current device stays signed in while others are invalidated. Wrong current password → `400 INCORRECT_PASSWORD`; concurrent change → `409 ACCOUNT_CHANGED`.
- `POST /api/account/sessions/revoke` re-verifies current password, increments `sessionVersion`, issues a fresh cookie for this session and signs out other sessions. Both sensitive routes are rate-limited by `sensitiveLimit`.
- `GET /api/account/stats` computes real completion/favorites/notes/review counts and latest 10 activity rows from question/content study rows, note boards and content registry metadata. `GET /api/account/export` returns a personal JSON export (version 1, exportedAt, kind, profile, question study rows, content study rows, boards, preferences; no password hash/tokens). Export is `Cache-Control: no-store`; client downloads it from Settings → Privacy. `/api/backup/*` remains owner-only and excludes accounts/avatars/preferences; deleting an account is not implemented (privacy docs/settings say so honestly rather than faking it).

---

## 7. Learner study logic

### 7.1 Learner key and progress

- `StudyProvider` derives `learnerKey`: `owner:<id>` or `user:<id>` when signed in; `guest:<guestId>` after the guest session starts; otherwise null.
- When the learner key changes, stale responses are ignored by generation/owner checks. Per-question state requests run through a `createRequestPool` instance that is cleared when the key changes or the provider unmounts.
- `GET /api/study/progress` returns the learner's aggregate progress; checkbox updates go through single (`PUT /api/study/:questionId/progress`) and bulk (`PUT /api/study/progress/bulk`) routes behind `requireLearner`.
- File-backed articles use the analogous `/api/study/content/:contentId`, `/progress` and content-study controllers/models (`ContentStudyState` / `GuestContentStudyState`), with `:contentId` URL-encoded `file:<id>` values.

### 7.2 Capability split

| Capability | Guest | Registered learner | Owner |
| --- | --- | --- | --- |
| Browse published library/reader | Yes | Yes | Yes |
| Checkbox progress persisted in MongoDB | Yes (guest collections) | Yes | Yes |
| Favorites / revision / account notes | No (session-only notes in UI where offered) | Yes | Yes |
| Note boards (`/api/study/boards/...`) | No | Yes | Yes |
| Public PDF/DOCX/PPTX exports of published content | Yes | Yes | Yes |
| Owner content edits, question import, backup/restore and admin studio | No | No | Yes |

- Route order in `server/src/routes/study.js` matters: `/guest/session`, `/progress`, `/progress/bulk`, `/favorites`, `/revision`, `/boards/:kind/:topicId`, `/content/:contentId...` are declared before `/:questionId...` so fixed segments are never parsed as a question id.

### 7.3 Revision and favorites pages

- `RevisionPage` exposes selection by course or skill and module, shuffle option, "missed cards" count sourced from revision results, and a card session (Got it / Review again) persisted to account revision state. It gates on auth `checking`/`signedIn` and links signed-out users to `/admin/login`.
- `FavoritesPage` lists the signed-in learner's favorited questions/content and can remove favorites.
- Server-side revision/favorite writes use `requireAccount`; checkbox progress uses `requireLearner`.

### 7.4 Data response contract

- Server responses are JSON envelopes: success `{ data: ... }`, error `{ error: { code, message, details? } }`.
- Client API modules unwrap `response.data.data`.
- Every fetched region is expected to render loading, error-with-retry, empty and data states (`useApiResource` provides `loading`, `error`, `data`, `reload`). When the fetcher's dependency values change, the hook clears the previous resource's data while loading the new identity; calling `reload()` for the same dependencies keeps the current data mounted during the refresh.

---

## 8. Hybrid content logic (database + files)

### 8.1 Two sources, one read model

- **Database content:** `Skill`, `Module`, `Question` documents edited from admin/studio screens (CRUD routes `/api/skills`, `/api/modules`, `/api/questions` for writes, all owner-guarded).
- **File-backed content:** `server/content/courses/**` with `skill.json`, `part.json`, `module.json` and Markdown article files. `contentRegistry` reads/validates these files, assigns permanent `file:<id>` identities and builds the course tree. `content:validate` checks the registry (current baseline 1519 entities / 0 errors: Java 6/61/1204 + 112 references, HTML 5/20/26, CSS 8/34/40 all published).
- `unifiedContentService.getContent()` / `getContentById()` merge database and file entities for read APIs. Public reads filter to published content; `{ owner: true }` (guarded by `requireOwner`) includes drafts/pending/reference items so the Content Manager can show everything.

### 8.2 Content routes (`server/src/routes/content.js`)

| Method / path | Access | Behaviour |
| --- | --- | --- |
| `GET /api/content?q=` | Public | Merged content list; optional case-insensitive substring filter over title, description and tags. |
| `GET /api/content/:id` | Public | One merged content entity by `file:<id>` or database id. |
| `GET /api/content/owner` | Owner | Owner view of all merged content (includes non-published). |
| `GET /api/content/owner/:id` | Owner | One entity in owner view. |
| `GET /api/content/report` | Owner | Refreshes the registry (`refresh(true)`) and returns `{ entities, errors, tracker }` from `buildContentTracker`. |

`/report` and `/owner*` are declared before `/:id`, so they are never captured as content ids.

### 8.3 Rendering and safety

- Lesson answers are stored/rendered as sanitised HTML (file Markdown is converted); sanitisation happens on the server (`answerSanitizer.js`) and the client renders through `AnswerRenderer`.
- Syntax highlighting is lazy (`highlightCode` utility imports language support only as needed) and the code container remains independently dark in both themes.
- Client tree helpers (`contentTree.js`) derive descendants, modules and counts for course overview, study selection and Content Manager. `moduleArticles` collects module topics through supported `group` containers; `visibleChildrenForQuery`/`visibleArticlesForQuery` implement syllabus search semantics: a matching container reveals its full subtree, while a matching descendant keeps its ancestor containers visible. Course overview lists modules without a parent part in an `Other modules` section when parts exist, and module cards/counts include group-nested topics.

---

## 9. Search, prompts and library reads

- Library APIs live in `client/src/api/lms.js` and server routes `skills`, `modules`, `questions`, `search`, `prompts`.
- Public read shapes: `GET /api/skills`, `/api/skills/:id`, `/api/modules?skillId=`, `/api/modules/:id`, `/api/modules/:id/content`, `/api/questions?moduleId=`, `/api/questions/:id`, `/api/prompts?q=&tag=`.
- `GET /api/search?q=&skillId=&moduleId=` calls `searchService`, which searches the merged library/content and returns structured results; the `SearchPage` debounces/normalises input and renders grouped results with highlight snippets where available.
- Prompts are stored/filtered through `promptService`, exposed at `/api/prompts` and shown in `PromptLibraryPage` (searchable, tag-filtered, expandable cards with copy). Prompt writes are owner-guarded.
- Public reads stay available for published content. Owner content writes and every other mutation require the owner session.

---

## 10. Admin, studio, import/export and backup logic

### 10.1 Admin APIs (all behind owner session)

- `/api/admin` router applies `requireOwner` to every route:
  - `GET /api/admin/stats` — dashboard counts.
  - `GET /api/admin/system` — API/system status for `ApiStatusPage`.
  - `GET /api/admin/guests`, `DELETE /api/admin/guests/:guestId/progress` — inspect/reset guest checkbox progress.
  - `GET /api/admin/users`, `GET /api/admin/users/:userId/study` — inspect registered learners and what they stored.
- CRUD routers for skills/modules/questions apply owner protection to every mutating endpoint (POST/PATCH/DELETE and reorder routes), while keeping GET reads public for published content.
- Content/studio pages (`ContentManagerPage`, `AdminImportPage`, `AdminBackupPage`, editor screens) use owner-only data from `/api/content/owner*`, `/api/import*`, `/api/backup*`.
- `AdminDashboardPage` shows real counts from the database/content report; there are no hardcoded statistics.
- The admin dashboard also lists file-backed code courses from `/api/content/owner` as read-only cards. Opening one goes to the normal learner route so owner study tools (progress, favorites, notes) work unchanged; file courses expose no Admin edit/delete controls, and database write routes reject `file:` ids.
- `SkillsAdminPage` and `ModulesAdminPage` disable the delete control while the row reports children (`moduleCount > 0` / `questionCount > 0`) and expose the reason via tooltip/title and page copy. The server remains authoritative: if children appear after the list loaded, a `409 HAS_CHILDREN` response closes the confirm dialog, shows a page-level error and reloads counts (a `404` is handled the same way).
- Skill/module create and edit forms flag normalized duplicates client-side using the same NFKC + whitespace-collapse + lowercase key as the server (`utilities/validation.js`), show an inline error and disable submit. Server `409 DUPLICATE` validation remains authoritative.
- `deleteQuestion` cascades that question's `StudyState`, `GuestStudyState` and `NoteBoard` rows keyed by its id (all note-board kinds for the topic); other topics' note boards remain untouched.
- `QuestionsAdminPage` renders module loading skeletons and error/retry states, resets/clamps pagination when the selected module changes or loses a page after deletion, and links to the editor with `skillId` + `moduleId`. `QuestionEditorPage` honors requested `skillId`/`moduleId` query defaults for new questions and preserves both in back/cancel navigation.

### 10.2 Import, export, backup

- **Import (`/api/import`)** — owner-only question import through `importController.js` / `importService.js`: `POST /api/import/preview` and `POST /api/import/commit`. Accepts `json`, `markdown` or `text` input (max 500 rows / 500,000 characters), validates every row before touching Mongoose and returns row errors for correction. A successful commit reloads the shared skills/modules resources so destination counts update immediately.
- **Exports (`/api/exports`)** — public read-only `GET /api/exports/:scope/:id?format=pdf|docx|pptx` for published learner content (skills/modules/questions), rendered by `exportController.js` and the PDFKit/docx/pptxgenjs renderers. Exports never include private notes or study state.
- **Backup (`/api/backup`)** — owner-only through `backupController.js` / `backupService.js`: `GET /api/backup/export`, `POST /api/backup/validate` (dry run) and `POST /api/backup/restore` (requires `REPLACE` confirmation and writes a pre-restore safety snapshot). A backup contains skills/modules/questions plus the owner's database `studyStates`, optional file-article `contentStudyStates` and optional sticky/side `noteBoards` (validated with the same rules as `/api/study/boards`, with no account ids); it never contains owners, password hashes, tokens or other accounts' private state. Restore replaces content and only the owner's study state/note boards, leaving learner accounts' rows untouched, and validates optional note boards with the shared `noteBoardService.js` helpers. Safety snapshots/backups stay under the git-ignored `server/backups/`. After a successful restore, `AdminBackupPage` reloads `SkillsContext` and refreshes `StudyContext` progress so mounted pages do not keep pre-restore data; its count grids/results include optional article study states and note boards.
- **Backups before destructive work:** `mongodump` and owner JSON export per `docs/agents.md`; never delete/reset the real `lms` or production database.

### 10.3 Question editor

- `QuestionEditorPage` loads via `/api/content/owner/:id`/question APIs, uses lazy `RichTextEditor` (TipTap) and saves through owner-only question routes. New-question links pass the selected `skillId` and `moduleId`; back/cancel return to `/admin/questions?skillId=…&moduleId=…` so editing in a non-first skill keeps the list context. Editor-specific styles live in `styles/admin/editor.css`.

---

## 11. Layout and resizable split logic

### 11.1 Shell layout

- Desktop (≥ 1024 px): CSS grid with sidebar column `clamp(15rem, 12vw, 19rem)` (or `4.5rem` collapsed) and `minmax(0, 1fr)` workspace. Sidebar is sticky, full viewport height, z-30.
- `.app-main` is a `workspace` inline-size container, max-width 120rem, centred; reader grid breakpoints react to this container, not the viewport.
- Signed-in desktop/sidebar and mobile header render `AccountMenu` (compact trigger opens an account dialog; desktop popover lists Profile/Settings/Theme/Sign out); `ProfilePage` and `SettingsPage` render inside the same shell with `data-page`/background attributes.
- Mobile (< 1024 px): sticky header + account menu + drawer modal + bottom nav (`< 640 px`); content/footer reserve bottom space via safe-area padding. Admin shell suppresses bottom-nav padding on mobile.
- Settings uses a two-column grid (`minmax(12rem,15rem)` nav + fluid content) with a sticky nav on desktop, stacking below 768 px; profile header wraps and stats use an auto-fit grid. Full CSS geometry, z-index layers, reader container queries and safe-area rules are documented in `THEME_AND_LAYOUT_README.md` §8.

### 11.2 Resizable split (`ResizableSplit.jsx` + `resizableLayout.js`)

- Used by `CoursesPage` (left: syllabus/overview; right: lesson reader) and `ModulePage` (left: module index; right: question/content).
- State: width initialised by `readSplitWidth()` from `localStorage["lws-split-width"]`, validated to 260–480 and defaulting to 272; `isMobile` from `matchMedia('(max-width: 639px)')`.
- On mount, subscribes to the custom `lws-split-width-changed` event (so another split panel's resize syncs this one) and to the media query change; cleans up an active drag on unmount and stops dragging when entering mobile.
- `writeSplitWidth(value)` rounds/clamps to 260–480, falls back to 272 for non-finite input, stores it (ignoring storage failures) and dispatches `lws-split-width-changed`.
- Pointer drag: only primary button/primary pointer; prevents default; focuses the handle; tracks `pointerId`; width = start width + `clientX - startX`; disables body text selection while dragging; stops on pointerup, pointercancel or window blur and restores selection; window listeners are cleaned up.
- Keyboard: `ArrowLeft` −24 px, `ArrowRight` +24 px, `Home` → 260, `End` → 480; double-click resets to 272.
- Accessibility: `role="separator"`, `aria-orientation="vertical"`, label from `handleLabel` (default "Resize syllabus panel"), `aria-valuemin/max/now`, `tabIndex` 0 on desktop / −1 on mobile.
- Layout: left panel fixed at `var(--split-width, 272px)` with min/max and `flex: 0 0 auto`; right panel `flex: 1 1 auto; min-width: 0`; handle is a sticky 2rem-wide 4 px bar using topic context colours. Below 640 px the handle is hidden and panels stack; right-panel code/tables scroll horizontally inside their own boxes so the page never overflows.

### 11.3 Reader rails

- `reader.css` sets container-query columns for course (`≥ 68rem` workspace), module/notes (`≥ 60rem` workspace) and topic tools (`≥ 44rem` topic container). Left/aside/tools rails become sticky at `top: 1.5rem` with `max-height: calc(100dvh - 3rem)` and internal scrolling.
- Sticky rails use `align-items: start` so columns top-align. `min-width: 0` on containers/children plus `overflow-wrap: anywhere` on `.app-main` prevents horizontal page overflow.

---

## 12. Server request lifecycle and safety rules

Typical request path:

1. Security/CORS/trusted-origin/cookie/JSON middleware (`app.js`).
2. `requestId` assigns an id for logs/errors.
3. Router matches `/api/...` → route middleware (rate limits / `requireOwner` / `requireAccount` / `requireLearner`) → `asyncHandler(controller)`.
4. Controller validates input, calls service/model code, and responds `{ data }`.
5. `notFound` + `errorHandler` convert thrown `HttpError` / unexpected errors into `{ error: { code, message } }` with an appropriate status; no stack traces or secrets leak.

Security invariants:

- No unauthenticated write endpoints: every database/private study write, owner report, admin/system route and backup/import operation requires the owner session; account-only tools require `requireAccount`; checkbox progress requires `requireLearner`.
- Origin checks (`requireTrustedOrigin`) protect unsafe methods; allowed origins come from `ALLOWED_ORIGINS`.
- Session/guest JWT verification is pinned to `HS256` and issuer `learn-with-suman`; secrets are never logged or sent to the client.
- Account sessions carry `sv` (`sessionVersion`); changing/revoking password increments it and invalidates other sessions. Required account headers (`X-LWS-Account`) reject stale cross-tab writes with `409 ACCOUNT_CHANGED`.
- `/api/account/*` is private (`requireAccount`, `Cache-Control: private, no-store`), sensitive mutations are rate-limited, profile/avatar inputs are allow-listed and validated server-side, avatar bytes are signature/dimension verified and served `nosniff` with a restrictive CSP, and personal export excludes credentials/tokens.
- Tests run only against `lms_test` (helper refuses database names not ending `_test`); never reset/reseed `lms` or production data.
- Passwords are bcrypt-hashed (cost 12); auth errors are generic so usernames are not enumerated; login/sign-up rate limits are in-memory per IP.
- Server-side sanitisation of authored HTML answers; client-side rendering is not trusted as the only defence.

---

## 13. Data model summary

| Collection / model | Purpose |
| --- | --- |
| `owners` (`Owner`) | Single owner account: normalised `username`, bcrypt `passwordHash`, optional `displayName`, `profile.*` fields, `sessionVersion` (default 0), `avatarPresent`/`avatarVersion`, `lastLoginAt`. |
| `users` (`User`) | Optional registered learners with the same credential/profile/sessionVersion/avatar metadata shape. |
| `accountpreferences` (`AccountPreference`) | One document per unique `(accountKind, accountId)`: validated `preferences` (Mixed, no minimize), integer `revision` (default 0, incremented on each update), timestamps. |
| `accountavatars` (`AccountAvatar`) | One document per unique `(accountKind, accountId)`: `contentType` (`image/png|jpeg|webp`) and binary `bytes` (`select:false` by default). |
| `skills`, `modules`, `questions` | Website-editable library content with status/order/publish fields. |
| `studystates` (`StudyState`) | Per-account, per-question study progress/favorite/note/revision fields. |
| `gueststudystates` (`GuestStudyState`) | Same checkbox progress keyed by anonymous guest id. |
| `contentstudystates` (`ContentStudyState`) | Per-account study state for file-backed article content. |
| `guestcontentstudystates` (`GuestContentStudyState`) | Guest checkbox progress for file-backed article content. |
| `noteboards` (`NoteBoard`) | Owner/account note boards keyed by kind + topic id. |
| File registry (`server/content/courses/**`) | Java/DSA skills, parts, modules and Markdown articles merged into reads as `file:<id>` entities. |

Indexes are declared in schemas with justification; updates use `$set` for partial writes so unrelated fields are not wiped.

---

## 14. Verification and current status

Recorded in `PROGRESS.md` as of 2027-01-01 (complete CSS course / HTML and CSS content verification):

- Server tests: **282/282 across 58 suites** on `lms_test` (includes `accountSettings.test.js`, `htmlCourse.test.js`, `cssCourse.test.js`).
- Client tests: **67/67** (theme freeze, dark palettes, background palette, preferences, pages, storage, highlighting, helpers).
- Content validation: **1519 entities, 0 errors** (137 containers + 1382 Markdown files: 1270 published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons).
- Client build: clean production build, **1870 modules transformed** (CSS 133.84 kB / gzip 23.74 kB).
- Lint: passed.
- Playwright (Chromium, local Chrome): **83/83 passed** in one clean run (22.0 min) against `lms_browser_test` before the HTML/CSS content additions; baseline before the account feature was 73/73. The new specs are `account-settings.spec.js` (9) and `background-contrast.spec.js` (1); the first pre-fix run (77/83) caught the closed desktop account-menu layout regression, fixed in `components/settings.css` and re-verified (`layout-overlap.spec.js` 12/12, full suite 83/83).

Commands:

```powershell
npm --prefix server test
npm --prefix client test
npm --prefix server run content:validate
npm --prefix client run build
npm --prefix client run test:browser
npm run prod:check
```

Unverified: Firefox/WebKit, physical touch/pen devices, screen-reader walkthroughs. Do not treat automated pass results as visual/device QA.

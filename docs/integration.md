# Integration — API ↔ UI contract

How the React app and the Express API agree, and how to change that agreement safely.

## 1. The contract

```
VITE_API_URL=http://127.0.0.1:5000/api     (local dev; optional)
VITE_API_URL=/api                          (production, proxied by client/vercel.json)
Axios instance: client/src/api/client.js
  baseURL      = resolveApiBaseUrl(import.meta.env.VITE_API_URL, window.location.href)
  timeout      = 15000
  withCredentials = true          // Phase 2 owner/learner session cookie
  headers      = { Accept: "application/json" }
  X-LWS-Account: "<kind>:<id>"   // default while signed in; omitted on /auth/me session discovery

Response: { data: <payload> }            → client unwraps to <payload>
Error:    { error: { code, message } }   → client throws ApiError { message, status, code }
```

Account binding is a conflict guard, not authentication: the API compares `X-LWS-Account` with the
verified cookie account and returns `409 ACCOUNT_CHANGED` if a different tab switched accounts. Protected
account responses are `Cache-Control: private, no-store`; avatar responses additionally send `nosniff` and a
restrictive CSP. `409 ACCOUNT_CHANGED` dispatches `lms:account-changed`; `401` dispatches `lms:unauthorized`.

If the response shape changes, change `api/client.js` and the affected page together, and update
`docs/api.md` in the same commit.

## 2. Client modules

| Module | Responsibility |
| --- | --- |
| `api/client.js` | Axios instance, error normalisation, `getErrorMessage`, `lms:unauthorized` and `lms:account-changed`, loopback host matching |
| `api/lms.js` | Public reads (`getHealth`, skills, modules, `getModuleContent`, questions, `searchLibrary`, `listPrompts`) and study calls (`getStudyState`, `getProgress`, `setProgress`, `setFavorite`, `setNote`, `listFavorites`, `setRevisionResult`, `getRevisionCards`); `studyBase` routes `file:` ids to `/study/content/...` |
| `api/content.js` | Hybrid content: `listContent`, `readContent`, `contentReport`, `listOwnerContent`, `readOwnerContent` (public published reads vs owner-only report/drafts) |
| `api/auth.js` | `loginRequest`, `getMe`, `logoutRequest` session calls (`getMe` omits the binding header for session discovery) |
| `api/account.js` | Private account calls: `getProfile`, `saveProfile`, `getPreferences`/`savePreferences` (validates response via `shared/preferences.js` and safe-integer revision), `getAccountStats`, `changePassword`, `revokeSessions`, `uploadAvatar`/`getAvatar`/`removeAvatar`, `exportAccount` |
| `api/admin.js` | Owner operations: `getAdminStats`, `getSystemStatus`, create/update/delete/reorder for skills/modules/questions, backup export/validate/restore and import preview/commit |
| `context/AuthContext.jsx` | Session discovery, sign-in/out, default `X-LWS-Account` header, storage/account-change re-checks |
| `context/PreferencesContext.jsx` | Hydrates account/device pref caches, debounces account saves with optimistic revisions, conflict resolution, root preference attributes, theme bridge |
| `context/ThemeContext.jsx` | Selected `light`/`dark`/`system` mode, resolved theme class, OS `prefers-color-scheme` listener, `lms:theme-selected` event |
| `utilities/useApiResource.js` | `{ data, error, loading, reload }` with abort + retry; clears stale data when dependencies change and keeps it on same-dependency reload |
| `utilities/apiMessages.js` | Turns `ApiError.details.fields` into one readable form message |
| `utilities/highlightCode.js` | Lazy `highlight.js` wrapper for fenced code (supported language list, escaping, plaintext fallback) |
| `utilities/themeStorage.js` | `lms-theme` get/set/apply contract shared with `index.html` pre-paint script (`light`/`dark`/`system`) |
| `utilities/preferencesStorage.js` | Identity-namespaced preference cache + per-tab draft helpers and legacy picker reads; no raw server writes |
| `utilities/usePageBackground.js` | Maps current account/device background + page defaults (`shared/backgrounds.js`) to renderer attributes/variables |
| `utilities/useUnsavedChanges.js` | Link interception and `beforeunload` guard for dirty profile/preference edits |
| `utilities/format.js` | counts, percentages, dates |

Components never fetch directly; pages use `useApiResource` or the domain contexts. Admin pages call
`reload()` after a successful write; they never mutate a cached list locally. Account settings/Profile forms
use the `api/account.js` module and contexts instead of raw Axios.

## 3. Endpoint ↔ screen map (current)

| Screen | Route | Request |
| --- | --- | --- |
| Home | `/` | `GET /api/skills`, `GET /api/content` (course summaries) |
| Sidebar skill list | all | `GET /api/skills` (shared `SkillsContext`) |
| Courses | `/courses`, `/courses/:courseId` | `GET /api/content` + `GET /api/content/:id` (published file courses) |
| Lesson reader | `/courses/:courseId/articles/:articleId` | `GET /api/content/:id`; owner study via `/api/study/content/:contentId/*` (Done/Favourite/note/revision) |
| Search | `/search?q=&skillId=` | `GET /api/search?q=&skillId=` (debounced; database + published file results with `source`/`href`) |
| Favorites | `/favorites` | `GET /api/study/favorites` (owner; database + file results) |
| Revision | `/revision` | `GET /api/study/revision`, `GET /api/study/progress`, field-scoped `PUT` updates |
| Prompts (Phase 13) | `/prompts?q=&tag=` | `GET /api/prompts?q=&tag=` (title debounced 300 ms; tag chips immediate) |
| Skill | `/skills/:id` | `GET /api/skills/:id` |
| Module | `/modules/:id` | `GET /api/modules/:id`; non-Q&A readers use `GET /api/modules/:id/content` |
| Question (selected) | `/modules/:id` | `GET /api/questions/:id` (first question auto-loaded) |
| Question (direct) | `/questions/:id` | `GET /api/questions/:id` |
| Sign in | `/login` | `POST /api/auth/login`, `POST /api/auth/register` (owner **or** registered learner) |
| Profile (learner) | `/profile` | `GET/PATCH /api/account/profile`, avatar `GET/PUT/DELETE`, `GET /api/account/stats` |
| Settings (learner) | `/settings/:section?` | `GET/PATCH /api/account/preferences`, `PATCH /api/account/password`, `POST /api/account/sessions/revoke`, `GET /api/account/export` |
| Admin sign-in | `/admin/login` | `POST /api/auth/login` (username normalised; placeholder is a hint only) |
| Admin shell (session probe) | `/admin/*` | `GET /api/auth/me` (owner includes `displayName`, `hasAvatar`, `avatarVersion`; no binding header) |
| Admin profile | `/admin/profile` | Same private account profile/avatar/stats endpoints in the admin shell |
| Admin settings | `/admin/settings/:section?` | Same private account/settings endpoints plus owner-only admin workspace preferences (`dashboard`) |
| Admin dashboard | `/admin` | `GET /api/admin/stats` |
| Admin Content Manager | `/admin/content` | `GET /api/content/owner`, `GET /api/content/report` (tracker/validation), owner preview |
| Admin skills | `/admin/skills` | `GET /api/skills`, `POST/PATCH/DELETE /api/skills`, `PATCH /api/skills/reorder` |
| Admin modules | `/admin/modules?skillId=` | `GET /api/skills`, `GET /api/modules?skillId=`, module writes + reorder |
| Admin questions | `/admin/questions?skillId=&moduleId=` | skills/modules + `GET /api/questions?moduleId=`, delete + reorder |
| Question editor | `/admin/questions/new`, `/admin/questions/:id/edit` | `GET /api/skills`, `GET /api/modules`, `GET /api/questions/:id`, `POST /api/questions`, `PATCH /api/questions/:id` |
| Admin import / backup | `/admin/import`, `/admin/backup` | `/api/import/*`, `/api/backup/*` (owner only; backup includes optional `contentStudyStates` and `noteBoards`, and restore preserves learner accounts' private state) |
| Admin API status | `/admin/api` | `GET /api/admin/system` (owner only) |
| Health chip | footer/sidebar | `GET /api/health` |
| Not found | any unknown | `404` → `NotFoundPage` / admin 404 block |

The editor route is `React.lazy`-loaded; the TipTap chunk is requested only when the editor opens.

Search specifics: the input is debounced by 300 ms, `useApiResource` aborts the previous request when the
debounced query or skill filter changes, and the URL is updated with `replace` so a refresh reproduces the
search without filling the back stack with every keystroke.

## 4. Error handling contract

| Situation | Client behaviour |
| --- | --- |
| Network error / timeout | `ErrorState` with the API URL, "Retry" button, and a hint to start the server |
| `404` | Page-level "not found" panel with a link back to the parent |
| `400 INVALID_ID` | Treated as not-found for navigation purposes |
| `503 DB_UNAVAILABLE` | `ErrorState` with "MongoDB is not connected" and Retry |
| `401` on a protected call | Session state is dropped via `lms:unauthorized`; the route guard redirects to `/login` or `/admin/login` with the intended path remembered. Unsaved editor text is lost (known limit) |
| `401` on `GET /auth/me` | Normal "not signed in" — never shown as an error |
| `401 SESSION_EXPIRED` / `401` after `sessionVersion` change | Same redirect; the API clears the stale cookie |
| `409 ACCOUNT_CHANGED` | Dispatches `lms:account-changed`; `AuthContext` clears the stale identity, re-checks `/auth/me`, and the tab no longer writes the old account's drafts/preferences |
| `409 PREFERENCE_CONFLICT` | Settings keeps the local draft, shows the server-changed warning and offers explicit Load server / Keep local(re-save) resolution; server row is not overwritten automatically |
| `400 INVALID_AVATAR` / `413 PAYLOAD_TOO_LARGE` | Inline photo error (valid raster limits), existing avatar stays intact |
| `429 TOO_MANY_ATTEMPTS` | Inline message with the wait hint (no Retry loop) |
| `429 RATE_LIMITED` | Sensitive account action limit message (15/15 min/account); no automatic retry loop |
| `503 AUTH_NOT_CONFIGURED` | Inline message telling you to set `JWT_SECRET` in `server/.env` |
| `409 DUPLICATE` / `409 USERNAME_TAKEN` | Inline form error using `details.fields` (content duplicate vs registration username); skill/module forms also pre-check normalized duplicates and disable submit |
| `409 HAS_CHILDREN` | Delete is disabled while child counts are known; a race closes the confirm dialog, shows a page-level alert with the server message and reloads counts; nothing is deleted |

No error is shown as a raw JSON dump or a stack trace.

## 5. Caching and staleness

- There is no client-side content cache: each navigation refetches from the API. That guarantees
  "save → view as learner" shows new database content. The file-course registry on the server rescans on
  demand at most once every two seconds (mtime/size cache) and has no filesystem watcher or push refresh;
  use the Content Manager's Reload/validate or refresh the page after editing files on disk.
- After any write, the admin reloads every affected list (skill counts, module list, question list) so the
  screen never shows a stale count; import commits reload skills/modules, and backup restores refresh the
  shared skills and study-progress providers. The learner view always fetches fresh. Study writes are
  server-first; the client updates after the successful response and increments `favoriteTick` for
  affected lists.
- `useApiResource` aborts the previous request when dependencies change and clears the previous resource's
  data while the new identity loads, so a slow response or previous skill/module cannot leave stale rows on
  screen. Same-dependency `reload()` retains current data during the refresh.
- Content is not persisted client-side. Non-content browser storage is limited to UI/account state:
  `lms-theme` (`light`/`dark`/`system`), `lms-sidebar-collapsed`, `lws-split-width`, validated
  account/device preference caches under `lws-preferences:v1:*`, and per-tab dirty drafts in
  `sessionStorage`. Legacy picker keys are read without deleting originals. `index.html`'s pre-paint script
  and `utilities/themeStorage.js` must stay in agreement.
- Preferences merge a confirmed localStorage cache + per-tab draft + server row: changes update locally
  immediately, debounce a `PATCH` ~600 ms with the last known `revision`, and reconcile the new revision;
  on `409 PREFERENCE_CONFLICT` or a failed save the local draft is retained and resolution is explicit.
  Account changes/failed isolation clear old caches; background changes affect only the backdrop renderer,
  never cached content or semantic colours.

## 6. Adding a new endpoint — checklist

1. Add the route + controller + validation on the server; return `{ data }`.
2. Add the error code to `docs/api.md` if new.
3. Add a function to the appropriate `client/src/api/*.js` module (`lms.js` for public library reads,
   `content.js` for file/hybrid content, `account.js` for private account profile/preferences/avatar/
   security/export, `admin.js` for owner writes/status).
4. Use `useApiResource` in the page; implement loading / empty / error / retry.
5. Add a server test (happy path + one failure path) and update client theme/route tests if the page identity
   or theme contract changes; run `content:validate` if file content contracts change.
6. Update `docs/api.md`, `docs/database.md`/`docs/content-schema.md` if shapes changed and record results in
   `PROGRESS.md`.

## 7. CORS and cookies across ports

`localhost:5173` → `localhost:5000` is cross-origin but same-site. Therefore:

- CORS must list the exact origin and set `credentials: true`.
- The cookie uses `SameSite=Lax` (works, because the request is same-site).
- Axios must set `withCredentials: true`, or the cookie is silently dropped.
- The API must be same-site with the UI. In production the Vercel rewrite in `client/vercel.json`
  proxies `/api/*` to the Render API, and `resolveApiBaseUrl` (`client/src/utilities/apiBase.js`)
  uses `/api` on HTTPS pages even if an absolute cross-origin URL was configured. A cross-site API
  origin (vercel.app → onrender.com) never receives the Lax cookie on XHR after login.
- The cookie is host-scoped: `localhost` and `127.0.0.1` are different sites for `SameSite=Lax`, so a UI
  opened on one host cannot send a cookie set by the other. `resolveApiBaseUrl` therefore rewrites
  a loopback `VITE_API_URL` (`127.0.0.1` ↔ `localhost`) to match the hostname in the address bar, keeping
  the API same-site whichever loopback spelling is used. `ALLOWED_ORIGINS` includes both origins.
- Do not mix hosts across tabs (e.g. sign in on `127.0.0.1:5173`, then use the app on `localhost:5173`);
  each host has its own cookie jar.

## 8. Third-party integrations

| Integration | Status | Notes |
| --- | --- | --- |
| MongoDB (local or Atlas) | required | website content, owners/learners, profile/preferences/avatar rows and private study state (plus file-article `contentstudystates`); file courses live on disk under `server/content/courses/` |
| `sanitize-html` | Phase 3 | server-side answer allow-list, pure JS |
| TipTap 2 + `marked` | Phase 3 | admin editor (lazy-loaded) and Paste Markdown, all local packages |
| DOMPurify | Phase 3 | render-time sanitisation in `AnswerRenderer`; no CDN |
| `highlight.js` | post-14 | lazy local syntax highlighting for fenced code; dark code palette; Copy reads original text |
| Puppeteer / PDFKit | Phase 5 | Chromium download is local; no remote rendering |
| `docx` | Phase 5 | pure JS |
| `PptxGenJS` | Phase 5 | pure JS |
| AI providers | **not used** | product requirement |
| Analytics / fonts / CDNs | **not used** | privacy + offline |

## 9. Smoke test after integration changes

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
Invoke-RestMethod http://127.0.0.1:5000/api/content | ConvertTo-Json -Depth 4
# UI: Home → skill → module → question → refresh on the question URL
# UI: Courses → Java course → lesson reader (TOC, highlighting, study controls, dark/light/system theme)
# UI: /login → /profile → /settings/{account,appearance,backgrounds,learning,security,accessibility}
# UI: /admin/login → Dashboard → profile/settings → Content Manager / API status / Backup
```

Automated integration verification (2027-01-01 complete CSS course): **282 server tests / 58 suites**,
**67 client tests**, `content:validate` **1519 entities / 0 errors** (1270 published learning articles
including complete HTML and CSS courses; 112 Java references; 0 pending CSS lessons), lint passed and a
passing production build (**1870 modules**). Playwright + axe Chromium coverage includes the
account-settings and rendered background-contrast specs; the full **83-test** suite last passed **83/83**
in one clean run (22.0 min) before the HTML/CSS content additions. Details in
[`PROGRESS.md`](../PROGRESS.md). Physical devices, Firefox/WebKit and screen readers remain unverified; see
[`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md).

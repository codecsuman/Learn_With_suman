# Integration — API ↔ UI contract

How the React app and the Express API agree, and how to change that agreement safely.

## 1. The contract

```
VITE_API_URL=http://127.0.0.1:5000/api     (local dev; optional)
VITE_API_URL=/api                          (production, proxied by client/vercel.json)
Axios instance: client/src/api/client.js
  baseURL      = resolveApiBaseUrl(import.meta.env.VITE_API_URL, window.location.href)
  timeout      = 15000
  withCredentials = true          // Phase 2 cookie
  headers      = { Accept: "application/json" }

Response: { data: <payload> }            → client unwraps to <payload>
Error:    { error: { code, message } }   → client throws ApiError { message, status, code }
```

If the response shape changes, change `api/client.js` and the affected page together, and update
`docs/api.md` in the same commit.

## 2. Client modules

| Module | Responsibility |
| --- | --- |
| `api/client.js` | Axios instance, error normalisation, `getErrorMessage`, `lms:unauthorized`, loopback host matching |
| `api/lms.js` | Public reads (`getHealth`, skills, modules, `getModuleContent`, questions, `searchLibrary`, `listPrompts`) and study calls (`getStudyState`, `getProgress`, `setProgress`, `setFavorite`, `setNote`, `listFavorites`, `setRevisionResult`, `getRevisionCards`); `studyBase` routes `file:` ids to `/study/content/...` |
| `api/content.js` | Hybrid content: `listContent`, `readContent`, `contentReport`, `listOwnerContent`, `readOwnerContent` (public published reads vs owner-only report/drafts) |
| `api/auth.js` | `loginRequest`, `getMe`, `logoutRequest` session calls |
| `api/admin.js` | Owner operations: `getAdminStats`, `getSystemStatus`, create/update/delete/reorder for skills/modules/questions, backup export/validate/restore and import preview/commit |
| `utilities/useApiResource.js` | `{ data, error, loading, reload }` with abort + retry |
| `utilities/apiMessages.js` | Turns `ApiError.details.fields` into one readable form message |
| `utilities/highlightCode.js` | Lazy `highlight.js` wrapper for fenced code (supported language list, escaping, plaintext fallback) |
| `utilities/themeStorage.js` | `lms-theme` get/set/apply contract shared with `index.html` pre-paint script |
| `utilities/format.js` | counts, percentages, dates |

Components never call Axios directly. Admin pages call `reload()` after a successful write; they never
mutate a cached list locally.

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
| Admin sign-in | `/admin/login` | `POST /api/auth/login` (username normalised; placeholder is a hint only) |
| Admin shell (session probe) | `/admin/*` | `GET /api/auth/me` (owner includes `displayName`) |
| Admin dashboard | `/admin` | `GET /api/admin/stats` |
| Admin Content Manager | `/admin/content` | `GET /api/content/owner`, `GET /api/content/report` (tracker/validation), owner preview |
| Admin skills | `/admin/skills` | `GET /api/skills`, `POST/PATCH/DELETE /api/skills`, `PATCH /api/skills/reorder` |
| Admin modules | `/admin/modules?skillId=` | `GET /api/skills`, `GET /api/modules?skillId=`, module writes + reorder |
| Admin questions | `/admin/questions?skillId=&moduleId=` | skills/modules + `GET /api/questions?moduleId=`, delete + reorder |
| Question editor | `/admin/questions/new`, `/admin/questions/:id/edit` | `GET /api/skills`, `GET /api/modules`, `GET /api/questions/:id`, `POST /api/questions`, `PATCH /api/questions/:id` |
| Admin import / backup | `/admin/import`, `/admin/backup` | `/api/import/*`, `/api/backup/*` (owner only; backup includes optional `contentStudyStates`) |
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
| `401` on a protected call | Session state is dropped via `lms:unauthorized`; `/admin` redirects to `/admin/login` with the intended path remembered. Unsaved editor text is lost (known limit) |
| `401` on `GET /auth/me` | Normal "not signed in" — never shown as an error |
| `401 SESSION_EXPIRED` | Same redirect; the API also clears the stale cookie |
| `429 TOO_MANY_ATTEMPTS` | Inline message with the wait hint (no Retry loop) |
| `503 AUTH_NOT_CONFIGURED` | Inline message telling you to set `JWT_SECRET` in `server/.env` |
| `409 DUPLICATE` | Inline form error using `details.fields` (e.g. the duplicate skill name) |
| `409 HAS_CHILDREN` | Confirm dialog stays open and shows the server message; nothing is deleted |

No error is shown as a raw JSON dump or a stack trace.

## 5. Caching and staleness

- There is no client-side content cache: each navigation refetches from the API. That guarantees
  "save → view as learner" shows new database content. The file-course registry on the server rescans on
  demand at most once every two seconds (mtime/size cache) and has no filesystem watcher or push refresh;
  use the Content Manager's Reload/validate or refresh the page after editing files on disk.
- After any write, the admin reloads every affected list (skill counts, module list, question list) so the
  screen never shows a stale count. The learner view always fetches fresh. Study writes are server-first;
  the client updates after the successful response and increments `favoriteTick` for affected lists.
- `useApiResource` aborts the previous request when dependencies change, so a slow response cannot
  overwrite a newer one.
- Theme preference is the only persisted client preference (`localStorage` key `lms-theme`); index.html's
  pre-paint script and `utilities/themeStorage.js` must stay in agreement.

## 6. Adding a new endpoint — checklist

1. Add the route + controller + validation on the server; return `{ data }`.
2. Add the error code to `docs/api.md` if new.
3. Add a function to the appropriate `client/src/api/*.js` module (`lms.js` for public library reads,
   `content.js` for file/hybrid content, `admin.js` for owner writes/status).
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
| MongoDB (local or Atlas) | required | website content, owners and private study state (plus file-article `contentstudystates`); file courses live on disk under `server/content/courses/` |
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
# UI: Courses → Java course → lesson reader (TOC, highlighting, study controls, dark/light theme)
# UI: /admin/login → Dashboard → Content Manager / API status / Backup
```

Automated integration verification (2026-12-19): **187 server tests / 37 suites**, **38 client tests**,
`content:validate` **1384 entities / 0 errors** and a passing production build (**1837 modules**).
Playwright + axe pass in Chromium across both themes at 320–3840 px; physical devices, Firefox/WebKit
and screen readers remain unverified; see
[`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md).

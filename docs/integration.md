# Integration — API ↔ UI contract

How the React app and the Express API agree, and how to change that agreement safely.

## 1. The contract

```
VITE_API_URL=http://127.0.0.1:5000/api
Axios instance: client/src/api/client.js
  baseURL      = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:5000/api"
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
| `api/client.js` | Axios instance, error normalisation, `getErrorMessage`, `lms:unauthorized` |
| `api/lms.js` | Public reads: `getHealth`, `listSkills`, `getSkill`, `listModules`, `getModule`, `listQuestions`, `getQuestion`, `searchLibrary` |
| `api/admin.js` | Owner writes: create/update/delete/reorder for skills, modules, questions + `getAdminStats` |
| `utilities/useApiResource.js` | `{ data, error, loading, reload }` with abort + retry |
| `utilities/apiMessages.js` | Turns `ApiError.details.fields` into one readable form message |
| `utilities/format.js` | counts, percentages, dates |

Components never call Axios directly. Admin pages call `reload()` after a successful write; they never
mutate a cached list locally.

## 3. Endpoint ↔ screen map (Phases 1–4; later-phase rows added for quick reference)

| Screen | Route | Request |
| --- | --- | --- |
| Home | `/` | `GET /api/skills` |
| Sidebar skill list | all | `GET /api/skills` (shared `SkillsContext`) |
| Search | `/search?q=&skillId=` | `GET /api/search?q=&skillId=` (debounced) |
| Prompts (Phase 13) | `/prompts?q=&tag=` | `GET /api/prompts?q=&tag=` (title debounced 300 ms; tag chips immediate) |
| Skill | `/skills/:id` | `GET /api/skills/:id` |
| Module | `/modules/:id` | `GET /api/modules/:id` |
| Question (selected) | `/modules/:id` | `GET /api/questions/:id` (first question auto-loaded) |
| Question (direct) | `/questions/:id` | `GET /api/questions/:id` |
| Admin sign-in | `/admin/login` | `POST /api/auth/login` |
| Admin shell (session probe) | `/admin/*` | `GET /api/auth/me` |
| Admin dashboard | `/admin` | `GET /api/admin/stats` |
| Admin skills | `/admin/skills` | `GET /api/skills`, `POST/PATCH/DELETE /api/skills`, `PATCH /api/skills/reorder` |
| Admin modules | `/admin/modules?skillId=` | `GET /api/skills`, `GET /api/modules?skillId=`, module writes + reorder |
| Admin questions | `/admin/questions?skillId=&moduleId=` | skills/modules + `GET /api/questions?moduleId=`, delete + reorder |
| Question editor | `/admin/questions/new`, `/admin/questions/:id/edit` | `GET /api/skills`, `GET /api/modules`, `GET /api/questions/:id`, `POST /api/questions`, `PATCH /api/questions/:id` |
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

- There is no content cache: each navigation refetches. That guarantees "save → view as learner" shows the
  new data.
- After any write, the admin reloads every affected list (skill counts, module list, question list) so the
  screen never shows a stale count. The learner view always fetches fresh.
- `useApiResource` aborts the previous request when dependencies change, so a slow response cannot
  overwrite a newer one.

## 6. Adding a new endpoint — checklist

1. Add the route + controller + validation on the server; return `{ data }`.
2. Add the error code to `docs/api.md` if new.
3. Add a function to `client/src/api/lms.js`.
4. Use `useApiResource` in the page; implement loading / empty / error / retry.
5. Add a server test (happy path + one failure path).
6. Update `PROGRESS.md`.

## 7. CORS and cookies across ports

`localhost:5173` → `localhost:5000` is cross-origin but same-site. Therefore:

- CORS must list the exact origin and set `credentials: true`.
- The cookie uses `SameSite=Lax` (works, because the request is same-site).
- Axios must set `withCredentials: true`, or the cookie is silently dropped.
- The cookie is host-scoped: `localhost` and `127.0.0.1` are different sites for `SameSite=Lax`, so a UI
  opened on one host cannot send a cookie set by the other. `client/src/api/client.js` therefore rewrites
  a loopback `VITE_API_URL` (`127.0.0.1` ↔ `localhost`) to match the hostname in the address bar, keeping
  the API same-site whichever loopback spelling is used. `ALLOWED_ORIGINS` includes both origins.
- Do not mix hosts across tabs (e.g. sign in on `127.0.0.1:5173`, then use the app on `localhost:5173`);
  each host has its own cookie jar.

## 8. Third-party integrations

| Integration | Status | Notes |
| --- | --- | --- |
| MongoDB (local) | required | single source of truth |
| `sanitize-html` | Phase 3 | server-side answer allow-list, pure JS |
| TipTap 2 + `marked` | Phase 3 | admin editor and Paste Markdown, all local packages |
| Puppeteer / PDFKit | Phase 5 | Chromium download is local; no remote rendering |
| `docx` | Phase 5 | pure JS |
| `PptxGenJS` | Phase 5 | pure JS |
| AI providers | **not used** | product requirement |
| Analytics / fonts / CDNs | **not used** | privacy + offline |

## 9. Smoke test after integration changes

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
# UI: Home → skill → module → question → refresh on the question URL
```

# Setup — Personal MERN LMS (Windows 10 / PowerShell)

All paths below assume:

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
```

## 1. Prerequisites

| Tool | Version | Check |
| --- | --- | --- |
| Node.js | 20 or newer (tested on 24.18.0) | `node -v` |
| npm | 10 or newer (tested on 12.2.0) | `npm -v` |
| MongoDB Community Server | 6 or newer, running as a service | see below |
| mongosh | current | `mongosh --version` |
| PowerShell | 5.1+ | `$PSVersionTable.PSVersion` |

Optional but recommended: `mongodump` / `mongorestore` (part of MongoDB Database Tools) for backups.

For a production install (Docker Compose, MongoDB Atlas, PM2, HTTPS), follow
[`deployment.md`](./deployment.md) instead of this local guide.

## 2. Start MongoDB

If MongoDB runs as a Windows service it is already listening on 27017.

```powershell
Get-Service MongoDB
Start-Service MongoDB          # only if stopped; may require an elevated shell
Test-NetConnection 127.0.0.1 -Port 27017 -InformationLevel Quiet   # expect True
```

If MongoDB is not installed as a service, run it with a data directory you control:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\mongodb-data" | Out-Null
& "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "$env:USERPROFILE\mongodb-data"
```

Keep that terminal open while developing.

## 3. Install dependencies

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install
npm --prefix client install
```

Lockfiles (`package-lock.json`) are committed. `npm install` is preferred over `npm ci` for a first setup
because it creates a lockfile if one is missing.

All current dependencies are already in the manifests: `sanitize-html` and export/backup libraries on the
server; React Router, Axios, TipTap 2 (admin editor, lazy-loaded), `marked`, `dompurify`, Lucide and lazy
`highlight.js` on the client. Nothing is loaded from a CDN, so the two install commands above are all you
need. The client test suite uses Node's built-in test runner (`npm --prefix client test`) with no extra
package install.

> npm 11+ may block package install scripts. If `vite` fails with "esbuild binary not found", run:
> `npm --prefix client install-scripts approve esbuild` then `npm --prefix client install`.

## 4. Environment files

Copy the examples and adjust only if your ports differ:

```powershell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env
```

`server/.env`

```dotenv
NODE_ENV=development
HOST=127.0.0.1
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/lms
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
# Phase 2+ (generate with: node -e "console.log(require('crypto').randomBytes(48).toString('hex'))")
JWT_SECRET=
SESSION_TTL_HOURS=12
# Phase 2+ owner bootstrap (only used by `npm --prefix server run owner:create`)
OWNER_USERNAME=
OWNER_PASSWORD=
OWNER_DISPLAY_NAME=
MONGODB_URI_TEST=mongodb://127.0.0.1:27017/lms_test
# Optional — Phase 7 pre-restore snapshot folder (default: server/backups, git-ignored)
# BACKUP_DIR=backups
# Optional — Phase 5 Chrome/Edge path for PDF export (auto-detected when empty)
# CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe
```

`client/.env`

```dotenv
VITE_API_URL=http://127.0.0.1:5000/api
```

Only the API base URL belongs in the client environment. Never put secrets in `VITE_*` variables — they
are shipped to the browser.

Real `.env`, `.env.production` and `.env.*` files are git-ignored. Both `server/.env.example` and
`server/.env.production.example` (and the client examples) contain placeholders only; never paste a real
MongoDB URI, password or token into an example file or documentation. If a credential is ever exposed,
rotate it and remove it from the file — Git history may still retain old commits.

## 5. Run the apps (two terminals)

Terminal A — API:

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server run dev
```

Expected:

```
[db] connected to mongodb://127.0.0.1:27017/lms
[api] listening on http://127.0.0.1:5000 (api: http://127.0.0.1:5000/api)
```

Terminal B — UI:

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix client run dev
```

Expected: `Local: http://127.0.0.1:5173/`

Open <http://127.0.0.1:5173>.

## 5b. Create the owner account (one time)

Admin sign-in is disabled until an owner exists. Put credentials in `server/.env`:

```dotenv
OWNER_USERNAME=owner
OWNER_PASSWORD=a-strong-local-password
OWNER_DISPLAY_NAME=Your Name
```

Then run:

```powershell
npm --prefix server run owner:create
```

Expected: a log line `Owner "owner" created.` (the username is normalised to lower-case and returned with
the optional `OWNER_DISPLAY_NAME` by `/api/auth/me`). Running it again with the same username reports that
the owner already exists and changes nothing. To reset the password or display name for that **same**
normalised username, edit the env values and run:

```powershell
npm --prefix server run owner:create -- --force
```

`--force` updates the matching owner only; it does **not** rename an existing owner when you change
`OWNER_USERNAME`. The app expects exactly one owner document, so back up first and update/remove the old
owner deliberately if you ever change the username. Never record the real password in docs, chat or
`PROGRESS.md`.

The password is never printed and only the bcrypt hash is stored. Sign in at
<http://127.0.0.1:5173/admin/login>; the login placeholder reflects the configured deployment hint, but
authentication always checks the database owner document, so any configured username works. Remove
`OWNER_PASSWORD` from `.env` afterwards if you prefer not to keep the plain text on disk — the account
keeps working; keep `OWNER_*` in the deployment dashboard in sync only if you plan to run `owner:create`
there later.

## 6. Optional demo data

The app starts empty (correct behaviour). To insert the Java example used in the acceptance journey:

```powershell
npm --prefix server run seed:sample
```

The script only upserts by name/title and never deletes anything. Running it twice does not duplicate
records. Skip it if you want to create content manually in the admin editor.

## 7. Verify the API

```powershell
Invoke-RestMethod http://127.0.0.1:5000/api/health | ConvertTo-Json -Depth 5
Invoke-RestMethod http://127.0.0.1:5000/api/skills | ConvertTo-Json -Depth 5
```

Browser smoke path: open <http://127.0.0.1:5173>, optionally register at `/login`, then open
`/profile` and `/settings/appearance`; test edits, theme System mode, background preview/apply and
`/api/account/export`. Owner login at `/admin/login` exposes `/admin/profile`,
`/admin/settings` and `/admin/learners`. Account APIs are private/no-store and never expose password
hashes, tokens or avatar bytes; see [`account-settings-and-backgrounds.md`](./account-settings-and-backgrounds.md).

## 8. Tests

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server test                   # 255 tests / 54 suites, against lms_test
npm --prefix client test                   # 56 client theme/page/background/preference tests
npm --prefix client run test:browser       # 83 Playwright Chromium tests (lms_browser_test, port 4175)
npm --prefix server run content:validate   # 1384 entities, 0 errors expected
npm --prefix client run build              # production build (1862 modules currently)
npm run lint                               # repository lint check
npm run prod:check                         # validate + server tests + client tests + build
```

Server tests run against `lms_test`. They refuse to run if the configured database name does not end in
`_test`; never point tests at the real `lms` database. Client unit tests do not need a browser; the
separate Playwright suite uses local Chrome (Chromium only), its own `lms_browser_test` fixtures and
port `4175` (start with free port and no competing browser run). It does not touch unrelated dev
processes on 5000/5173. Last clean run: **83/83 passed**, 22.0 min ([`PROGRESS.md`](../PROGRESS.md)). Firefox/
WebKit, physical devices and screen readers remain manual checklist items in
[`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md).

## 9. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB not running | `Start-Service MongoDB`, or run `mongod --dbpath …` |
| `EADDRINUSE :5000` | Another process on the port | `Get-NetTCPConnection -LocalPort 5000` then `Stop-Process -Id <OwningProcess>` |
| `EADDRINUSE :5173` | Vite already running | close the other terminal or `npm --prefix client run dev -- --port 5174` |
| UI shows "Could not reach the API" | API not started / wrong `VITE_API_URL` | start the API, check `client/.env`, click Retry |
| CORS error in console | Origin not in `ALLOWED_ORIGINS` | add the exact origin, restart the API |
| `db.state: "disconnected"` on `/api/health` | Mongo dropped after boot | restart MongoDB, then restart the API |
| `npm ERR! EPERM` on Windows | file locked by a running dev server | stop the servers, retry |
| Sign-in rejects the username after editing `OWNER_USERNAME` | Login reads the database owner document, not the env username; `owner:create` does not rename existing owners | keep the existing username, or back up and update/replace the owner document deliberately; use `-- --force` only to reset the same username |
| `owner:create` says the owner already exists | A document with that normalised username exists | reuse it, or intentionally reset with `-- --force` after updating the env password/display name |

## 10. Uninstall / reset (destructive — read twice)

Never point these at `lms` unless you intend to lose your content.

```powershell
# Remove only the TEST database
mongosh "mongodb://127.0.0.1:27017/lms_test" --eval "db.dropDatabase()"
```

There is no supported "reset" for the real database. Use Phase 7 restore into a new database instead.

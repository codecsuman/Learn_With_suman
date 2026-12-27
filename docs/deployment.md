# Deployment

Supported paths:

- **Hosted cloud (current production):** Vercel (client) + Render (API) + MongoDB Atlas (database), or the
  same topology with Docker Compose on a host.
- **Docker Compose:** local MongoDB + API + nginx-served client in three containers, or Atlas + API +
  nginx via `docker-compose.prod.yml`.
- **Native + PM2:** MongoDB and Node.js on the host, PM2 for the API, any static host for the client.

The app is single-owner and local-first. It does not need an external account or an AI API key.
Never deploy it with the test database or with a committed `.env`. Example env files are placeholders
only; real credentials belong in ignored `.env.production` or the hosting dashboard's secret store.

---

## 1. Prepare secrets first

```powershell
# 48-byte session secret
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

You will also choose a strong owner password. Keep both out of Git.

---

## 2. Docker Compose (recommended)

Prerequisites: Docker Desktop (or Docker Engine + Compose v2).

Two compose files are provided:

| File | Database | Use |
| --- | --- | --- |
| `docker-compose.yml` | MongoDB container | local / self-hosted Docker |
| `docker-compose.prod.yml` | MongoDB Atlas | production with a managed database |

For the Atlas path, put the connection string in `server/.env.production` (git-ignored) and run:

```powershell
docker compose -f docker-compose.prod.yml up --build -d
```

`server/.env.production` is not committed. It holds production values (Atlas URI, `JWT_SECRET`, owner
bootstrap values); Compose adds `NODE_ENV=production`, `HOST=0.0.0.0`, `TRUST_PROXY=1` and
`COOKIE_SECURE=true`. Keep the Atlas password out of chat, screenshots, example files and Git; rotate it
if it is ever exposed.

### 2.1 Configure the API

```powershell
# Local Docker stack (docker-compose.yml uses server/.env)
Copy-Item server\.env.example server\.env

# Production Docker stack with Atlas (docker-compose.prod.yml uses server/.env.production)
Copy-Item server\.env.production.example server\.env.production
```

Edit `server/.env.production` for the production Compose stack:

| Variable | Production value |
| --- | --- |
| `JWT_SECRET` | the generated 48-byte hex secret |
| `OWNER_USERNAME` / `OWNER_PASSWORD` / `OWNER_DISPLAY_NAME` | your owner bootstrap values (used only by `owner:create`) |
| `ALLOWED_ORIGINS` | the exact browser origin, e.g. `https://learn.example.com` (also see note below) |
| `MONGODB_URI` | Atlas URI in `server/.env.production` (the example has `<user>`/`<password>`/`<cluster>` placeholders); local Compose overrides it to `mongodb://mongo:27017/lms` |

`docker-compose.prod.yml` interpolates `ALLOWED_ORIGINS` from the **shell/project environment**, with a
default of `http://localhost:8080,http://127.0.0.1:8080` — a value only in `server/.env.production` is
overridden by that Compose `environment:` entry. Set it before starting the production stack:

```powershell
$env:ALLOWED_ORIGINS = "https://learn.example.com"
docker compose -f docker-compose.prod.yml up --build -d
```

Repeat `$env:ALLOWED_ORIGINS` in the same shell whenever you restart Compose, or keep it in the shell
profile for that host. For local Compose the default loopback origins are fine.

### 2.2 Start the stack

```powershell
docker compose up --build -d
docker compose ps
```

Open `http://localhost:8080` (learner) or `http://localhost:8080/admin/login` (owner).

### 2.3 Create the owner once

```powershell
# Local compose (docker-compose.yml)
docker compose exec server node scripts/create-owner.js

# Production compose (docker-compose.prod.yml)
docker compose -f docker-compose.prod.yml exec server node scripts/create-owner.js
```

The script reads `OWNER_USERNAME`, `OWNER_PASSWORD` and optional `OWNER_DISPLAY_NAME` from the container
environment, normalises the username, and creates the owner if that username does not exist. Re-running
with the same username is safe and changes nothing (no-op); add `-- --force` only when you intend to
reset the password/display name for that same username. Changing `OWNER_USERNAME` does **not** rename an
existing owner document — back up first and update/remove the old owner deliberately, because the app
expects exactly one owner. Sign-in checks the database owner document, not the env values, and the login
placeholder is only a hint.

### 2.4 HTTPS

The nginx container speaks plain HTTP. For a public deployment, terminate TLS in front of it
(Caddy, Traefik, Cloudflare, or your host's certificate proxy) and keep:

- `TRUST_PROXY=1` (already set by Compose),
- `ALLOWED_ORIGINS` set to the real `https://` origin,
- `COOKIE_SECURE=true` (the default in production).

Browsers will not send the `Secure` session cookie over plain HTTP. For a local HTTP trial
only, start Compose with `$env:COOKIE_SECURE="false"`.

### 2.5 Data and backups

| What | Where |
| --- | --- |
| MongoDB data | named Docker volume `learn-with-suman_mongo-data` |
| Pre-restore snapshots | `server/backups/` (bind mount, git-ignored) |
| Course Markdown | `server/content/` (bind mount, read-only in the container) |

JSON backups are created from **Admin → Backup** and include database content, the owner's database study
state, optional file-article `contentStudyStates` and optional sticky/side `noteBoards`; older backups
without those optional fields still validate. Restore replaces content and only the owner's private state,
leaving learner accounts' own progress and notes intact.
Also keep periodic `mongodump` copies of the volume for disaster recovery. Editing course files on the
host is picked up after a page refresh (or **Reload and validate** in the Content Manager) because the
mount is live; there is no file watcher or push refresh.

### 2.6 Useful commands

```powershell
docker compose logs -f server
docker compose restart server
docker compose down            # keeps the volume
docker compose down -v         # DANGER: deletes the MongoDB volume
```

---

## 2.7 Prebuilt images from GitHub (GHCR)

Pushing to `main` runs `.github/workflows/publish.yml`, which builds both images and publishes:

| Image | Pull |
| --- | --- |
| API | `ghcr.io/codecsuman/learn-with-suman-server:latest` |
| Client (nginx) | `ghcr.io/codecsuman/learn-with-suman-client:latest` |

Tags also include the commit SHA. The images are private by default; log in first:

```bash
echo $GITHUB_TOKEN | docker login ghcr.io -u <github-user> --password-stdin
docker pull ghcr.io/codecsuman/learn-with-suman-server:latest
docker pull ghcr.io/codecsuman/learn-with-suman-client:latest
```

Run them on any Docker host with the environment variables from section 4 (the client
expects the API at `/api` behind its nginx proxy). GitHub publishes the images; it does not
run the containers.

## 2.8 Hosted deployment (Vercel + Render + MongoDB Atlas)

This is the current hosted topology used by the project:

### Render API

1. Create a Web Service from the repository; root directory `server`; build `npm install`; start `npm start`.
2. Set environment variables in the Render dashboard: `NODE_ENV=production`, `HOST=0.0.0.0`, `PORT` if
   required, `MONGODB_URI` (Atlas cluster database, never `_test`), `JWT_SECRET` (48-byte hex),
   `ALLOWED_ORIGINS` (exact Vercel production origin, no trailing slash), `TRUST_PROXY=1`,
   `COOKIE_SECURE=true`, `SESSION_TTL_HOURS=12`. Health check path `/api/health`.
3. Keep `OWNER_USERNAME` / `OWNER_PASSWORD` / `OWNER_DISPLAY_NAME` in the dashboard in sync if you intend to
   run `owner:create` against the production database later; normal sign-in uses the database owner
   document. Never display secrets in logs or docs. Update the dashboard values when rotating the owner
   username so future `owner:create` runs match; do not rely on env values to rename an existing owner.
4. In MongoDB Atlas Network Access allow the Render egress addresses (or `0.0.0.0/0` for a simple
   deployment) and rotate the database credential if it was ever committed or exposed.

### Vercel client

1. Import the repository with root directory `client`; framework Vite; build `npm run build`; output `dist`.
2. Set `VITE_API_URL=/api` in the Vercel project environment (or leave it unset). The rewrite in
   `client/vercel.json` proxies `/api/*` to the Render API. Never point it directly at the Render origin:
   the session cookie is `SameSite=Lax`, so cross-site XHR cannot send it and admin login will appear to
   succeed but never stay signed in.
3. **Redeploy** after every frontend code or `VITE_` variable change; Vite inlines variables at build time.
   An existing deployment may still carry older frontend text/theme until redeployed.

### Owner setup on the hosted database

- The production owner is the single document in `owners`; credentials are not stored in docs. Use a
  one-off local shell with production env values or the host shell to run
  `npm --prefix server run owner:create` (same normalised-username rules apply), then verify
  `POST /api/auth/login` and `GET /api/auth/me` without printing secrets.
- Back up (`GET /api/backup/export`, authenticated) before changing owner or content records. Never run
  tests against the production URI; CI and local tests use `lms_test` only.

### Verification checklist after deploy

- `GET https://<api-host>/api/health` → `200`, `status: "ok"`, `db.state: "connected"`.
- `GET https://<api-host>/api/content` → published content loads; `/api/content/report` without session → `401`.
- Vercel site loads, theme hint/latest bundle is visible, learner/admin routes resolve and sign-in works.
- Manual browser checks still required for responsive dark/light UI, keyboard/focus, exports and study flows.

---

## 3. Native install + PM2

Prerequisites: Node.js 22 (`.nvmrc`), MongoDB running locally, and a static host for the client.

### 3.1 API

```powershell
npm --prefix server install --omit=dev
Copy-Item server\.env.example server\.env
# edit server/.env: NODE_ENV=production, JWT_SECRET, OWNER_USERNAME/OWNER_PASSWORD/OWNER_DISPLAY_NAME,
# MONGODB_URI, ALLOWED_ORIGINS, TRUST_PROXY=1, COOKIE_SECURE=true
npm --prefix server run owner:create
npm install -g pm2
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup   # follow the printed command
```

The API binds to `127.0.0.1:5000`; put nginx (or another reverse proxy) in front of it.

### 3.2 Client

```powershell
npm --prefix client install
npm --prefix client test
$env:VITE_API_URL="/api"
npm --prefix client run build
```

Serve `client/dist/` with nginx. Keep the SPA fallback (`try_files $uri /index.html`) and proxy
`/api/` to the API if you want a single origin. `client/nginx.conf` in this repo is a working
example for the Docker image; adapt `proxy_pass` to `127.0.0.1:5000` for a host install.

---

## 4. Environment reference

| Variable | Default | Production notes |
| --- | --- | --- |
| `NODE_ENV` | `development` | Set `production` (enables Secure cookies) |
| `HOST` | `127.0.0.1` | `0.0.0.0` only inside a container |
| `PORT` | `5000` | |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/lms` | Never the `_test` database |
| `MONGODB_URI_TEST` | `…/lms_test` | Tests only; must end with `_test` |
| `ALLOWED_ORIGINS` | loopback dev origins | Exact public origin(s), comma separated |
| `JWT_SECRET` | empty | Required; at least 32 characters (48 random bytes/hex recommended) |
| `SESSION_TTL_HOURS` | `12` | |
| `OWNER_USERNAME` / `OWNER_PASSWORD` / `OWNER_DISPLAY_NAME` | empty | Only used by `owner:create`; login/display name come from the database owner document. Changing username does not rename an existing owner. Keep dashboard values in sync for future runs. |
| `TRUST_PROXY` | off | `1` behind one proxy hop |
| `COOKIE_SECURE` | auto (`true` in production) | Override only for plain-HTTP checks |
| `BACKUP_DIR` | `backups` | Point at durable storage |
| `CHROME_PATH` | auto-detect | Optional; PDFKit fallback without Chrome |
| `VITE_API_URL` (client build) | `http://127.0.0.1:5000/api` | `/api` behind the Vercel/nginx proxy (same-origin keeps the Lax session cookie first-party) |

---

## 5. Upgrade procedure

1. Back up first: Admin → Backup download, plus a `mongodump` of the database.
2. Pull the new code / image.
3. Run checks in a staging checkout: `npm --prefix server test`,
   `npm --prefix client test`, `npm --prefix server run content:validate` and
   `npm --prefix client run build` (or `npm run prod:check` for all four).
4. Rebuild and restart (`docker compose up --build -d` or `pm2 restart ecosystem.config.cjs`); on Vercel
   redeploy after frontend changes, and on Render deploy the new commit.
5. Open `/api/health`, the learner home page and `/admin/login`; check owner display name/placeholder and
   perform the manual browser checklist in `testing-and-qa-debugging.md` when possible.

Schema changes are additive; restore from the backup if a migration ever goes wrong.

---

## 6. Security checklist

- [ ] `JWT_SECRET` is unique and at least 32 characters (48 bytes recommended).
- [ ] Owner password is strong and not the sample value.
- [ ] `ALLOWED_ORIGINS` lists only the real origin(s); for production Compose it is exported in the shell.
- [ ] HTTPS is terminated in front of the app; `COOKIE_SECURE` stays true.
- [ ] Real `.env` / `.env.production` files are not committed (`.gitignore` covers them); example files
      contain placeholders only.
- [ ] Any credential ever exposed in Git, examples, chat or logs has been rotated, and the tracked example
      no longer contains it (history may still retain old commits).
- [ ] MongoDB is not exposed publicly (Compose does not publish port 27017); Atlas access is restricted.
- [ ] `server/backups/` is on durable, access-controlled storage and backups include optional content study
      state when present.
- [ ] `npm --prefix server test`, `npm --prefix client test`, `content:validate` and the client build pass
      before deploying; tests never use the production/test database incorrectly.
- [ ] Render `OWNER_*` dashboard values are updated when rotating owner credentials for future
      `owner:create` runs; login is verified with the database owner document only.
- [ ] Vercel is redeployed after frontend changes; the Playwright matrix covers Chromium at 320–3840 px,
      but physical-device and screen-reader QA is still an explicit pending item, not assumed from a
      passing build.

---

## 7. Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| Login succeeds but `/api/auth/me` is 401 | Cookie blocked: use one origin spelling (`localhost` vs `127.0.0.1`), keep HTTPS with `Secure` cookies, and allow cookies for the host. |
| `403 FORBIDDEN_ORIGIN` | Add the exact origin (scheme + host + port) to `ALLOWED_ORIGINS`, restart. |
| `503 DB_UNAVAILABLE` | MongoDB is down or `MONGODB_URI` is wrong; check `docker compose ps` / `mongosh`. |
| `503 AUTH_NOT_CONFIGURED` | `JWT_SECRET` missing or shorter than 32 characters. |
| Login rate-limited everywhere | The in-memory limiter sees the proxy IP; keep `TRUST_PROXY=1` so real client IPs are used. |
| PDF export has no styling | Chrome/Chromium is absent in the container; PDFKit fallback ran. Mount a browser and set `CHROME_PATH` for the richer renderer. |
| Client shows "Could not reach the API" | `VITE_API_URL` was wrong at build time; rebuild/redeploy the client after changing it. |
| Login succeeds but the owner stays signed out | The frontend and API are on different sites; use the same-origin `/api` rewrite so the `SameSite=Lax` session cookie is sent. |
| Login fails after changing `OWNER_USERNAME` in env | Env values are for `owner:create`; login uses the database owner document and `owner:create` does not rename an existing owner | Keep the existing DB username, or back up and update/replace the owner document deliberately; reset same username with `-- --force`. |
| Production frontend looks stale | Vercel build inlined old code/`VITE_` value or was not redeployed | Redeploy the Vercel project after the commit/env change. |
| `/admin/login` placeholder differs from owner username | Placeholder is only a deployment hint; server normalises and validates the submitted username against the DB owner | Use the configured owner credentials; the placeholder is not used for authentication or validation. |
| Dark theme contrast/layout looks wrong in a browser | Automated token tests passed but visual QA was not run; CSS build or stale deploy may differ | Rebuild/redeploy, run `npm --prefix client test`, and perform the manual QA checklist at 390/768/1024/1440 px; report findings in `PROGRESS.md`. |

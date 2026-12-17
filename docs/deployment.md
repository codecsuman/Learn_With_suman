# Deployment

Two supported paths:

- **Docker Compose (recommended):** MongoDB + API + nginx-served client in three containers.
- **Native + PM2:** MongoDB and Node.js on the host, PM2 for the API, any static host for the client.

The app is single-owner and local-first. It does not need an external account or an AI API key.
Never deploy it with the test database or with a committed `.env`.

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

`server/.env.production` is not committed. It is built from `server/.env` plus production
overrides (Atlas URI, `NODE_ENV=production`, `TRUST_PROXY=1`, `COOKIE_SECURE=true`). Keep the
Atlas password out of chat, screenshots and Git; rotate it if it is ever exposed.

### 2.1 Configure the API

```powershell
Copy-Item server\.env.production.example server\.env
```

Edit `server/.env`:

| Variable | Production value |
| --- | --- |
| `JWT_SECRET` | the generated 48-byte hex secret |
| `OWNER_USERNAME` / `OWNER_PASSWORD` / `OWNER_DISPLAY_NAME` | your owner credentials |
| `ALLOWED_ORIGINS` | the exact browser origin, e.g. `https://learn.example.com` |
| `MONGODB_URI` | overridden by Compose to `mongodb://mongo:27017/lms` |

`ALLOWED_ORIGINS` can also be passed in the shell when starting Compose; it defaults to
`http://localhost:8080,http://127.0.0.1:8080`.

### 2.2 Start the stack

```powershell
docker compose up --build -d
docker compose ps
```

Open `http://localhost:8080` (learner) or `http://localhost:8080/admin/login` (owner).

### 2.3 Create the owner once

```powershell
docker compose exec server node scripts/create-owner.js
```

Re-running is safe; add `-- --force` only when you intend to replace the stored password hash.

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

JSON backups are created from **Admin → Backup**. Also keep periodic `mongodump` copies of the
volume for disaster recovery. Editing course files on the host is picked up after a page refresh
(or **Reload and validate** in the Content Manager) because the mount is live.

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

## 3. Native install + PM2

Prerequisites: Node.js 22 (`.nvmrc`), MongoDB running locally, and a static host for the client.

### 3.1 API

```powershell
npm --prefix server install --omit=dev
Copy-Item server\.env.example server\.env
# edit server/.env: NODE_ENV=production, JWT_SECRET, owner, ALLOWED_ORIGINS, TRUST_PROXY=1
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
$env:VITE_API_URL="https://learn.example.com/api"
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
| `JWT_SECRET` | empty | Required; at least 32 characters |
| `SESSION_TTL_HOURS` | `12` | |
| `OWNER_USERNAME` / `OWNER_PASSWORD` / `OWNER_DISPLAY_NAME` | empty | Only used by `owner:create` |
| `TRUST_PROXY` | off | `1` behind one proxy hop |
| `COOKIE_SECURE` | auto (`true` in production) | Override only for plain-HTTP checks |
| `BACKUP_DIR` | `backups` | Point at durable storage |
| `CHROME_PATH` | auto-detect | Optional; PDFKit fallback without Chrome |
| `VITE_API_URL` (client build) | `http://127.0.0.1:5000/api` | `/api` behind the nginx proxy |

---

## 5. Upgrade procedure

1. Back up first: Admin → Backup download, plus a `mongodump` of the database.
2. Pull the new code / image.
3. Run the server test suite and content validation in a staging checkout:
   `npm --prefix server test` and `npm --prefix server run content:validate`.
4. Rebuild and restart (`docker compose up --build -d` or `pm2 restart ecosystem.config.cjs`).
5. Open `/api/health`, the learner home page and `/admin/login`.

Schema changes are additive; restore from the backup if a migration ever goes wrong.

---

## 6. Security checklist

- [ ] `JWT_SECRET` is unique and at least 32 characters.
- [ ] Owner password is strong and not the sample value.
- [ ] `ALLOWED_ORIGINS` lists only the real origin(s).
- [ ] HTTPS is terminated in front of the app; `COOKIE_SECURE` stays true.
- [ ] `server/.env` is not committed (`.gitignore` already covers it).
- [ ] MongoDB is not exposed publicly (Compose does not publish port 27017).
- [ ] `server/backups/` is on durable, access-controlled storage.
- [ ] `npm --prefix server test`, `content:validate` and the client build pass before deploying.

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
| Client shows "Could not reach the API" | `VITE_API_URL` was wrong at build time; rebuild the client after changing it. |

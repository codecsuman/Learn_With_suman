<!-- ===================== HEADER BANNER ===================== -->
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24,30&height=230&section=header&text=Learn%20With%20Suman&fontSize=60&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Your%20Personal%20MERN%20Learning%20Management%20System&descAlignY=60&descSize=20" alt="Learn With Suman banner" />

<a href="https://client-five-tawny-26.vercel.app/">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=10B981&center=true&vCenter=true&width=700&lines=Study+smarter.+Save+every+answer.;Java+%2B+DSA+%2B+Placement+Preparation;1204+Learning+Topics+%7C+61+Modules;Paste.+Organize.+Revise.+Export." alt="Typing animation" />
</a>

<br/>

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-Open_App-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://client-five-tawny-26.vercel.app/)
[![Backend](https://img.shields.io/badge/⚙️_API-Render-6366F1?style=for-the-badge&logo=render&logoColor=white)](https://learn-with-suman.onrender.com/api/health)
[![Database](https://img.shields.io/badge/🍃_DB-MongoDB_Atlas-16A34A?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-279_passing-success?style=flat-square&logo=checkmarx&logoColor=white)
![License](https://img.shields.io/badge/License-Personal-orange?style=flat-square)

</div>

---

## 🌈 About The Project

**Learn With Suman** is a personal Learning Management System built with the **MERN stack**.

Paste a formatted answer from any AI chat, organize it by **Skill → Module → Question**, then study it, search it, revise it, export it and back it up. 🎓

> 💡 **One owner. One database. No AI API keys. No paid services.**

### 🔗 Live Links

| 🌐 Part | 🔗 Link |
|---|---|
| 🎨 Frontend (Vercel) | [client-five-tawny-26.vercel.app](https://client-five-tawny-26.vercel.app/) |
| ⚙️ Backend (Render) | [learn-with-suman.onrender.com](https://learn-with-suman.onrender.com) |
| ❤️ Health Check | [/api/health](https://learn-with-suman.onrender.com/api/health) |

> ⏳ **Note:** The backend runs on a free plan and may sleep. The first load can take **30–60 seconds**.

---

## 📊 Project At A Glance

<div align="center">

| 📚 Parts | 🧩 Modules | 🎯 Learning Topics | 📄 Markdown Files | ✅ Tests |
|:---:|:---:|:---:|:---:|:---:|
| **6** | **61** | **1204** | **1316** | **279** |

</div>

Automated verification currently covers **242 server tests** (54 suites, `lms_test`), **47 client
tests** and **70 Chromium browser tests** (responsive layouts, accessibility, note boards and owner
workflows). The route matrix covers 320–3840 px in both themes, with extra sidebar/note checks up
to 5120 px. Physical devices, Firefox/WebKit and screen readers
remain unverified.

---

## ✨ Features

### 📖 Learning & Reading
- 🗂️ **Skill → Module → Question** hierarchy with breadcrumbs and prev/next buttons
- 🎨 **5 module types:** `qa`, `notes`, `cheatsheet`, `roadmap`, `prompt`
- 🧼 Clean answer rendering: headings, tables, lists, images and code blocks with a **Copy** button
- 💻 **Syntax highlighting** for fenced code (Java, Spring, JavaScript, Python, SQL and more) with a dark code palette
- 🔎 **Global search** across database answers and course articles
- 💬 **Prompt library** with tag filters and exact copy
- 🌙 **Light / Dark theme**, mobile friendly, keyboard friendly
- 🎨 **Page-aware palette** — light mode is frozen by a snapshot test; dark mode uses distinct charcoal families per learner page, a shared charcoal admin foundation, a centralized route map and a validated WCAG contrast target

### 📘 Hybrid Courses (File + Database)
- ☕ **Java + DSA + Placement Preparation** course: 6 parts, 61 modules
- 📑 GeeksforGeeks-style reader with sticky syllabus, table of contents and reading progress bar
- ✅ Done, ⭐ Favorite, 📝 Private notes and 🔁 Revision for every article
- 🗒️ Browser notes at the end of lessons, modules and submodules: multiple reminders, titles,
  colors, pinning, search, copy, text downloads and undo delete. Existing single notes are preserved.
- 🛠️ Owner **Content Manager** with preparation tracker and validation

### 🔐 Accounts (optional)
- 🌐 **Browse as a guest** — no sign-up needed; your notes stay in this browser session only
- 👤 **Free optional account** — sign up at `/login` to keep notes, favorites and progress on the server
- 🔑 Secure owner login (bcrypt + HttpOnly cookie); the owner signs in at `/admin/login` (or `/login`)
  and sees everything users see, plus the admin studio
- 👁️ **Learner studio** (owner only) — review every registered user's stored notes and progress

### 🛠️ Admin
- ✍️ Rich editor (TipTap) with **Paste Markdown** and live **Preview**
- 📥 Bulk import from JSON, Markdown and plain text
- 💾 Backup and restore with a safety snapshot

### 📤 Export
- 📕 **PDF**
- 📘 **Word (.docx)**
- 📙 **PowerPoint (.pptx)**

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| 🎨 Frontend | React 18, Vite 5, React Router 6, Axios, Tailwind CSS 3 |
| ✍️ Editor | TipTap 2, DOMPurify, Marked, highlight.js, Lucide Icons |
| ⚙️ Backend | Node.js 20+, Express 4, Mongoose 8, Helmet, CORS |
| 🔐 Auth | JWT (HttpOnly cookie), bcryptjs |
| 🗄️ Database | MongoDB (local) / MongoDB Atlas (production) |
| 📤 Exports | puppeteer-core, pdfkit, docx, pptxgenjs |
| 🧪 Testing | Node `node:test`, supertest, Vite production build |
| ☁️ Hosting | Vercel (frontend) + Render (backend) + Atlas (database) |

---

## 🏗️ How It Works

```text
┌────────────────────────┐        HTTPS         ┌─────────────────────────┐
│  React + Vite (Vercel) │ ───────────────────▶ │  Express API (Render)   │
│  Learner + Admin UI    │ ◀─────────────────── │  Public reads           │
└────────────────────────┘     JSON / files     │  Owner-only writes      │
                                                └───────────┬─────────────┘
                                                            │
                          ┌─────────────────────────────────┼───────────────┐
                          ▼                                                 ▼
              ┌──────────────────────┐                      ┌──────────────────────────┐
              │  MongoDB Atlas       │                      │  server/content/courses/ │
              │  Skills, Questions,  │                      │  Markdown + JSON files   │
              │  Study state         │                      │  (Java course)           │
              └──────────────────────┘                      └──────────────────────────┘
```

**Core ideas** 💡
- 📦 Database content and file content live **side by side**.
- 🛡️ The server is the source of truth. Everything is validated and sanitized there.
- 🔒 Study data (notes, progress) is private to your account — accounts store it on the server, guests keep it in the browser session.
- 🚫 No secrets in the client. The only client variable is `VITE_API_URL` (optional; production uses the same-origin `/api` proxy).

---

## 🚀 Quick Start (Local)

### 1️⃣ Clone the project
```bash
git clone https://github.com/codecsuman/Learn_With_suman.git
cd Learn_With_suman
```

### 2️⃣ Install dependencies
```bash
npm --prefix server install
npm --prefix client install
```

### 3️⃣ Create environment files
```bash
# Windows PowerShell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env

# Mac / Linux
cp server/.env.example server/.env
cp client/.env.example client/.env
```

### 4️⃣ Generate a secret key
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
Paste the result as `JWT_SECRET` in `server/.env`.

### 5️⃣ Create the owner account (one time)
Set `OWNER_USERNAME`, `OWNER_PASSWORD` and optionally `OWNER_DISPLAY_NAME` in `server/.env`, then run:
```bash
npm --prefix server run owner:create
```
`OWNER_USERNAME` is stored normalised (for example `Suman` → `suman`). The script creates the owner if
the username is new, refuses to overwrite an existing one unless `--force` is passed, and never prints the
password. Sign-in authenticates against the database owner document; the admin login placeholder is only
a hint. To reset the password for the same username, use
`npm --prefix server run owner:create -- --force`.

### 6️⃣ Run the app (two terminals)
```bash
# Terminal A: backend
npm --prefix server run dev

# Terminal B: frontend
npm --prefix client run dev
```

Open 👉 **http://127.0.0.1:5173**

---

## 🔧 Environment Variables

### ⚙️ Backend (`server/.env`)

| Name | Example | Purpose |
|---|---|---|
| `NODE_ENV` | `production` | Environment |
| `HOST` | `0.0.0.0` | Bind address |
| `PORT` | `5000` | API port |
| `MONGODB_URI` | `your-mongodb-uri` | Database connection |
| `MONGODB_URI_TEST` | `mongodb://127.0.0.1:27017/lms_test` | Isolated test database; name must end with `_test` |
| `ALLOWED_ORIGINS` | `https://client-five-tawny-26.vercel.app` | CORS allow-list (with `https://`, comma-separated) |
| `JWT_SECRET` | `48+ random hex characters` | Session signing key |
| `SESSION_TTL_HOURS` | `12` | Login session length |
| `COOKIE_SECURE` | `true` | Secure cookies in production |
| `TRUST_PROXY` | `1` | Needed behind Render/nginx |
| `OWNER_USERNAME` | `your-owner-name` | Used once by `owner:create` |
| `OWNER_PASSWORD` | `your-strong-password` | Used once by `owner:create` |
| `OWNER_DISPLAY_NAME` | `Your Name` | Optional display name returned by `/api/auth/me` |

### 🎨 Frontend (`client/.env`)

| Name | Example |
|---|---|
| `VITE_API_URL` | `/api` in production (Vercel proxies it to Render via `client/vercel.json`); `http://127.0.0.1:5000/api` or unset for local dev |

> ⚠️ **Never** put secrets in `VITE_` variables. Vite puts them inside the browser code.
> ⚠️ **Never** commit real `.env` files to GitHub.

---

## ☁️ Deployment Guide

### 🟣 Backend on Render
1. Create a **Web Service** from your GitHub repo.
2. Root directory: `server` · Build: `npm install` · Start: `npm start`
3. Add all backend environment variables (including `MONGODB_URI`, `JWT_SECRET`, `ALLOWED_ORIGINS`,
   `TRUST_PROXY=1`, `COOKIE_SECURE=true`, `SESSION_TTL_HOURS`; keep `OWNER_*` in the dashboard too if you
   plan to run `owner:create` there later — login itself uses the database owner document).
4. In **MongoDB Atlas → Network Access**, allow `0.0.0.0/0` (or restrict to the backend egress address).

### 🔺 Frontend on Vercel
1. Import the repo, set root directory to `client`.
2. Framework: **Vite** · Build: `npm run build` · Output: `dist`
3. Set `VITE_API_URL` = `/api` (or leave it unset). The `client/vercel.json` rewrite proxies `/api/*` to the Render API, so the session cookie stays first-party. Do **not** point it at the Render origin directly: the login cookie is `SameSite=Lax` and will not be sent cross-site.
4. **Redeploy** after every change to a `VITE_` variable or frontend code.

### ✅ Final check
- Open `/api/health` on your backend. It should say `ok` with `db.state = connected`.
- Open the Vercel site and confirm the library loads.
- If you rotated the owner username in the database, update the Render dashboard `OWNER_*` variables for
  future `owner:create` runs; running `owner:create` with a new username creates a new owner document
  instead of renaming the existing one. Back up first. Never put real secrets in Git or chat.

See [`docs/deployment.md`](docs/deployment.md) for Docker, PM2, Atlas, HTTPS and hosted-deployment notes.

---

## 🧪 Tests & Checks

```bash
npm --prefix server test                   # 242 server tests (54 suites, lms_test)
npm --prefix client test                   # 47 client tests, including note storage and migration
npm --prefix client run test:browser       # Playwright responsive/a11y/workflow suites (local Chrome)
npm --prefix client run build              # production build
npm --prefix server run content:validate   # 1384 entities, 0 errors
npm run prod:check                         # validate + server tests + client tests + build
```

The production build passes with lazy route chunks and no chunk-size warning. Browser tests build
their own client against the isolated same-origin API, so a local development API setting cannot
redirect test requests to the real server. The Playwright matrix covers Chromium at 320–3840 px
in both themes, with additional note/sidebar checks up to 5120 px, while
real-device/Firefox/WebKit/screen-reader QA remains manual and is tracked in
[`docs/testing-and-qa-debugging.md`](docs/testing-and-qa-debugging.md).

---

## 🗺️ Project Structure

```text
Learn_With_Suman/
├─ client/                 # React + Vite frontend
│  ├─ src/
│  │  ├─ api/              # Axios client and API functions
│  │  ├─ components/       # Readers, editor, study controls, shared UI
│  │  ├─ pages/            # Home, Courses, Search, Revision, Admin...
│  │  ├─ styles/           # Token layers, page identities, dark theme, feature CSS
│  │  ├─ context/          # Theme, Auth, Study state
│  │  └─ config/           # Route identities, topics, palettes, statuses
│  └─ tests/               # 29 client theme/palette/contrast/highlight tests + fixtures
├─ server/                 # Express backend
│  ├─ content/courses/     # File-based Java course (Markdown + JSON)
│  ├─ scripts/             # owner:create, seed, content tools and reports
│  ├─ src/
│  │  ├─ routes/           # API routes (auth, content, study, backup, exports...)
│  │  ├─ controllers/      # Request handling
│  │  ├─ services/         # Business logic, unified content, exports, backup
│  │  ├─ models/           # Mongoose models + content study state
│  │  └─ middleware/       # Auth, origin check, rate limit
│  └─ tests/               # 242 server tests (54 suites)
├─ docs/                   # Full documentation (start at docs/readme.md)
├─ package.json            # Convenience scripts (prod:check, content tools)
└─ README.md
```

---

## 🔐 Security

- 🔑 Owner account plus optional registered learners, passwords hashed with **bcrypt (cost 12)**
- 🍪 Session in an **HttpOnly** cookie, never readable by JavaScript
- 🧼 All HTML is sanitized on the server **and** in the browser
- 🚦 Login rate limit: 10 failed tries per 15 minutes · sign-up rate limit: 10 tries per hour per IP
- 🌐 Origin check on every write request
- 🙈 Backups never include passwords or secrets

---

## 🛣️ Roadmap

- [x] Owner login and admin dashboard
- [x] Optional learner sign-up (`/login`) with server-side notes and admin review
- [x] Paste editor, bulk import, backup and restore
- [x] Progress, favorites, notes and revision mode
- [x] PDF, Word and PowerPoint export
- [x] Prompt library
- [x] Java + DSA course with 1204 topics
- [x] Live deployment (Vercel + Render + Atlas)
- [x] Syntax highlighting for code blocks
- [x] Charcoal dark theme with frozen light mode and contrast/palette tests
- [ ] Math and diagram support
- [ ] File watcher for instant content refresh
- [ ] Full-part and mixed-source exports

---

## 🧯 Troubleshooting

| ❗ Problem | ✅ Fix |
|---|---|
| `ERR_NETWORK` on the live site | Check `VITE_API_URL` in Vercel (use `/api`), then **redeploy** |
| Login succeeds but you stay signed out | The API is on another site: use the same-origin `/api` proxy so the `SameSite=Lax` session cookie is sent |
| CORS error | `ALLOWED_ORIGINS` must be the exact origin with `https://` and no trailing `/` |
| Backend is slow on first request | Free Render plan sleeps. Wait up to 60 seconds |
| Cannot connect to MongoDB | Allow `0.0.0.0/0` in Atlas Network Access |
| Login works but session is lost | Check cookie `sameSite` and `secure` settings for cross-site hosting |
| Vercel `VITE_` warning | Safe to ignore for a public API URL |

---

## 📚 Documentation

Full guides are inside the [`docs/`](./docs) folder; start with [`docs/readme.md`](docs/readme.md) for the reading order.

- **Frontend:** [`client/README.md`](client/README.md), [`client/src/pages/README.md`](client/src/pages/README.md), [`client/src/pages/admin/README.md`](client/src/pages/admin/README.md)
- **Design and theme:** [`docs/design.md`](docs/design.md) — charcoal dark palettes, frozen light tokens, contrast targets and QA limits
- **Architecture and contracts:** [`docs/architecture.md`](docs/architecture.md), [`docs/api.md`](docs/api.md), [`docs/database.md`](docs/database.md), [`docs/integration.md`](docs/integration.md)
- **Setup, deployment and security:** [`docs/setup.md`](docs/setup.md), [`docs/deployment.md`](docs/deployment.md), [`docs/authentication-and-security.md`](docs/authentication-and-security.md)
- **Testing and content:** [`docs/testing-and-qa-debugging.md`](docs/testing-and-qa-debugging.md), [`docs/content-architecture.md`](docs/content-architecture.md), [`docs/content-testing.md`](docs/content-testing.md)
- **Project log:** [`PROGRESS.md`](PROGRESS.md) and [`LMS_Agent_Guide.md`](LMS_Agent_Guide.md)

---

## 👨‍💻 Author

<div align="center">

**Suman Jhanp**
B.Tech IT Student · MERN Stack Developer

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-sumanjhanp.netlify.app-0EA5E9?style=for-the-badge)](https://sumanjhanp.netlify.app)
[![GitHub](https://img.shields.io/badge/GitHub-codecsuman-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/codecsuman)

### ⭐ If you like this project, give it a star! ⭐

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,24,30&height=120&section=footer" alt="footer" />

</div>

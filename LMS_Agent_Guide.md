# LMS_Agent_Guide.md — Master instructions for the coding agent

Personal MERN LMS at `C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman`.
This file is the entry point named in the resume prompt. The detailed documentation lives in [`docs/`](./docs/readme.md).

## Read this before editing

1. `PROGRESS.md` — what is done, what is next, known issues.
2. `docs/project-requirements-document.md` — product contract and acceptance criteria.
3. `docs/feature-development.md` — the 14 phases, post-14 extensions and their status.
4. `docs/architecture.md`, `docs/database.md`, `docs/api.md` — shapes that must not break.
5. `docs/design.md`, `client/README.md` — theme/token architecture, dark palette rules and client tests.
6. `docs/content-architecture.md`, `docs/content-schema.md`, `docs/content-testing.md` — hybrid file-course registry and study contract.
7. The code: `server/src/**`, `client/src/**`, `server/tests/**`, `client/tests/**`.

Compare what `PROGRESS.md` says with what the code does. **The code wins.**

## Working rules

- Work on **one phase at a time**, starting with the first unfinished phase. If the user says "next",
  read `PROGRESS.md` and continue. If all phases are explicitly requested, do them in order, testing each.
- Inspect existing instructions, Git changes, package files, environment examples, models, routes and
  tests first. Preserve the owner's edits and working endpoints. Never assume sample code from an earlier
  chat exists.
- Reuse the project language and package manager: **JavaScript + npm**. PowerShell commands with the
  correct working folder.
- Deliver complete, runnable changes. **No placeholder buttons, fake dashboard counts or hardcoded lessons.**
- Keep database data separate from source. **Never drop, reset or reseed the real `lms` database.** Tests
  use `lms_test` (and the helper refuses non-`_test` names); never point tests at production. Back up and
  document rollback before any destructive change. No secrets or personal learning data in Git or tracked
  docs.
- **Secret hygiene:** real values belong only in ignored `server/.env` / `server/.env.production` or the
  deployment dashboard. Example files (including `server/.env.production.example`) must contain placeholders
  only. Never repeat an exposed credential in docs, chat, logs or `PROGRESS.md`; recommend rotation and treat
  Git history as compromised when something is committed. The `server/backups/` directory is ignored; owner
  backups are written there.
- Update `PROGRESS.md` after each phase/extension: completed work, file paths, commands, test results,
  remaining issues, next action, suggested commit message. No passwords, tokens or Atlas URIs.
- A passing build does not prove a workflow works. Report automated and manual checks separately and
  honestly. Never push or deploy unless asked. Playwright/axe/Lighthouse exist as dev tooling (Chromium
  via local Chrome), so browser QA is now partly automated; physical devices, Firefox/WebKit, screen
  readers and mobile keyboards remain explicit manual/unverified items.
- **Theme contract:** preserve the five-layer token system. Page blocks declare only `--pg*` roles; semantic
  tokens never derive from page identity; dark primitives are centralized (`--dc-*` / `--dk-*`); no
  hardcoded colour literals in JS/JSX; no new `!important`; Tailwind `<alpha-value>` mapping is retained;
  the `lms-theme` storage key and `index.html` pre-paint script are preserved. Light mode is frozen by
  `client/tests/fixtures/lightTheme.snapshot.json` + `lightThemeFreeze.test.js` — do not change light tokens
  without an explicit owner decision and intentional snapshot update. Use charcoal per-page dark palettes,
  the shared admin charcoal foundation and the independent dark code palette; keep WCAG contrast targets,
  luminance hierarchy and the blue-channel safeguard passing in `pageThemes.test.js`.

## Product contract

The first successful workflow:
**Admin → Java → Module 1 "Java Fundamentals" → Add Question → "What is Java?" → paste a formatted answer →
Save → View as learner.** Refresh, restart the server: the answer is still there.

- One source of truth per content kind: MongoDB for website-editable content, owners and private study
  state (including `contentstudystates` for file articles); the Markdown/JSON registry under
  `server/content/` for the code-authored Java/DSA course. A successful save/registry change is readable on
  the next fetch/request-driven rescan; no client content cache is authoritative.
- A login expiring, a browser closing or an agent running out of tokens must **never** delete content.
- Unsaved edits warn before reload/close and when Cancel is pressed. A session-expiry redirect loses text
  that was never saved (known limit); local disk loss needs a separate backup.
- Public reading for published content (local or hosted Vercel + Render + Atlas); owner login required for
  every database write, backup, owner content/report, admin status and private study data. The admin login
  username placeholder is only a deployment hint — the single database owner document (normalised username,
  `OWNER_DISPLAY_NAME` display name) is authoritative. `owner:create` does not rename an existing owner;
  keep exactly one owner and back up before credential changes.
- No AI API key, external account or paid service. Deployment/CI (Vercel, Render, Atlas, Docker/nginx, PM2,
  GitHub Actions) is supported; CI runs content validation, server tests, client tests and client build.

## Stack

Express 4 · Node 20+ · Mongoose 8 · MongoDB/Atlas · React 18 · Vite 5 · React Router 6 · Axios ·
Tailwind 3 · Lucide · TipTap 2 + marked (admin editor, lazy chunk) · DOMPurify · highlight.js (lazy syntax
highlighting) · sanitize-html (server) · PDFKit / puppeteer-core / docx / pptxgenjs (exports). Local
fonts/system stack only; no telemetry, CDN or AI provider.

## Ports and defaults

| Thing | Value |
| --- | --- |
| API | `http://127.0.0.1:5000/api` |
| UI | `http://127.0.0.1:5173` |
| Database | `mongodb://127.0.0.1:27017/lms` |
| Test database | `mongodb://127.0.0.1:27017/lms_test` |

## Phase map

| # | Phase | Status |
| --- | --- | --- |
| 1 | Backend + MongoDB + read API + React read UI | ✅ |
| 2 | Owner login + admin dashboard | ✅ |
| 3 | Admin content management + paste editor | ✅ |
| 4 | Learner experience + search | ✅ |
| 5 | PDF / Word / PowerPoint export | ✅ (UI checks unverified) |
| 6 | Five module types | ✅ (UI checks unverified) |
| 7 | Backup and restore | ✅ (UI checks unverified) |
| 8 | Progress | ✅ (UI checks unverified) |
| 9 | Favorites | ✅ (UI checks unverified) |
| 10 | My notes | ✅ (UI checks unverified) |
| 11 | Revision mode | ✅ (UI checks unverified) |
| 12 | Bulk import | ✅ (UI checks unverified) |
| 13 | Prompt library | ✅ (UI checks unverified) |
| 14 | Release checks and handoff | ✅ (automated checks; browser checks unverified) |

Current state (verified 2026-12-19): **all 14 feature phases are implemented** plus post-14 extensions:

- **Hybrid file courses + Content Manager:** 6 parts, 61 modules, 1316 Markdown files (1204 published
  learning articles, 112 references), 0 pending topics; `npm --prefix server run content:validate` reports
  **1384 entities, 0 errors**. Unified `/api/content` reads, owner drafts/report, course reader/Content
  Manager.
- **Hybrid content study:** `ContentStudyState` / `contentstudystates` for permanent `file:` content IDs,
  owner-only `/api/study/content/:contentId` routes, merged progress/favorites/revision/search, and optional
  `contentStudyStates` in backup export/validate/restore.
- **Syntax highlighting:** lazy local `highlight.js` pipeline with supported languages, escaping and dark
  code palette; Copy preserves original bytes.
- **Admin system status:** owner-only `/api/admin/system` + `/admin/api` status page.
- **Charcoal dark theme redesign:** five-layer token architecture, frozen light snapshot, centralized dark
  primitives, 16-token dark `--pg*` blocks, distinct learner palettes, shared admin foundation, dark code
  palette, contrast/luminance/blue-channel tests. Light mode unchanged/frozen.
- **Responsive/performance extension:** mobile-first layout fixes (drawers as native dialogs with focus
  containment, short-height dialogs, safe areas, 16 px inputs, 44 px touch targets, local code/table
  scrolling), lazy-loaded routes, shared in-flight request pool, stale-response guards, leaner content
  reads, and Playwright/axe/Lighthouse tooling. See `docs/responsive-performance-audit.md`.
- **Owner credentials/display name:** single owner document with normalised username and
  `OWNER_DISPLAY_NAME`; sign-in hint updated in client code; production login verified without recording
  secrets. Render dashboard `OWNER_*` variables should be kept in sync for future `owner:create` runs; the
  login placeholder is only a hint.

Automated checks: **187 server tests / 37 suites pass** on `lms_test`, **34 client tests pass** (7 files),
content validation **1384/0 errors**, and the client production build passes (**1837 modules**, main JS
294.36 kB / gzip 93.88 kB, lazy editor 437.14 kB / gzip 138.31 kB, CSS 84.85 kB / gzip 16.75 kB; no
chunk-size warning). Playwright + axe pass in Chromium (local Chrome): the responsive matrix covers 17
widths (320–3840 px) in both themes, plus drawer/dialog/keyboard/a11y checks and 4 workflow regressions
(create/edit/delete, study persistence, import, backup/restore, retry/empty states). Browser UI checks
B19–B49 remain **unverified** on real devices, Firefox/WebKit and screen readers. `mongodump`/
`mongorestore` are not installed on this machine — the owner-only JSON backup/restore
(`/admin/backup`, `/api/backup/*`) is the implemented backup path; `server/backups/` is git-ignored.
ESLint is configured (`eslint.config.mjs`, `npm run lint`).

## Commands

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install
npm --prefix client install
npm --prefix server run dev          # terminal A
npm --prefix client run dev          # terminal B
npm --prefix server test             # 187 tests / 37 suites, lms_test only
npm --prefix client test             # 34 theme/palette/contrast/highlight/request-pool tests
npm --prefix client run test:browser # Playwright responsive/a11y/workflow suites (local Chrome)
npm --prefix server run content:validate   # 1384 entities, 0 errors expected
npm --prefix client run build        # production build
npm run prod:check                   # validate + server tests + client tests + build
npm --prefix server run seed:sample  # idempotent demo data, never deletes
# one-time owner bootstrap (reads ignored env OWNER_USERNAME / OWNER_PASSWORD / OWNER_DISPLAY_NAME):
npm --prefix server run owner:create
npm --prefix server run owner:create -- --force   # reset same normalised username only
```

The root `content:validate` wrapper appends `--`; if forwarding options is needed, call the server script
directly (plain `npm --prefix server run content:validate` is the documented current check). Never run
tests against production; `MONGODB_URI_TEST` must end in `_test`.

## Required reply after each phase

1. Phase number and verdict: **passed / partially passed / blocked**.
2. Behaviour implemented + files changed.
3. Exact PowerShell commands and environment changes.
4. Checks run with actual results, and checks still unverified.
5. Short browser test path with expected results.
6. `PROGRESS.md` updated + next phase identified.

## Data safety protocol

```powershell
# back up before any script that writes or deletes
mongodump --uri="mongodb://127.0.0.1:27017/lms" --out="server\backups\dump-$(Get-Date -Format yyyyMMdd-HHmmss)"

# rehearse a restore into a separate database first
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="lms.*" --nsTo="lms_restore.*" "server\backups\dump-YYYYMMDD-HHMMSS\lms"
```

Before owner/content changes also take an owner-only JSON backup (`/api/backup/export`), which includes
skills/modules/questions, database study state and optional file-article `contentStudyStates` (never
owners/password hashes/tokens). Existing owner backups live under ignored `server/backups/`. Never record
their secrets in docs or `PROGRESS.md`. If any real credential was ever committed in an example file, remove
it from the tip and recommend rotating it; history remains compromised until rotated.

## Resume prompt for a fresh session

> Read `LMS_Agent_Guide.md` and `PROGRESS.md`, inspect the repository, and compare the last recorded result
> with the actual code. Preserve existing data and edits. Finish any incomplete checks from the last phase,
> then implement the next unfinished phase.

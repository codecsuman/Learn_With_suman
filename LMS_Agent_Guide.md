# LMS_Agent_Guide.md — Master instructions for the coding agent

Personal MERN LMS at `C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman`.
This file is the entry point named in the resume prompt. The detailed documentation lives in [`docs/`](./docs/readme.md).

## Read this before editing

1. `PROGRESS.md` — what is done, what is next, known issues.
2. `docs/project-requirements-document.md` — product contract and acceptance criteria.
3. `docs/feature-development.md` — the 14 phases and their status.
4. `docs/architecture.md`, `docs/database.md`, `docs/api.md` — shapes that must not break.
5. The code: `server/src/**`, `client/src/**`, `server/tests/**`.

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
  use `lms_test`. Back up and document rollback before any destructive change. No secrets or personal
  learning data in Git.
- Update `PROGRESS.md` after each phase: completed work, file paths, commands, test results, remaining
  issues, next action, suggested commit message. No passwords or tokens.
- A passing build does not prove a workflow works. Report automated and manual checks separately and
  honestly. Never push or deploy unless asked.

## Product contract

The first successful workflow:
**Admin → Java → Module 1 "Java Fundamentals" → Add Question → "What is Java?" → paste a formatted answer →
Save → View as learner.** Refresh, restart the server: the answer is still there.

- One MongoDB source of truth. A successful save is readable on the next fetch; client caches are
  invalidated after writes.
- A login expiring, a browser closing or an agent running out of tokens must **never** delete content.
- Unsaved edits warn before reload/close and when Cancel is pressed. A session-expiry redirect loses text
  that was never saved (known limit); local disk loss needs a separate backup.
- Public reading on loopback; owner login required for every write, backup and private study data.
- No AI API key, external account or paid service.

## Stack

Express 4 · Node 20+ · Mongoose 8 · MongoDB · React 18 · Vite 5 · React Router 6 · Axios · Tailwind 3 ·
Lucide · TipTap 2 + marked (admin editor) · sanitize-html (server). Local fonts/system stack only.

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

Current state: **all 14 feature phases are implemented**. 143 automated API tests pass on `lms_test`; the
client production build passes; `node --check` passes on all server JS files; the Phase 14 release suite
covers the J1 journey, study/privacy/exports, import and backup round trip, and guards end-to-end. Browser
UI checks B19–B49 remain unverified because no desktop browser was connected. `mongodump`/`mongorestore`
are not installed on this machine — the app's owner-only JSON backup/restore (`/admin/backup`,
`/api/backup/*`) is the implemented backup path. There is no ESLint config; syntax check + build + tests
are the lint-equivalent checks.

## Commands

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"
npm --prefix server install
npm --prefix client install
npm --prefix server run dev          # terminal A
npm --prefix client run dev          # terminal B
npm --prefix server test             # lms_test only
npm --prefix client run build
npm --prefix server run seed:sample  # idempotent demo data, never deletes
```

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

## Resume prompt for a fresh session

> Read `LMS_Agent_Guide.md` and `PROGRESS.md`, inspect the repository, and compare the last recorded result
> with the actual code. Preserve existing data and edits. Finish any incomplete checks from the last phase,
> then implement the next unfinished phase.

# Agent Instructions — Personal MERN LMS

This file is the working agreement for any AI agent (or future me) editing this repository.

## 1. Read order before changing code

1. `README.md` — how to run it.
2. `PROGRESS.md` — what is finished, what is next, known issues.
3. `docs/project-requirements-document.md` and `docs/feature-development.md` — the phase contract.
4. `docs/architecture.md`, `docs/database.md`, `docs/api.md` — the shapes you must not break.
5. The actual code: `server/src/**`, `client/src/**`, `server/tests/**`.

Compare what `PROGRESS.md` claims with what the code actually does. The code wins.

## 2. Phase discipline

- Work on **one phase at a time**, starting with the first unfinished phase.
- Implement, run checks, fix, then stop and report using the template in section 8.
- If the user says "next", read `PROGRESS.md`, pick the next unfinished phase, continue.
- If the user explicitly requests all phases, run them in order, testing each before moving on.

## 3. Non-negotiable rules

1. **Never delete, drop, reset or reseed the real database** (`lms`). Tests use `lms_test`.
2. **No unauthenticated write endpoints**, not even "temporary" ones. Writes land in Phase 3 behind the
   Phase 2 owner session.
3. **No placeholder UI.** No fake counts, no dead buttons, no hardcoded lessons. If a control is not wired
   yet, it does not ship.
4. **No secrets in Git.** `.env` files are ignored; `.env.example` holds placeholders only.
5. **Preserve existing work.** Check for uncommitted changes and existing endpoints before editing. Do not
   rename fields or routes that already work without documenting a migration.
6. **Back up before destructive changes.** JSON export plus `mongodump`, with a documented rollback.
7. **Report failures honestly.** "Build passed" is not "workflow works". Separate automated from manual
   checks.
8. **Never push or deploy** unless explicitly asked.

## 4. Coding standards

### Server (JavaScript, ESM, Node 20+)
- `import`/`export`, no CommonJS.
- One router file per resource; controllers thin; reusable logic in `services/`.
- Validation before touching Mongoose. Return `{ data }` / `{ error: { code, message } }` only.
- Wrap async handlers with `asyncHandler`; never `try/catch` per handler for control flow.
- Indexes are declared in the schema and justified in a comment.
- No `console.log` for request logging in production paths — use the small logger in `src/utils/logger.js`.

### Client (React 18, Vite, Tailwind)
- Function components + hooks. No class components.
- Data fetching through `useApiResource` + `api/*` modules only. No `fetch` in components.
- Every fetched region: `loading`, `error` (with Retry), `empty`, `data`.
- Tailwind utility classes; tokens come from `tailwind.config.js`, no hardcoded hex in components.
- Accessible markup: labels, `aria-*`, focus rings, keyboard handlers.
- Files: `PascalCase.jsx` for components/pages, `camelCase.js` for utilities.

### Naming
- Collections: plural lower-case (`skills`, `modules`, `questions`, `studystates`, `owners`).
- API JSON: camelCase (`skillId`, `moduleCount`, `createdAt`).
- Routes: kebab-case where multi-word (`/api/backup/export`).

## 5. Definition of done for a phase

- [ ] Feature works end-to-end in the browser against real MongoDB data.
- [ ] Server validation covers the new fields; errors have stable codes.
- [ ] Loading / empty / error / retry states exist for new fetches.
- [ ] Keyboard + theme checks done for new UI.
- [ ] Automated tests added or updated and actually run.
- [ ] `PROGRESS.md` updated (completed work, files, commands, results, remaining issues, next action,
      commit message suggestion).
- [ ] Docs updated if a contract changed (`api.md`, `database.md`).

## 6. Data safety protocol

Before any script that writes or removes records:

```powershell
# 1. logical backup
mongodump --uri="mongodb://127.0.0.1:27017/lms" --out="C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman\server\backups\dump-$(Get-Date -Format yyyyMMdd-HHmmss)"

# 2. verify the dump folder is non-empty
Get-ChildItem "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman\server\backups" -Recurse | Measure-Object

# 3. rollback (only if needed)
mongorestore --uri="mongodb://127.0.0.1:27017" --nsFrom="lms.*" --nsTo="lms_restore.*" "<dump>\lms"
```

Restore into `lms_restore` first and compare counts before switching anything.

## 7. Commands

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"

npm --prefix server run dev        # API on 127.0.0.1:5000
npm --prefix client run dev        # UI  on 127.0.0.1:5173
npm --prefix server test           # node:test against lms_test
npm --prefix client run build      # production build check
npm --prefix server run seed:sample  # idempotent demo data (never deletes)
```

## 8. Required report format after each phase

1. Phase number and verdict: **passed / partially passed / blocked**.
2. Behaviour implemented + files changed.
3. Exact PowerShell commands and environment changes.
4. Checks run with actual results; checks still unverified.
5. Short browser test path with expected results.
6. `PROGRESS.md` updated + next phase identified.

## 9. Resume prompt for a fresh session

> Read `LMS_Agent_Guide.md` (or `docs/agents.md`) and `PROGRESS.md`, inspect the repository, and compare
> the last recorded result with the actual code. Preserve existing data and edits. Finish any incomplete
> checks from the last phase, then implement the next unfinished phase.

## 10. Things that have burned us before

- Assuming a build passing means the workflow works — always exercise the real request.
- Trusting client-side sanitisation — sanitise on the server too.
- Using `findOneAndUpdate` without `$set` on partial updates, wiping unrelated study fields.
- Sorting only by `order` — ties reorder randomly; always add `_id`.
- Forgetting `withCredentials` so the session cookie never arrives.
- Testing against `lms` instead of `lms_test`.

# Agent Instructions — Personal MERN LMS

**JavaScript Parts 1-3 published (2027-01-01):** `file:javascript` has **8 parts, 40 modules and 64 planned lessons: 17 published / 47 pending**. Published content is the supplied roadmap, Chapters 1-13 and three part-level project/practice lessons. Parts 2 and 3 add the Product Management and Shopping Cart System (57 exercises) and Modern JavaScript Course Management System (37 exercises). The course and Parts 1-3 are public; Parts 4-8 and the other three Start Here guides remain pending/unpublished. Public JavaScript reads expose **38 entities**. Preparation is **17/64 = 26.56%**; Part 1 is **7/10 = 70%** (three guides pending), Parts 2 and 3 are **100%**, and chapter coverage is **13/35 = 37.1%**. Registry totals are **1632 entities** (186 JSON containers + 1446 Markdown files: **1287 published learning articles**, 112 Java references, **47 pending JavaScript lessons**, 0 pending CSS lessons). Java, HTML, CSS and existing lesson IDs are unchanged. See [JavaScript course structure](javascript-course-structure.md) for IDs and the incremental answer workflow.

This file is the working agreement for any AI agent (or future me) editing this repository.

## 1. Read order before changing code

1. `README.md` — how to run it.
2. `PROGRESS.md` — what is finished, what is next, known issues.
3. `docs/project-requirements-document.md` and `docs/feature-development.md` — the phase contract and post-14 extensions.
4. `docs/architecture.md`, `docs/database.md`, `docs/api.md` — the shapes you must not break.
5. `docs/design.md`, `client/README.md` — five-layer token architecture, dark palettes, frozen light mode and client tests.
6. `docs/content-architecture.md`, `docs/content-schema.md`, `docs/content-testing.md` — hybrid file-course registry and study contract.
7. The actual code: `server/src/**`, `client/src/**`, `server/tests/**`, `client/tests/**`.

Compare what `PROGRESS.md` claims with what the code actually does. The code wins.

## 2. Phase discipline

- The original 14 phases are implemented; post-14 extensions (hybrid file courses/content study, syntax
  highlighting, admin system status, charcoal dark theme with frozen light mode, resizable split panel,
  optional learner accounts, private profile/settings/preferences/avatars, System mode, independent page
  backgrounds, hosted deployment/CI) are also in place. Work on one requested phase/extension at a time.
  Shared client/server preference/background contracts live in `shared/`; account/settings/background
  reference is `docs/account-settings-and-backgrounds.md`.
- Implement, run checks, fix, then stop and report using the template in section 8.
- If the user says "next", read `PROGRESS.md`, pick the next unfinished item, continue.
- If the user explicitly requests all phases, run them in order, testing each before moving on.

## 3. Non-negotiable rules

1. **Never delete, drop, reset or reseed the real database** (`lms` or production Atlas). Tests use
   `lms_test` and the helper refuses databases whose name does not end in `_test`.
2. **No unauthenticated write endpoints**, not even "temporary" ones. Every database/private study/account
   write, owner report, admin/system route and backup operation requires the owner/account session (guest
   checkbox writes require a valid signed `lms_guest` cookie; `/api/study/guest/session` only bootstraps
   that cookie and writes no study data). `/api/account/*` requires `requireAccount`, enforces
   `X-LWS-Account` binding and returns `Cache-Control: private, no-store`.
3. **No placeholder UI.** No fake counts, no dead buttons, no hardcoded lessons. If a control is not wired
   yet, it does not ship.
4. **No secrets in Git or tracked docs.** `.env`, `.env.production` and other real env files are ignored;
   example files hold placeholders only. Never paste a real credential into docs, logs, `PROGRESS.md`, chat
   or an example file. If a credential was ever committed (including in history), remove it from the tip
   and recommend rotation; treat history as compromised.
5. **Preserve existing work.** Check for uncommitted changes and existing endpoints before editing. Do not
   rename fields or routes that already work without documenting a migration.
6. **Back up before destructive changes.** Owner-only JSON export (skills/modules/questions, database study
   state and optional file-article `contentStudyStates`; never owners/users/hashes/tokens/account
   preferences/avatars/guest rows) plus `mongodump` when available (a full dump does include those private
   collections), with documented rollback; backups/owner snapshots stay under ignored `server/backups/`.
   Signed-in accounts can export their own profile/preferences/study/notes via `/api/account/export` (never
   hashes/tokens/avatar bytes). Notifications, account deletion and email/push delivery are not enabled.
7. **Report failures honestly.** "Build passed" is not "workflow works". Separate automated checks from
   manual/device checks, and state unverified real-device/screen-reader QA explicitly.
8. **Never push or deploy** unless explicitly asked.
9. **Protect the theme contract.** Preserve the five-layer token system; page blocks declare only `--pg*`
   roles; semantic tokens never derive from page identity; dark primitives are centralized (`--dc-*` /
   `--dk-*`); no hardcoded colour literals in JS/JSX; no new `!important`; keep Tailwind `<alpha-value>`
   mapping; preserve the `lms-theme` key (`light`/`dark`/`system`) and pre-paint script; light mode is frozen
   by snapshot tests (do not change light tokens without explicit approval and an intentional snapshot
   update). Keep charcoal per-page dark palettes, shared admin charcoal foundation, independent dark code
   palette, WCAG contrast targets, luminance hierarchy and blue-channel safeguard passing. Backgrounds are
   an independent renderer (`themes/background-palette.css`, `pages/background-presets.css`,
   `pages/background-defaults.css`, `layouts/background-effects.css`, shared/backgrounds.js) owning only
   `--page-bg-*`/backdrop variables and must never alter cards, dialogs, semantic or code colours. The four
   new page identities (`profile`, `settings`, `admin-profile`, `admin-settings`; 25 total) reuse frozen
   light roles and are validated separately. Root preference attributes in `components/settings.css` affect
   sizing/spacing/motion only; `prefers-reduced-motion` always wins. Answer/profile/account editors must
   keep unsaved-change guards; no placeholder account controls (notifications/deletion stay explicitly off).
10. **Owner identity:** the single `owners` database document is authoritative (normalised username,
    cost-12 bcrypt hash, optional `displayName` from `OWNER_DISPLAY_NAME`). The login placeholder is only a
    UI hint. `owner:create` is a no-op for an existing normalised username and does not rename existing
    owners; `-- --force` resets the same username only. Back up and keep exactly one owner.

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
- Tailwind utility classes; tokens come from `tailwind.config.js` / CSS variable layers; no hardcoded colour literals in JS/JSX. Use semantic/component tokens, `--pg*` page blocks only, and the independent dark code palette.
- Preserve `index.html`'s pre-paint theme script and `lms-theme` storage key (`light`/`dark`/`system`); use
  `ThemeToggle`/`themeStorage.js`/`ThemeContext` rather than introducing another theme mechanism. Use
  `shared/preferences.js` validation and `context/PreferencesContext.jsx` for account/device preference
  state; background selection goes through `usePageBackground.js`/`shared/backgrounds.js`, not ad-hoc
  colour classes.
- Lazy-load heavy features (TipTap question editor, `highlight.js` languages) and keep Copy output original text.
- Accessible markup: labels, `aria-*`, focus rings, keyboard handlers; automated contrast tests exist, but real-browser visual QA is still manual.
- Files: `PascalCase.jsx` for components/pages, `camelCase.js` for utilities. Client tests live in `client/tests/*.test.js` (node:test, no browser).

### Naming
- Collections: plural lower-case (`skills`, `modules`, `questions`, `studystates`, `contentstudystates`, `owners`, `users`, `noteboards`, `accountpreferences`, `accountavatars`, guest study collections).
- API JSON: camelCase (`skillId`, `moduleCount`, `createdAt`, `sessionVersion`, `avatarVersion`); file content uses permanent `file:<id>` ids and `source`/`href` in merged results.
- Routes: kebab-case where multi-word (`/api/backup/export`, `/api/account/sessions/revoke`); content routes `/api/content`, `/api/content/owner*`, `/api/content/report`, `/api/study/content/:contentId/*`, `/api/admin/system`; private account routes `/api/account/{profile,preferences,password,avatar,stats,export,sessions/revoke}`. Client account pages are `/profile`, `/settings/:section?`, `/admin/profile`, `/admin/settings/:section?`.
- Shared ESM contracts: `shared/preferences.js` (defaults/validation) and `shared/backgrounds.js` (preset/effect/position/direction IDs and per-page defaults; no colour literals).

## 5. Definition of done for a phase

- [ ] Feature works end-to-end in the browser against real MongoDB/file data (or the gap is reported honestly as unverified: physical devices, Firefox/WebKit, screen readers).
- [ ] Server validation covers the new fields; errors have stable codes.
- [ ] Loading / empty / error / retry states exist for new fetches.
- [ ] Keyboard + theme checks done for new UI; light mode unchanged (frozen snapshot), dark palettes/contrast tests pass for any theme-affecting change.
- [ ] Automated tests added or updated and actually run: server `node:test` on `lms_test`, client `node:test` when touching theme/pages/highlighting, `content:validate` when touching file content.
- [ ] `PROGRESS.md` updated (completed work, files, commands, exact results, remaining issues, next action, commit message suggestion) with no secrets.
- [ ] Docs updated if a contract changed (`api.md`, `database.md`, content docs, design/frontend docs as relevant).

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
npm --prefix server test           # 283 tests / 58 suites, against lms_test
npm --prefix client test           # 67 theme/pages/background/preferences/request-pool tests
npm --prefix client run test:browser  # 83 Playwright suite tests (Chromium/local Chrome; lms_browser_test)
npm --prefix server run content:validate   # 1519 entities, 0 errors expected (Java + HTML + all CSS phases published)
npm --prefix client run build      # production build check (1872 modules currently)
npm run lint                       # repository lint check
npm run prod:check                 # validate + server tests + client tests + build
npm --prefix server run seed:sample  # idempotent demo data (never deletes)
npm --prefix server run owner:create         # bootstrap/refresh env owner if absent; no secrets logged
npm --prefix server run owner:create -- --force  # reset the same normalised username only, after backup
```

Current automated status (2027-01-01 CSS previous/next navigation + content-loading audit): **283/283 server
tests (58 suites)**, **70/70 client tests**, content validation **1519/0 errors** (137 containers + 1382
Markdown files; 1270 published learning articles: 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending
CSS lessons), lint passed and production build clean (**1872 modules**). The CSS course is fully published for
all 8 phases (public: 83 CSS entities including skill, 8 parts, 34 modules and 40 articles; tracker 40/40 =
100% with every phase scope at 100%); learning-article navigation follows whole-course syllabus order across
modules/parts. Targeted Playwright Chromium runs after the content-loading audit: `performance.spec.js` 2/2,
`workflows.spec.js` + `account-settings.spec.js` + `layout-overlap.spec.js` 25/25, `responsive.spec.js`
38/38; a single clean full-suite rerun is outstanding. Firefox/WebKit, physical devices and screen readers
remain unverified. CI (`.github/workflows/ci.yml`) runs content validation + server tests and client tests +
client build.

## 8. Required report format after each phase

1. Phase number/extension and verdict: **passed / partially passed / blocked**.
2. Behaviour implemented + files changed.
3. Exact PowerShell commands and environment changes (no secret values).
4. Checks run with actual results (server tests, client tests, browser tests, content validation, build, CI changes); checks still unverified (physical devices, Firefox/WebKit, screen readers separately).
5. Short browser test path with expected results.
6. `PROGRESS.md` updated + next phase/item identified. Flag any removed tracked credential and required rotation without repeating the secret.

## 9. Resume prompt for a fresh session

> Read `LMS_Agent_Guide.md` (or `docs/agents.md`) and `PROGRESS.md`, inspect the repository, and compare
> the last recorded result with the actual code. Preserve existing data and edits. Finish any incomplete
> checks from the last phase, then implement the next unfinished phase.

## 10. Things that have burned us before

- Assuming a build passing means the workflow works — always exercise the real request, and do not claim visual QA from node tests.
- Trusting client-side sanitisation — sanitise on the server too.
- Using `findOneAndUpdate` without `$set` on partial updates, wiping unrelated study fields.
- Sorting only by `order` — ties reorder randomly; always add `_id`.
- Forgetting `withCredentials` so the session cookie never arrives.
- Testing against `lms` instead of `lms_test` / production Atlas.
- Committing a real credential into a tracked `.env.production.example` or docs — examples must be placeholders; a history-exposed credential must be rotated, not just deleted.
- Assuming the login placeholder is validation — the database owner document and normalised username are authoritative, and `owner:create` does not rename owners.
- Editing light tokens, page blocks beyond `--pg*`, semantic page-derived colours, hardcoded JS/JSX colours or adding `!important` — the snapshot/palette/contrast/hygiene tests exist to catch these regressions.
- Treating history docs (`PHASE*`, skeleton/import/syllabus audits) as current without checking current counts (282 server / 58 suites / 67 client / 1519 entities 0 errors / 1270 published learning articles + 112 references + 0 pending CSS lessons / Playwright result in `PROGRESS.md`).
- Leaving closed account-menu `<details>` content laid out (author `display` overrides can leak hidden panel boxes into sidebar layout) or forgetting that signed-in calls need `X-LWS-Account` binding, `sessionVersion` checks, `Cache-Control: private, no-store` and optimistic preference-revision conflict handling.
- Letting background presets or root preference attributes alter surface/semantic/code colour tokens, light snapshots, or ignoring `prefers-reduced-motion`; recreating preference caches without identity namespacing and per-tab dirty drafts.

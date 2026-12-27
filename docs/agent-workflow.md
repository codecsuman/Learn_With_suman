# Agent Workflow — Personal MERN LMS

## 1. Read order before starting work

1. `docs/agents.md` — the working agreement for AI agents (non-negotiable rules, coding standards, data safety)
2. `docs/project-implementation.md` — phase structure, exit criteria, deliverables
3. `docs/feature-development.md` — feature status matrix (14 phases + post-14 extensions)
4. `docs/architecture.md` — system shape, request lifecycle, data flow rules
5. `docs/database.md` — models, indexes, data safety protocol
6. `docs/api.md` — endpoint shapes and contracts
7. `docs/design.md` — colour tokens, theme architecture, backgrounds/System mode, CSS system
8. `docs/account-settings-and-backgrounds.md` — profile/settings, preferences, avatars and page backgrounds
9. `docs/content-architecture.md` — file-course registry and hybrid content
10. `docs/content-schema.md` — content API contracts
11. Root `README.md` — quick start, environment, commands
12. `PROGRESS.md` — if exists, current phase log and what is finished/next
13. `docs/testing-and-qa-debugging.md` — test suites, verified status, known gaps

**Compare what `PROGRESS.md` claims with what the code actually does. The code wins.**

## 2. Non-negotiable rules (from `docs/agents.md`)

1. **Never delete, drop, reset or reseed the real database** (`lms` or production Atlas). Tests use guarded `lms_test`; browser tests use disposable `lms_browser_test` and port 4175.
2. **No unauthenticated write endpoints** — account/private study writes require the account cookie (`requireAccount` + `sessionVersion` + `X-LWS-Account` binding, private no-store responses); admin/owner writes require the owner session; guest checkbox writes require the signed `lms_guest` cookie (session bootstrap writes no study data).
3. **No placeholder UI** — no fake counts, no dead buttons, no hardcoded lessons; notifications/account deletion stay explicitly disabled/not configured, not fake controls.
4. **No secrets in Git or tracked docs** — `.env`, `.env.production` are ignored; example files hold placeholders; never paste real credentials into docs/PROGRESS/logs.
5. **Preserve existing work** — check for uncommitted changes and existing endpoints before editing.
6. **Back up before destructive changes** — `mongodump` + owner JSON export, documented rollback. Content backup excludes owners/users/hashes/tokens/account preferences/avatars/guest rows; full dumps include those private collections.
7. **Report failures honestly** — separate automated checks from manual/device QA; never report "build passed" as "workflow works".
8. **Never push or deploy** unless explicitly asked.
9. **Protect the theme contract** — preserve the five-layer token system, frozen light snapshots, 25 identities, independent background renderer, `lms-theme` light/dark/system and `prefers-reduced-motion`.
10. **Owner identity** — the `owners` database document is authoritative (normalised username, bcrypt hash, optional `displayName`); learner accounts are separate registered accounts with private data and no admin access.

## 3. Definition of done for any phase/extension

- [ ] Feature works end-to-end in the browser against real MongoDB/file data (or the gap is reported honestly).
- [ ] Server validation covers the new fields; errors have stable codes.
- [ ] Loading / empty / error / retry states exist for new fetches.
- [ ] Keyboard + theme checks done for new UI; light mode unchanged (frozen snapshot), dark palettes/contrast tests pass.
- [ ] Automated tests added or updated and actually run (server `node:test` on `lms_test`, client `node:test` when touching theme/pages/highlighting, `content:validate` when touching file content).
- [ ] `PROGRESS.md` updated (completed work, files, commands, exact results, remaining issues, next action).
- [ ] Docs updated if a contract changed (`api.md`, `database.md`, content docs, design/frontend docs as relevant).

## 4. Workflow: read → plan → implement → verify → report

### Step 1: Read
- Read the documentation in the order above.
- Inspect `PROGRESS.md` for what is finished and what is next.
- Compare the last recorded result with the actual code.

### Step 2: Plan
- Pick the next unfinished item from `PROGRESS.md` or `feature-development.md`.
- Identify the affected files (server routes, controllers, models, client pages/components, styles).
- Check for any contract changes that would require updating `api.md`, `database.md`, or `design.md`.
- Decide the minimal change set that satisfies the acceptance criteria without breaking existing functionality.

### Step 3: Implement
- Make **small, incremental changes**. One feature at a time.
- Run the relevant tests after each change (`npm --prefix server test`, `npm --prefix client test`).
- Use `npm --prefix server run content:validate` when touching file content.
- Never commit real credentials. Example files must hold placeholders only.
- Preserve the theme contract — no new `!important`, no hardcoded colour literals in JS/JSX, no new page-derived colours outside `--pg*`.

### Step 4: Verify
- Run the full test suites:
  - `npm --prefix server test` (**255 tests / 54 suites** against `lms_test`)
  - `npm --prefix client test` (**56 client tests**)
  - `npm --prefix server run content:validate` (1384 entities, 0 errors expected)
  - `npm --prefix client run build` (production build check; latest **1862 modules**)
  - `npm run lint` (repository lint check)
- Run Playwright suite if UI changes: `npm --prefix client run test:browser` (**83 Chromium tests** on `lms_browser_test`; last clean run **83/83 passed**, 22.0 min, in `PROGRESS.md`); do not start a competing run on port 4175 or kill unrelated dev processes.
- Check that light theme snapshot tests still pass (`client/tests/lightThemeFreeze.test.js`), dark palette/contrast/background tests (`pageThemes.test.js`, `backgroundPalette.test.js`, `preferences.test.js`) pass, and account-settings/rendered-background E2E specs pass.
- Manual/device QA remains separate: physical devices, Firefox/WebKit, screen readers and older B19–B49 manual walkthroughs are unverified unless explicitly reported.

### Step 5: Report
- Update `PROGRESS.md` with the required report format (section 8 of `docs/agents.md`):
  1. Phase number/extension and verdict: **passed / partially passed / blocked**.
  2. Behaviour implemented + files changed.
  3. Exact PowerShell commands and environment changes (no secret values).
  4. Checks run with actual results (server tests, client tests, browser tests, content validation, build).
  5. Short browser test path with expected results.
  6. `PROGRESS.md` updated + next phase/item identified.
- Flag any removed tracked credential and required rotation without repeating the secret.
- Do not push or deploy unless explicitly asked.

## 5. Theme contract protection checklist

- [ ] No light tokens changed without explicit approval and snapshot update.
- [ ] No `!important` declarations added outside `prefers-reduced-motion`.
- [ ] No colour literals in JS/JSX or CSS; raw RGB triplets stay in palette layers including `themes/background-palette.css`.
- [ ] Tailwind `<alpha-value>` mapping preserved (e.g. `bg-surface/95`).
- [ ] `lms-theme` storage key (`light`/`dark`/`system`) and pre-paint script in `index.html` preserved.
- [ ] Dark `[data-page]` blocks declare exactly 16 `--pg*` roles via `var(--dk-* | --dc-*)`; light page blocks stay frozen.
- [ ] Semantic tokens never derive from page identity; background presets/effects own only `--page-bg-*`/`--bg-*` backdrop variables and never alter cards/semantic/code colours.
- [ ] Root preference attributes affect only sizing/spacing/motion/decorations; `prefers-reduced-motion` always wins.
- [ ] Brand teal (`accent`) owns primary buttons, links and focus rings.
- [ ] Module and topic colours still win inside lessons.
- [ ] Semantic status/difficulty colours are never replaced.
- [ ] Code blocks keep independent dark surfaces and their own dark syntax palette.

## 6. Commands (root directory)

```powershell
cd "C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman"

npm --prefix server run dev        # API on 127.0.0.1:5000
npm --prefix client run dev        # UI on 127.0.0.1:5173
npm --prefix server test           # 255 tests / 54 suites, against lms_test
npm --prefix client test           # 56 theme/pages/background/preferences/request-pool tests
npm --prefix client run test:browser  # 83 Playwright Chromium tests (lms_browser_test, port 4175)
npm --prefix server run content:validate   # 1384 entities, 0 errors expected
npm --prefix client run build      # production build check (1862 modules currently)
npm run lint                       # repository lint check
npm run prod:check                 # validate + server tests + client tests + build
npm --prefix server run seed:sample  # idempotent demo data (never deletes)
npm --prefix server run owner:create         # bootstrap/refresh env owner if absent
npm --prefix server run owner:create -- --force  # reset the same normalised username only, after backup
```
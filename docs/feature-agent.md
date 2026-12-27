# Feature Development — Agent Tracking

## Current Phase Status

Based on `docs/feature-development.md`, all **14 core phases** are implemented and verified against `lms_test`. The **post-14 extensions** are also implemented; automated Chromium Playwright/axe coverage now includes the account/settings/background work (**83 tests**, **83/83 passed** in the last clean run; details in [`PROGRESS.md`](../PROGRESS.md)) while physical devices, Firefox/WebKit and screen readers remain manual QA.

### 14 Core Phases (all ✅ completed)

| # | Feature | Status |
|---|---|---|
| 1 | MERN setup, MongoDB connection, read API, React read UI | ✅ |
| 2 | Owner authentication + admin dashboard | ✅ |
| 3 | Content management + paste editor | ✅ |
| 4 | Learner experience and search | ✅ |
| 5 | PDF / Word / PowerPoint export | ✅ |
| 6 | Five module types | ✅ |
| 7 | Backup and restore | ✅ |
| 8 | Progress tracker | ✅ |
| 9 | Favorites | ✅ |
| 10 | My Notes | ✅ |
| 11 | Revision mode | ✅ |
| 12 | Bulk import | ✅ |
| 13 | Prompt library | ✅ |
| 14 | Release checks and handoff | ✅ |

### Post-14 Extensions (all ✅ implemented; manual/device QA pending)

| Area | Status | Evidence |
|---|---|---|
| Hybrid file-course registry | ✅ | Java course: 6 parts, 61 modules, 1316 Markdown files (1204 published + 112 references) |
| Hybrid content study | ✅ | `ContentStudyState` for permanent `file:<id>` content IDs |
| Code syntax highlighting | ✅ | Lazy `highlight.js` pipeline with dark code palette |
| Admin system status | ✅ | `/api/admin/system` + `/admin/api` status screen |
| Resizable syllabus/index split panel | ✅ | Shared `ResizableSplit` + `resizableLayout` helper + `.split-panel*` CSS; pointer/keyboard/reset/mobile |
| Registered learner accounts + private study/note boards | ✅ | Separate learner cookies + `X-LWS-Account` binding; server-only study/notes/favorites/revision; owner learner-progress view |
| Account profile, settings, preferences and backgrounds | ✅ | Shared learner/admin `/profile` + `/settings/:section?`; 25 page identities; System theme; private avatar/preferences/security/export APIs; independent background renderer |
| Charcoal dark theme + System mode | ✅ automated | Five-layer token system, frozen light snapshot, 25 identities, background/preference contrast tests |
| Responsive/performance extension | ✅ | Lighthouse 100/100/100, CLS 0.000; 320–3840 px Chromium matrix |
| Owner credentials/display name | ✅ | `OWNER_DISPLAY_NAME` configured |
| Deployment + CI | ✅ | CI validates content, runs tests + build |

## What an Agent Should Do

When working on this project, follow this workflow:

### 1. Read in order
1. `docs/agents.md` — working agreement for AI agents
2. `PROGRESS.md` — current phase log (if exists)
3. `docs/feature-development.md` — phase status matrix
4. `docs/project-implementation.md` — exit criteria per phase

### 2. Check the current state
- Run `npm --prefix server test` — should pass **255 tests / 54 suites** against `lms_test`
- Run `npm --prefix client test` — should pass **56/56** tests
- Run `npm --prefix client run build` — production build should pass (**1862 modules** on current tree)
- Run `npm --prefix server run content:validate` — should report 1384 entities / 0 errors
- Run `npm run lint` — should pass
- Run `npm --prefix client run test:browser` — **83 Chromium Playwright/axe tests** on `lms_browser_test` port 4175 (last clean run **83/83 passed**, 22.0 min, in `PROGRESS.md`); never touch unrelated dev processes on 5000/5173

### 3. Pick next item
- If user says "next", read `PROGRESS.md` and pick the next unfinished item
- If user requests a specific phase, verify it's not already completed
- Work on one phase/extension at a time

### 4. Implementation checklist
- [ ] Feature works end-to-end against real data
- [ ] Server validation covers new fields
- [ ] Loading / empty / error / retry states exist
- [ ] Keyboard + theme checks done for new UI
- [ ] Light mode unchanged (frozen snapshot)
- [ ] Dark palettes/contrast tests pass
- [ ] Automated tests added/updated and run
- [ ] `PROGRESS.md` updated
- [ ] Docs updated if contracts changed

### 5. Theme contract protection
- [ ] No light tokens changed without snapshot update
- [ ] No `!important` declarations outside `prefers-reduced-motion`
- [ ] No colour literals in JS/JSX/CSS; raw RGB triplets stay in palette layers
- [ ] Tailwind `<alpha-value>` mapping preserved
- [ ] `lms-theme` storage key (`light`/`dark`/`system`) and pre-paint contract preserved
- [ ] Dark `[data-page]` blocks use `var(--dk-* | --dc-*)`; 25 page identities retain distinct keys
- [ ] Background presets/effects own only backdrop variables (`--page-bg-*`/`--bg-*`), never cards/semantic/code colours
- [ ] Root preference attributes affect only sizing/spacing/motion/decorations; `prefers-reduced-motion` wins
- [ ] Semantic tokens never depend on page identity
- [ ] Brand teal (`accent`) owns primary buttons/links/focus rings

## Files an Agent Creates/Modifies

- **New feature**: server routes + controllers + models + client pages/components + styles + tests + docs
- **Bug fix**: identify root cause, make minimal fix, run relevant tests
- **Phase completion**: update `PROGRESS.md`, update `docs/feature-development.md` status if needed
- **No real credentials** in any created or modified files
- **Example files** must hold placeholders only
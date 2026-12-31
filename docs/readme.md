# Documentation Index — Personal MERN LMS

Start here, then follow the reading order.

## Reading order

| Order | File | Read it when |
| --- | --- | --- |
| 1 | [`project-requirements-document.md`](./project-requirements-document.md) | you want the product contract, scope and acceptance criteria |
| 2 | [`feature-development.md`](./feature-development.md) | you want the 14 phases, post-14 extensions and their status |
| 3 | [`architecture.md`](./architecture.md) | you want the system shape, request lifecycle and failure modes |
| 4 | [`database.md`](./database.md) | you are touching models, indexes or migrations |
| 5 | [`api.md`](./api.md) | you are adding or consuming an endpoint |
| 6 | [`design.md`](./design.md) | you are building UI, dark-theme/background tokens or checking the light freeze |
| 7 | [`account-settings-and-backgrounds.md`](./account-settings-and-backgrounds.md) | you are touching profiles, settings, account preferences, avatars or page backgrounds |
| 8 | [`authentication-and-security.md`](./authentication-and-security.md) | you are touching auth, cookies, account binding, sanitisation or `sessionVersion` |
| 9 | [`integration.md`](./integration.md) | you are changing the API ↔ UI contract |
| 10 | [`setup.md`](./setup.md) | you are installing or running the project |
| 11 | [`project-implementation.md`](./project-implementation.md) | you are planning work and exit criteria |
| 12 | [`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md) | you are testing, or something is broken |
| 13 | [`mcp-connection.md`](./mcp-connection.md) | you want the agent to inspect MongoDB directly |
| 14 | [`deployment.md`](./deployment.md) | you are packaging or deploying the app (Docker, PM2, Atlas, HTTPS) |
| 15 | [`agents.md`](./agents.md) | you are an AI agent working in this repo |
| 16 | [`AGENTS.md`](./AGENTS.md) | you need the repository working agreement and non-negotiable rules |

Project root also contains:
- `README.md` (quick start + project overview, including account/settings/backgrounds)
- `THEME_AND_LAYOUT_README.md` (detailed light/dark/System CSS structure, all light/dark/background colours, 25 page identities, background renderer and layout alignment)
- `PROJECT_STRUCTURE.md` (detailed repository structure map, including `shared/`, 21 CSS imports, new routes/files/tests)
- `PROJECT_LOGIC.md` (detailed runtime, login/session, account/preferences/background, study/content/admin and layout logic)
- `CSS_STRUCTURE.md` (quick CSS architecture / where to change styles)
- `PROGRESS.md` (durable phase log and verification record)
- `LMS_Agent_Guide.md` (master prompt / resume entry point)
- `shared/` (ESM `backgrounds.js` and `preferences.js` shared by client/server)

## Frontend and content guides

| File | Read it when |
| --- | --- |
| [`../client/README.md`](../client/README.md) | you need frontend structure, CSS/token layers, System mode, backgrounds or client tests |
| [`../client/src/pages/README.md`](../client/src/pages/README.md) | you are changing learner screens, profile/settings or page identities |
| [`../client/src/pages/admin/README.md`](../client/src/pages/admin/README.md) | you are changing admin/studio screens, admin profile/settings or the sign-in page |
| [`../THEME_AND_LAYOUT_README.md`](../THEME_AND_LAYOUT_README.md) | you need the detailed theme/colour/layout reference: System mode, five CSS layers, all light/dark/background colours, 25 page identities, background renderer and alignment rules |
| [`../CSS_STRUCTURE.md`](../CSS_STRUCTURE.md) | you need a quick CSS map and 21-import folder guide (including backgrounds, settings and resizable split styles) |
| [`../PROJECT_STRUCTURE.md`](../PROJECT_STRUCTURE.md) | you need the detailed repository tree, `shared/`, route/config/auth/data ownership and feature-to-file map |
| [`../PROJECT_LOGIC.md`](../PROJECT_LOGIC.md) | you need detailed runtime, routing, login/session, account/preferences/background, study, hybrid content, admin and resizable-layout logic |
| [`content-architecture.md`](./content-architecture.md) | you are working with the file-backed Java/DSA course or hybrid content |
| [`content-schema.md`](./content-schema.md) | you are editing course Markdown/JSON or content API contracts |
| [`content-authoring.md`](./content-authoring.md), [`content-authoring-rules.md`](./content-authoring-rules.md), [`adding-learning-answers.md`](./adding-learning-answers.md) | you are adding or correcting learning content |
| [`content-testing.md`](./content-testing.md) | you are validating content import, metadata or build/test counts |
| [`java-course-structure.md`](./java-course-structure.md), [`java-material-import.md`](./java-material-import.md) | you need the generated Java mapping or import/completion audit |

## One-paragraph summary

An owner-administered personal learning management system with optional registered learner accounts. React + Vite reads from an Express API that owns a MongoDB
database (owners, skills, modules, questions, per-question study state and per-file-article content study
state) plus a file-backed Markdown/JSON course registry under `server/content/courses/`. Answers are
sanitised HTML, stored on disk for file courses and in MongoDB for website content, and can be exported to
PDF, Word and PowerPoint. Owner writes, admin/studio pages and backup operations require the owner session.
Signed-out visitors may save checkbox progress for their anonymous browser via a signed guest cookie in
separate guest collections; registered learner accounts (and the owner) can persist favourites, notes,
revision and note boards. Public reads never expose pending or draft content. The app never calls an AI
provider and never needs an external account. It runs locally, on Vercel + Render + MongoDB Atlas, or as
containers in production (see [`deployment.md`](./deployment.md)).
The learner UI uses a five-layer token system with frozen light tokens, charcoal per-page dark
palettes, System theme mode and an independent selectable background renderer across 25 page identities.
Syntax highlighting, hybrid content study, owner-only Content Manager/API status screens, private
account/profile/settings features and shared preference/background contracts are implemented after the
original 14 phases. The complete colour/page/layout reference is
[`THEME_AND_LAYOUT_README.md`](../THEME_AND_LAYOUT_README.md), with runtime/login/account logic in
[`PROJECT_LOGIC.md`](../PROJECT_LOGIC.md), the feature contract in
[`account-settings-and-backgrounds.md`](./account-settings-and-backgrounds.md) and the repository map in
[`PROJECT_STRUCTURE.md`](../PROJECT_STRUCTURE.md).

**Current verified status (2027-01-01 complete CSS course):** server **282 tests / 58 suites passed** on `lms_test`, client **67 tests passed**, `content:validate` reported **1519 entities / 0 errors** (137 containers + 1382 Markdown files: 1270 published learning articles = 1204 Java + 26 HTML + 40 CSS; 112 Java references; 0 pending CSS lessons), `npm run lint` passed and the client production build passed (**1870 modules transformed**). The CSS course is complete with 8 parts / 34 modules / 40 published lessons, all public and tracker 40/40 = 100%; HTML has 5 parts / 20 modules / 26 published lessons. Playwright Chromium coverage includes `account-settings.spec.js` and `background-contrast.spec.js` in addition to the previous suites; the full **83-test** suite last passed **83/83** in one clean run (22.0 min, details in [`PROGRESS.md`](../PROGRESS.md)) before the HTML/CSS content additions. Physical devices, Firefox/WebKit, screen readers and the older B19–B49 walkthroughs remain unverified. Details and commands are in [`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md).

**Current UI implementation (2026-12-26):** signed-in learners and the owner have private `/profile`, `/settings/:section?`, `/admin/profile` and `/admin/settings/:section?` screens with editable profiles, private avatars, study stats, account-synced preferences, per-theme page backgrounds, security actions and personal export. Preferences use optimistic revisions with conflict handling, device/account caches and cross-tab/account binding. Theme selection supports `light`, `dark` and `system`; backgrounds have separate dark/light palettes, presets, effects, position/direction/intensity/glow, page defaults, legacy aliases and Neutral/Classic modes without changing cards, semantic or code colours. The shared resizable syllabus/index split remains on course overview, article reader and module index (`lws-split-width`, 260–480px; default 272px; mobile stacks below 640px). Verification: lint passed, server **282/58**, client **67/67**, content validation **1519/0**, build **1870 modules**; Playwright result is in `PROGRESS.md`. Firefox/WebKit and physical devices remain unverified.

## Conventions used in these docs

- **Implemented** = exists in the repository and was exercised by automated tests and build checks.
- **Verified in browser** = exercised through the UI. Playwright + axe cover Chromium at 320–3840 px in
  both themes; Phase 1–2 flows passed earlier, while physical devices, Firefox/WebKit, screen readers
  and the older Phase 3–14 browser checks (B19–B49) remain pending.
- **Planned** = specified, not built yet. Never assume it works.
- Commands are PowerShell, rooted at
  `C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman`.
- File paths are relative to that root unless absolute.

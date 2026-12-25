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
| 6 | [`design.md`](./design.md) | you are building UI, dark-theme tokens or checking the light freeze |
| 7 | [`authentication-and-security.md`](./authentication-and-security.md) | you are touching auth, cookies, sanitisation or binding |
| 8 | [`integration.md`](./integration.md) | you are changing the API ↔ UI contract |
| 9 | [`setup.md`](./setup.md) | you are installing or running the project |
| 10 | [`project-implementation.md`](./project-implementation.md) | you are planning work and exit criteria |
| 11 | [`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md) | you are testing, or something is broken |
| 12 | [`mcp-connection.md`](./mcp-connection.md) | you want the agent to inspect MongoDB directly |
| 13 | [`deployment.md`](./deployment.md) | you are packaging or deploying the app (Docker, PM2, Atlas, HTTPS) |
| 14 | [`agents.md`](./agents.md) | you are an AI agent working in this repo |

Project root also contains `README.md` (quick start), `PROGRESS.md` (durable phase log) and
`LMS_Agent_Guide.md` (the master prompt / resume entry point).

## Frontend and content guides

| File | Read it when |
| --- | --- |
| [`../client/README.md`](../client/README.md) | you need frontend structure, CSS/token layers, dark palettes or client tests |
| [`../client/src/pages/README.md`](../client/src/pages/README.md) | you are changing learner screens or their page identities |
| [`../client/src/pages/admin/README.md`](../client/src/pages/admin/README.md) | you are changing admin/studio screens or the sign-in page |
| [`content-architecture.md`](./content-architecture.md) | you are working with the file-backed Java/DSA course or hybrid content |
| [`content-schema.md`](./content-schema.md) | you are editing course Markdown/JSON or content API contracts |
| [`content-authoring.md`](./content-authoring.md), [`content-authoring-rules.md`](./content-authoring-rules.md), [`adding-learning-answers.md`](./adding-learning-answers.md) | you are adding or correcting learning content |
| [`content-testing.md`](./content-testing.md) | you are validating content import, metadata or build/test counts |
| [`java-course-structure.md`](./java-course-structure.md), [`java-material-import.md`](./java-material-import.md) | you need the generated Java mapping or import/completion audit |

## One-paragraph summary

A single-owner learning management system. React + Vite reads from an Express API that owns a MongoDB
database (owners, skills, modules, questions, per-question study state and per-file-article content study
state) plus a file-backed Markdown/JSON course registry under `server/content/courses/`. Answers are
sanitised HTML, stored on disk for file courses and in MongoDB for website content, and can be exported to
PDF, Word and PowerPoint. Owner writes require the owner session; signed-out visitors may save checkbox
progress for their anonymous browser via a signed guest cookie in separate guest collections, while
notes/favourites/revision and all admin/backup operations stay owner-only. Public reads never expose
pending or draft content. The app never calls an AI provider and never needs an external account. It runs locally,
on Vercel + Render + MongoDB Atlas, or as containers in production (see [`deployment.md`](./deployment.md)).
The learner UI uses a five-layer token system with frozen light tokens and charcoal per-page dark
palettes; syntax highlighting, hybrid content study and owner-only Content Manager/API status screens
are implemented after the original 14 phases.

**Current verified status (2026-12-19):** server **187 tests / 37 suites passed** on `lms_test`, client
**38 tests passed**, `content:validate` reported **1384 entities / 0 errors**, and the client production
build passed (**1837 modules**). Playwright + axe cover Chromium in both themes at 320–3840 px; physical
devices, Firefox/WebKit, screen readers and the older B19–B49 walkthroughs remain unverified. Details
and commands are in [`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md).

## Conventions used in these docs

- **Implemented** = exists in the repository and was exercised by automated tests and build checks.
- **Verified in browser** = exercised through the UI. Playwright + axe cover Chromium at 320–3840 px in
  both themes; Phase 1–2 flows passed earlier, while physical devices, Firefox/WebKit, screen readers
  and the older Phase 3–14 browser checks (B19–B49) remain pending.
- **Planned** = specified, not built yet. Never assume it works.
- Commands are PowerShell, rooted at
  `C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman`.
- File paths are relative to that root unless absolute.

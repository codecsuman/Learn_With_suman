# Documentation Index — Personal MERN LMS

Start here, then follow the reading order.

## Reading order

| Order | File | Read it when |
| --- | --- | --- |
| 1 | [`project-requirements-document.md`](./project-requirements-document.md) | you want the product contract, scope and acceptance criteria |
| 2 | [`feature-development.md`](./feature-development.md) | you want the 14 phases and their status |
| 3 | [`architecture.md`](./architecture.md) | you want the system shape, request lifecycle and failure modes |
| 4 | [`database.md`](./database.md) | you are touching models, indexes or migrations |
| 5 | [`api.md`](./api.md) | you are adding or consuming an endpoint |
| 6 | [`design.md`](./design.md) | you are building UI |
| 7 | [`authentication-and-security.md`](./authentication-and-security.md) | you are touching auth, cookies, sanitisation or binding |
| 8 | [`integration.md`](./integration.md) | you are changing the API ↔ UI contract |
| 9 | [`setup.md`](./setup.md) | you are installing or running the project |
| 10 | [`project-implementation.md`](./project-implementation.md) | you are planning work and exit criteria |
| 11 | [`testing-and-qa-debugging.md`](./testing-and-qa-debugging.md) | you are testing, or something is broken |
| 12 | [`mcp-connection.md`](./mcp-connection.md) | you want the agent to inspect MongoDB directly |
| 13 | [`agents.md`](./agents.md) | you are an AI agent working in this repo |

Project root also contains `README.md` (quick start), `PROGRESS.md` (durable phase log) and
`LMS_Agent_Guide.md` (the master prompt / resume entry point).

## One-paragraph summary

A single-owner, local-only learning management system. React + Vite reads from an Express API that owns a
MongoDB database with four collections: skills, modules, questions and per-question study state. Answers
are pasted HTML, sanitised on write and on render, and can be exported to PDF, Word and PowerPoint. Every
write requires the owner session; every read is public on the local machine. The app never calls an AI
provider and never needs an external account.

## Conventions used in these docs

- **Implemented** = exists in the repository and was exercised by automated tests (API tests + build).
- **Verified in browser** = manually exercised through the UI; Phases 1–2 passed, Phases 3–14 browser
  checks (B19–B49) are still pending because no desktop browser was connected.
- **Planned** = specified, not built yet. Never assume it works.
- Commands are PowerShell, rooted at
  `C:\Users\SUMAN JHANP\PROGRAMMING\MERN\Learn_With_Suman`.
- File paths are relative to that root unless absolute.

# Architecture and upgrade plan

## Product boundaries

Autonomous YouTube Channel Manager is made of two distinct deliverables:

1. **Portable Agent Skill** — the root `SKILL.md` remains Markdown so compatible AI hosts can load the same operating instructions.
2. **Channel OS application** — a web dashboard and API that can grow into a real, permissioned product.

A dashboard prompt builder is not described as an autonomous integration. A feature is only called connected when its authorization, API call, error handling and result verification are implemented and tested.

## Target stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Portable Skill | Markdown Agent Skill format | Host-independent instructions, approval rules and workflows |
| Dashboard | React, TypeScript, Vite | Typed, accessible creator workspace |
| UI validation | TypeScript strict mode, component tests | Catch regressions before release |
| API | Python, FastAPI, Pydantic | Server-side orchestration and provider adapters |
| Data | PostgreSQL (when persistence is introduced) | User, channel, workflow and audit records |
| Background work | Redis-backed worker (only when needed) | Long-running research and media tasks |
| YouTube | Official YouTube Data API and OAuth 2.0 | Least-privilege channel access |
| Delivery | GitHub Actions | Repeatable checks and static dashboard deployment |

## Repository layout

- `SKILL.md`: portable AI operating instructions.
- `apps/dashboard`: React + TypeScript application.
- `apps/api`: Python API foundation.
- `docs`: user, developer, security and architecture documentation.
- `.github/workflows`: CI and Pages deployment.

The existing root `index.html` is retained as a legacy fallback until the new dashboard passes build, accessibility, mobile and deployment checks. It must not be removed just to make the repository look cleaner.

## Delivery stages

### Stage 1 — foundations
- Establish the typed dashboard and Python API structure.
- Add repeatable CI for frontend and backend checks.
- Correct deployment workflow permissions and artifact paths.
- Keep the Skill portable and align its capability claims with implemented integrations.

### Stage 2 — core product
- Add persistent channel workspaces and secure authentication.
- Add workflow/job status, drafts and audit history.
- Add provider adapters behind explicit interfaces.
- Add integration contract tests and rate-limit handling.

### Stage 3 — YouTube connection
- Implement OAuth 2.0 using the minimum required scopes.
- Store tokens only in a managed server-side secret store with encryption at rest.
- Support channel identity, authorized analytics reads and upload preparation.
- Require a final explicit user confirmation for public uploads, scheduling, visibility changes and destructive actions.

### Stage 4 — production workflows
- Add research adapters, media-provider adapters and job queues only after provider rights, pricing, quotas and data handling are reviewed.
- Add retries with idempotency, cancellation, observability and human-readable failure recovery.
- Add end-to-end tests with mocked external services and a separate opt-in sandbox account.

## Security invariants

- Never put secrets in frontend bundles, Git, logs, prompts or browser local storage.
- OAuth tokens remain server-side; use least-privilege scopes and revocation support.
- CORS origins are explicit; credentials are not enabled by default.
- Validate all input at API boundaries and enforce authentication/authorization before user data access.
- Add rate limits, CSRF protections where cookie sessions are used, secure headers and audit events before public multi-user deployment.
- Never publish, schedule, spend, delete or change channel settings without explicit approval.
- Use mocks for CI; automated tests must not publish to a real channel or spend provider credits.

## Current implementation status

The React + TypeScript dashboard and FastAPI API in this branch are foundations, not a finished SaaS. They currently provide a local UI shell, prompt handoff, a health endpoint and starter tests. Authentication, persistence, OAuth, YouTube API operations, AI providers, media rendering, background jobs and production deployment remain future stages and must be implemented and verified before being advertised as available.

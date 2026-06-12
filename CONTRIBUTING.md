# Contributing to Nuera Enrollment API

## Prerequisites

- Node.js 20+
- pnpm 9+
- Docker Desktop

## Local Setup

1. Install dependencies:
   - `pnpm install`
2. Start local infrastructure:
   - `docker compose up -d`
   - This starts PostgreSQL and NATS JetStream.
3. Configure environment:
   - `cp .env.example .env`
   - Fill all environment values before running the API.
4. Run database migrations:
   - `pnpm prisma:migrate`
5. Start the API with hot reload on port 3000:
   - `pnpm dev`

## Commit Message Format

Conventional commits are enforced by commitlint.

Required format:

- `type(scope): subject`

Allowed types:

- `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `ci`, `perf`, `revert`

Examples:

- `feat(enrollment): add plan-selection step command handler`
- `fix(outbox): retry failed relay publish with backoff`
- `docs(architecture): add nats stream contract notes`

## Pull Request Checklist

- [ ] `pnpm lint` passes
- [ ] `pnpm typecheck` passes
- [ ] `pnpm test` passes
- [ ] New architecture decisions include an ADR in `ADR/`
- [ ] CQRS changes keep one clear command/query responsibility per handler
- [ ] Outbox is used for all external event publication

## How to Add or Change a Prototype API

1. Decide whether the API is a write or read path.
2. For write paths, add or extend a command handler in `src/application/commands/`.
3. For read paths, add or extend a query handler in `src/application/queries/`.
4. Wire handlers in `src/infrastructure/modules/enrollment.module.ts`.
5. Call handlers from `src/adapters/driving/http/enrollment.controller.ts`.
6. If a write emits events, add outbox write logic in the command handler.
7. Update docs (`README.md`, `NATS_EVENT_CONTRACT.md`) when contracts change.
8. Run `pnpm typecheck` and `pnpm test`.

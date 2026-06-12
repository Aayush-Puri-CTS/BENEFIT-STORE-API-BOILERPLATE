# Nuera Enrollment API

Simplified NestJS backend service for an enrollment prototype. The service supports a minimal enrollment journey and publishes a small event set through an outbox relay.

## Tech Stack

| Area      | Technology                      |
| --------- | ------------------------------- |
| Runtime   | Node.js 20, TypeScript (strict) |
| Framework | NestJS + Fastify                |
| Data      | PostgreSQL + Prisma             |
| Messaging | NATS JetStream                  |
| Patterns  | Minimal CQRS + Outbox           |
| Testing   | Jest + ts-jest                  |

## Prerequisites

- Node.js 20+
- pnpm 9+
- Docker Desktop

## Quick Start (5 commands)

1. `pnpm install`
2. `docker compose up -d`
3. `cp .env.example .env`
4. `pnpm prisma:migrate`
5. `pnpm dev`

## Access Points

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api/docs`

## API Surface (v1)

- `POST /api/v1/enrollments`
- `GET /api/v1/enrollments/:id`
- `PATCH /api/v1/enrollments/:id/personal-info`
- `PATCH /api/v1/enrollments/:id/agreement`
- `POST /api/v1/enrollments/:id/submit`
- `GET /api/v1/health`
- `GET /api/v1/health/ready`

## Enrollment Flow (Prototype)

```text
Step 1 — Initiate         : Create enrollment with planId
Step 2 — Personal Info    : Capture first name, last name, email
Step 3 — Agreement        : Capture terms acceptance
Step 4 — Submit           : Create reference number and mark as submitted
```

## Architecture Overview

See `ARCHITECTURE.md` for rationale and dependency rules. The current implementation uses:

- Minimal CQRS via `@nestjs/cqrs` (one query, two commands)
- Outbox pattern for event publication
- Strict TypeScript

## Folder Structure and Layer Guide

- `src/domain`: shared enums and narrow domain ports
- `src/application`: command/query handlers
- `src/adapters`: HTTP and NATS adapters
- `src/infrastructure`: module wiring, bootstrap config, prisma, outbox relay
- `prisma`: schema, migrations, seed
- `packages`: shared error and response utilities

## Minimal CQRS Reference

- Commands:
  - `InitiateEnrollmentCommand`
  - `SubmitEnrollmentCommand`
- Query:
  - `GetEnrollmentQuery`

## Eventing and Outbox

- Commands write outbox rows.
- Relay service publishes pending outbox rows to NATS every 5 seconds.
- Published subjects:
  - `enrollment.application.initiated`
  - `enrollment.application.submitted`
- Consumed subjects:
  - `enrollment.application.document-received`
  - `enrollment.application.support-requested`

## State Progression

```text
INITIATED -> IN_PROGRESS -> SUBMITTED
```

## Notes

See full contract details in `NATS_EVENT_CONTRACT.md`.

## Migrations, Tests, and Seed Data

- `pnpm prisma:migrate`
- `pnpm typecheck`
- `pnpm test`

## Commit Format

Use conventional commits with required scope:

- `feat(enrollment): add submit command handler`
- `fix(outbox): prevent duplicate publish on retry`
- `docs(readme): align docs to prototype scope`

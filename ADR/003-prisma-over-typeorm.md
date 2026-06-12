# ADR 003: Select Prisma Over TypeORM for Persistence

## Status

Accepted

## Context

The service requires strict TypeScript guarantees, frequent schema evolution, and clear database migrations. Enrollment data includes multiple optional step fields, structured JSON payloads, and outbox persistence in shared transactions. The team needs compile-time confidence and a productive development loop for query authoring and refactoring. The architecture also requires adapters to map aggregate state to relational tables while preserving domain purity.

TypeORM is mature and integrates well with decorators, but can encourage direct entity-to-database coupling and runtime query surprises when types drift. Prisma generates a typed client from schema definitions and provides migration tooling that is explicit and team-friendly.

## Decision

Use Prisma as the primary persistence technology in the driven adapter layer.

Define schema in `prisma/schema.prisma`, generate typed client, and implement repository adapters that translate between domain entities and Prisma records. Keep Prisma-specific code out of domain and application layers. Use Prisma transactions for aggregate save + outbox write to guarantee atomicity and avoid dual-write failures.

Use Prisma migrations for schema changes and seeded local data for plan snapshots when upstream catalog events are unavailable.

## Consequences

Benefits:

- Strong compile-time safety for query inputs and result shapes.
- Predictable migration workflow and schema history.
- Faster onboarding for contributors through generated client APIs.
- Better alignment with strict no-`any` TypeScript policy.

Trade-offs:

- Prisma client generation is an extra build step.
- Certain advanced SQL features require careful handling via raw queries.
- Repository mappers add translation overhead by design.

Overall, Prisma improves correctness and developer experience while fitting the hexagonal boundary model and outbox transaction requirements.

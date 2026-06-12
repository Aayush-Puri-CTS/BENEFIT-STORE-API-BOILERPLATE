# ADR 001: Adopt Hexagonal Architecture for Enrollment Service

## Status

Accepted

## Context

The enrollment service must support a strict separation between core business logic and technical concerns. It receives commands from HTTP controllers, emits events through NATS JetStream, persists aggregate state through Prisma, and includes scheduled jobs and background outbox relays. These integration points are expected to evolve independently over time. If business logic directly depends on NestJS decorators, Prisma models, or message broker APIs, the service becomes costly to test, hard to refactor, and brittle during integration changes. The enrollment journey is also compliance-sensitive, especially around SSN handling, signature capture, and legal acceptance steps, so deterministic domain behavior and focused testing are mandatory.

## Decision

Use Hexagonal Architecture (Ports and Adapters) across the repository. The domain layer defines behavior, invariants, events, and interfaces for external dependencies. The application layer orchestrates use-cases with command/query handlers and invokes domain methods. Adapter layers implement domain/application ports for HTTP, persistence, and messaging. Infrastructure wires modules and runtime bootstrapping.

The dependency rule is enforced as `domain <- application <- adapters <- infrastructure`, with imports flowing inward only. Domain code has zero framework and ORM imports. Adapters are explicitly replaceable: Prisma repositories can be swapped for another persistence adapter, and NATS publishers/listeners can be replaced without changing aggregate logic.

## Consequences

Positive outcomes:

- Domain tests run fast and deterministically without container dependencies.
- Technical migration risk is reduced because ports isolate external APIs.
- Business rules remain centralized in `EnrollmentApplication` and value objects.
- New bounded contexts can replicate a proven vertical slice pattern.

Trade-offs:

- More files and indirection than simple layered CRUD.
- Slightly higher onboarding cost for developers unfamiliar with ports/adapters.
- Requires discipline in dependency boundaries and lint rules.

Overall, the architecture improves long-term maintainability, correctness, and extensibility for a multi-step enrollment lifecycle with event-driven integration requirements.

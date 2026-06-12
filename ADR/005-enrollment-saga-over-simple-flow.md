# ADR 005: Use Multi-Step Enrollment Saga Instead of Single Transaction Flow

## Status

Accepted

## Context

Enrollment is a user journey across multiple screens and potentially multiple sessions. The user can start as a guest, return later using a session token, authenticate mid-flow, change plan selection, or pause before signature. A single database transaction model does not fit this temporal behavior because each step must be independently validated, persisted, and recoverable. The system must support partial progress for UX and conversion reasons while preserving legal and compliance controls around agreement acceptance, signature capture, and submission.

A simplistic one-shot submission endpoint would force all data collection into one request, reduce observability of drop-off points, make retry logic difficult, and create poor support workflows for agents helping users recover stalled enrollments.

## Decision

Model enrollment as a saga-like, step-driven aggregate (`EnrollmentApplication`) with explicit transitions and compensating actions.

Each command updates a bounded portion of state, records completion of a specific step, and emits domain events through an outbox. The aggregate enforces step order centrally via `assertPreviousStepComplete`. The flow supports:

- Partial completion and resume-on-return via persisted `sessionToken` and `currentStep`.
- Re-entry by authenticated members while preserving ownership and access rules.
- Compensation on failure through `abandon(reason)` for user abandonment, admin override, or TTL expiry.

Final submission remains a high-integrity transition requiring agreement and signature invariants.

## Consequences

Benefits:

- Better conversion support through recoverable in-progress sessions.
- Clear operational telemetry per step for business and product teams.
- Deterministic compensation and status management for failures.
- Clean integration events for dashboard and downstream services.

Trade-offs:

- More orchestration logic than a single endpoint.
- Requires robust access checks for guest and authenticated flows.
- Demands strong testing around transition and compensation paths.

This pattern is the correct fit for a long-running, interruption-prone, compliance-sensitive enrollment lifecycle.

# ADR 002: Choose NATS JetStream Over MQTT, Kafka, and Redis Pub/Sub

## Status

Accepted

## Context

The enrollment service publishes lifecycle events consumed by admin dashboards and downstream business services. These events include initiation, step completion, final submission, abandonment, and admin interventions. Consumers need durability, replay capability, and explicit ack semantics so they can recover after downtime. The platform target is ECS Fargate with operational simplicity as a requirement. The team needs streaming guarantees without operating a heavyweight data platform for this scope.

Options considered:

- MQTT brokers: lightweight but generally optimized for device messaging and not ideal for durable enterprise event replay needs.
- Kafka: robust and scalable, but brings significant operational and tuning complexity for this team size and deployment model.
- Redis Pub/Sub: low latency but lacks durable persistence semantics by default.
- NATS JetStream: durable stream storage, consumer state, replay, and acknowledgement with a lightweight operational footprint.

## Decision

Adopt NATS JetStream as the event backbone for `nuera-enrollment-api`.

Use stream `NUERA_ENROLLMENT` for subjects `enrollment.application.*` and durable consumers for downstream services. Publish CloudEvents 1.0 JSON envelopes to standardize integration contracts. Use explicit ack policy and durable consumers for retryable processing. Set duplicate window and max age to align with expected event replay windows.

Consume plan catalog events from `NUERA_CATALOG` via durable consumer `enrollment-catalog-consumer` and project them into local plan snapshots.

## Consequences

Benefits:

- Durable event storage and replay support for operational recovery.
- Simpler operations than managing a Kafka cluster for this use case.
- Fits containerized Fargate deployment constraints.
- Supports clear event contracts for polyrepo service communication.

Costs and risks:

- Team must understand JetStream stream and consumer configuration.
- At-least-once delivery still requires idempotent consumers.
- Network and authentication hardening of NATS infrastructure is required in production.

This choice balances reliability, performance, and operational overhead while supporting event-driven enrollment workflows and dashboard projections.

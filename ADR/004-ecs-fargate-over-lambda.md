# ADR 004: Deploy Enrollment API on ECS Fargate Instead of Lambda

## Status

Accepted

## Context

The enrollment service is not a pure request/response API. It runs continuous workloads such as outbox relays, scheduled expiry processing, and NATS JetStream consumers requiring persistent connectivity and predictable throughput. The system also needs low-latency event publication after transactional writes and dependable health/readiness behavior for downstream orchestration.

AWS Lambda is effective for stateless bursty workloads, but it introduces cold starts, execution time limits, and non-persistent runtime characteristics that complicate long-lived messaging consumers and interval jobs. While some background logic could be decomposed into separate lambdas, that would increase operational fragmentation and coordination complexity.

ECS Fargate provides managed containers with long-lived process support, straightforward networking, and horizontal scaling while avoiding infrastructure management of EC2 hosts.

## Decision

Deploy `nuera-enrollment-api` as a containerized service on ECS Fargate.

Use a multi-stage Docker image and run the NestJS API, scheduler, and relay process in stable container instances. Maintain persistent NATS connections per task. Use readiness checks that validate both PostgreSQL and NATS connectivity before routing traffic. Keep deployment pipelines branch-aware for staging and production promotion.

## Consequences

Benefits:

- Stable long-lived runtime for JetStream subscriptions and relay loops.
- Better fit for cron-like internal tasks and connection-oriented messaging.
- Simplified deployment model for a cohesive service boundary.

Trade-offs:

- Continuous runtime cost compared to event-driven serverless bursts.
- Requires container observability and scaling policies.
- Rolling updates must be tuned to avoid connection disruption.

For this architecture and workload profile, Fargate provides operational consistency and runtime behavior better aligned with event-driven enrollment requirements.

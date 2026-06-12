# Nuera Enrollment API Architecture

## 1) Current Scope

This repository is intentionally narrowed for an initial prototype. It focuses on:

- a short enrollment flow,
- one query and two command handlers with Nest CQRS,
- outbox-based event publishing,
- two consumed NATS subjects.

The previous full enterprise scope (admin APIs, plan catalog integration, complex step orchestration, auth flows) was intentionally removed.

## 2) Why Minimal CQRS

CQRS is kept in minimal form to preserve clear write/read separation without overbuilding:

- Commands:
  - initiate enrollment
  - submit enrollment
- Query:
  - get enrollment by id

## 3) Eventing and Outbox

Writes store outbox rows in the same persistence flow. A relay publishes unpublished events to NATS on a schedule.

Published subjects:

- enrollment.application.initiated
- enrollment.application.submitted

Consumed subjects:

- enrollment.application.document-received
- enrollment.application.support-requested

## 4) Persistence and Runtime

- Database: PostgreSQL via Prisma
- Framework: NestJS + Fastify
- Messaging: NATS JetStream
- Language/runtime: TypeScript strict + Node 20

## 5) Layer Direction

Dependency direction remains inward:

domain <- application <- adapters <- infrastructure

Current practical interpretation:

- domain: shared types and narrow interfaces
- application: CQRS handlers
- adapters: HTTP and NATS integration points
- infrastructure: module composition, Prisma, outbox relay

## 6) Diagram

```text
┌──────────────────────────────────────────┐
│ Infrastructure (modules, prisma, outbox)│
│  ┌────────────────────────────────────┐  │
│  │ Adapters (HTTP controllers, NATS) │  │
│  │  ┌──────────────────────────────┐  │  │
│  │  │ Application (CQRS handlers)  │  │  │
│  │  │  ┌────────────────────────┐  │  │  │
│  │  │  │ Domain (types, ports)  │  │  │  │
│  │  │  └────────────────────────┘  │  │  │
│  │  └──────────────────────────────┘  │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

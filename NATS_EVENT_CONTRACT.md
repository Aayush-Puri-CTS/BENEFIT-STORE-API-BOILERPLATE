# NATS Event Schema Contract

This document is the authoritative event contract for the current prototype scope.

- Published events: 2
- Consumed events: 2

## CloudEvents 1.0 Envelope

```ts
interface NatsEnvelope<T> {
  specversion: "1.0";
  id: string;
  source: "nuera-enrollment-api";
  type: string;
  datacontenttype: "application/json";
  time: string;
  correlationid: string;
  data: T;
}
```

## Stream Configuration

| Parameter        | Value                      |
| ---------------- | -------------------------- |
| Stream name      | `NUERA_ENROLLMENT`         |
| Subjects         | `enrollment.application.*` |
| Retention        | `limits`                   |
| Storage          | `file`                     |
| Max age          | 7 days                     |
| Duplicate window | 2 minutes                  |
| Ack policy       | `explicit`                 |
| Deliver policy   | `all`                      |

## Published Events

### `enrollment.application.initiated`

```ts
interface EnrollmentInitiatedPayload {
  enrollmentId: string;
  planId: string;
  applicantId: string | null;
  initiatedAt: string;
}
```

### `enrollment.application.submitted`

```ts
interface EnrollmentSubmittedPayload {
  enrollmentId: string;
  referenceNumber: string;
  applicantId: string | null;
  submittedAt: string;
}
```

## Consumed Events

| Subject                                    | Publisher                | Action             |
| ------------------------------------------ | ------------------------ | ------------------ |
| `enrollment.application.document-received` | External enrollment peer | Logged by listener |
| `enrollment.application.support-requested` | External enrollment peer | Logged by listener |

### `enrollment.application.document-received` Payload (suggested)

```ts
interface DocumentReceivedPayload {
  enrollmentId: string;
  documentType: string;
  receivedAt: string;
}
```

### `enrollment.application.support-requested` Payload (suggested)

```ts
interface SupportRequestedPayload {
  enrollmentId: string;
  requestedBy: string;
  requestedAt: string;
  message: string;
}
```

## Recommended Consumer

- Consumer name: `prototype-consumer`
- Filter subjects:
  - `enrollment.application.initiated`
  - `enrollment.application.submitted`
- Deliver policy: `all`
- Ack policy: `explicit`
- Max deliver: `5`
- Ack wait: `30s`

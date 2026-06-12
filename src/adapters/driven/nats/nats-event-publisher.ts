import { Inject, Injectable, Logger } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import { JetStreamClient, NatsConnection, StringCodec } from "nats";
import { EventPublisherPort } from "~/domain/ports/event-publisher.port";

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

@Injectable()
export class NatsEventPublisher implements EventPublisherPort {
  private readonly logger = new Logger(NatsEventPublisher.name);

  public constructor(
    @Inject("NATS_CONNECTION") private readonly nc: NatsConnection,
    @Inject("NATS_JS") private readonly js: JetStreamClient
  ) {}

  public async publish<TPayload extends object>(
    subject: string,
    payload: TPayload,
    correlationId: string
  ): Promise<void> {
    const envelope: NatsEnvelope<TPayload> = {
      specversion: "1.0",
      id: randomUUID(),
      source: "nuera-enrollment-api",
      type: subject,
      datacontenttype: "application/json",
      time: new Date().toISOString(),
      correlationid: correlationId,
      data: payload
    };

    await this.js.publish(subject, StringCodec().encode(JSON.stringify(envelope)));
    this.logger.debug(`Published subject=${subject}`);
  }
}

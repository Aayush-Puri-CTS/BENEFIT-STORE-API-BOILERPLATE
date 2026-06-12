import { Inject, Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { NatsConnection } from "nats";

@Injectable()
export class PlanEventsListener implements OnModuleInit {
  private readonly logger = new Logger(PlanEventsListener.name);

  public constructor(@Inject("NATS_CONNECTION") private readonly nc: NatsConnection) {}

  public async onModuleInit(): Promise<void> {
    const subDocumentReceived = this.nc.subscribe("enrollment.application.document-received");
    const subSupportRequested = this.nc.subscribe("enrollment.application.support-requested");

    this.consume("enrollment.application.document-received", subDocumentReceived);
    this.consume("enrollment.application.support-requested", subSupportRequested);
    this.logger.log("Prototype enrollment event listeners registered");
  }

  private async consume(
    subject: string,
    subscription: AsyncIterable<{ data: Uint8Array }>
  ): Promise<void> {
    for await (const message of subscription) {
      const decoded = new TextDecoder().decode(message.data);
      this.logger.log(`Consumed event on ${subject}: ${decoded}`);
    }
  }
}

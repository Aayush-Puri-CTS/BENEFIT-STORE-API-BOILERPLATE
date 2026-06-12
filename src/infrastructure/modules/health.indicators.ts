import { Inject, Injectable } from "@nestjs/common";
import { NatsConnection } from "nats";

@Injectable()
export class NatsHealthIndicator {
  public constructor(@Inject("NATS_CONNECTION") private readonly nc: NatsConnection) {}

  public async ping(): Promise<void> {
    if (this.nc.isClosed()) {
      throw new Error("NATS connection is closed");
    }
    await this.nc.flush();
  }
}

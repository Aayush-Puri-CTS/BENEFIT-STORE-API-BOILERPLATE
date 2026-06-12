import { Global, Module } from "@nestjs/common";
import {
  connect,
  JetStreamClient,
  JetStreamManager,
  NatsConnection,
  RetentionPolicy,
  StorageType,
  StringCodec
} from "nats";
import { NatsEventPublisher } from "./nats-event-publisher";

@Global()
@Module({
  providers: [
    {
      provide: "NATS_CONNECTION",
      useFactory: async (): Promise<NatsConnection> => {
        return connect({ servers: process.env.NATS_URL ?? "nats://localhost:4222" });
      }
    },
    {
      provide: "NATS_JSM",
      useFactory: async (nc: NatsConnection): Promise<JetStreamManager> => {
        const jsm = await nc.jetstreamManager();
        await jsm.streams.add({
          name: "NUERA_ENROLLMENT",
          subjects: ["enrollment.application.*"],
          max_age: 7 * 24 * 60 * 60 * 1_000_000_000,
          duplicate_window: 2 * 60 * 1_000_000_000,
          storage: StorageType.File,
          retention: RetentionPolicy.Limits
        });

        return jsm;
      },
      inject: ["NATS_CONNECTION"]
    },
    {
      provide: "NATS_JS",
      useFactory: (nc: NatsConnection): JetStreamClient => nc.jetstream(),
      inject: ["NATS_CONNECTION"]
    },
    {
      provide: "NATS_CODEC",
      useFactory: () => StringCodec()
    },
    NatsEventPublisher
  ],
  exports: ["NATS_CONNECTION", "NATS_JS", "NATS_JSM", "NATS_CODEC", NatsEventPublisher]
})
export class NatsModule {}

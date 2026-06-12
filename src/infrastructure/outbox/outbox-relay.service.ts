import { Inject, Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";
import { NatsEventPublisher } from "~/adapters/driven/nats/nats-event-publisher";

@Injectable()
export class OutboxRelayService implements OnModuleInit {
  private readonly logger = new Logger(OutboxRelayService.name);

  public constructor(
    private readonly prisma: PrismaService,
    @Inject(NatsEventPublisher)
    private readonly publisher: NatsEventPublisher
  ) {}

  public async onModuleInit(): Promise<void> {
    await this.relay();
  }

  @Cron(CronExpression.EVERY_5_SECONDS)
  public async relay(): Promise<void> {
    const events = await this.prisma.outboxEvent.findMany({
      where: { published: false },
      orderBy: { createdAt: "asc" },
      take: 50
    });

    for (const event of events) {
      try {
        await this.publisher.publish(event.subject, event.payload as object, `outbox-${event.id}`);
        await this.prisma.outboxEvent.update({
          where: { id: event.id },
          data: { published: true, publishedAt: new Date() }
        });
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "unknown relay error";
        await this.prisma.outboxEvent.update({
          where: { id: event.id },
          data: {
            retryCount: { increment: 1 },
            lastError: message
          }
        });
        this.logger.error(`outbox relay failure event_id=${event.id} error=${message}`);
      }
    }

    if (events.length > 0) {
      this.logger.log(`metric=outbox_relay batch_size=${events.length}`);
    }
  }
}

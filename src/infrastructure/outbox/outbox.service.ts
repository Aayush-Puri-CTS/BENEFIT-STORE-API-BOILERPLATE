import { Injectable } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";

@Injectable()
export class OutboxService {
  public constructor(private readonly prisma: PrismaService) {}

  public async write(
    eventType: string,
    subject: string,
    payload: object,
    prismaClient?: PrismaClient
  ): Promise<void> {
    const client = prismaClient ?? this.prisma;
    await client.outboxEvent.create({
      data: {
        eventType,
        subject,
        payload,
        published: false
      }
    });
  }
}

import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";
import { NatsHealthIndicator } from "~/infrastructure/modules/health.indicators";

@ApiTags("Health")
@Controller({ path: "health", version: "1" })
export class HealthController {
  public constructor(
    private readonly prisma: PrismaService,
    private readonly natsIndicator: NatsHealthIndicator
  ) {}

  @Get()
  public getLiveness(): { status: string } {
    return { status: "ok" };
  }

  @Get("ready")
  public async getReadiness(): Promise<{ status: string }> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      await this.natsIndicator.ping();
      return { status: "ok" };
    } catch {
      throw new ServiceUnavailableException("Dependencies are not ready");
    }
  }
}

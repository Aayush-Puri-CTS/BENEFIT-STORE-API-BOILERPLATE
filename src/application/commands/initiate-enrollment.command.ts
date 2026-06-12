import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { EnrollmentStep, EnrollmentStatus } from "~/domain/entities/enrollment.types";
import { OutboxService } from "~/infrastructure/outbox/outbox.service";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";

export class InitiateEnrollmentCommand {
  public constructor(
    public readonly planId: string,
    public readonly applicantId?: string
  ) {}
}

@CommandHandler(InitiateEnrollmentCommand)
export class InitiateEnrollmentHandler
  implements ICommandHandler<InitiateEnrollmentCommand, { enrollmentId: string }>
{
  public constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService
  ) {}

  public async execute(command: InitiateEnrollmentCommand): Promise<{ enrollmentId: string }> {
    const created = await this.prisma.enrollmentApplication.create({
      data: {
        planId: command.planId,
        applicantId: command.applicantId ?? null,
        sessionToken: `tok_${Math.random().toString(36).slice(2, 14)}`,
        status: EnrollmentStatus.INITIATED,
        currentStep: EnrollmentStep.PLAN_SELECTION,
        expiresAt: new Date(Date.now() + 72 * 60 * 60 * 1000)
      }
    });

    await this.outbox.write("enrollment.application.initiated", "enrollment.application.initiated", {
      enrollmentId: created.id,
      applicantId: created.applicantId,
      planId: created.planId,
      initiatedAt: new Date().toISOString()
    });

    return { enrollmentId: created.id };
  }
}

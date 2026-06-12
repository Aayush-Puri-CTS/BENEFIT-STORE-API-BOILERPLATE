import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { EnrollmentStep, EnrollmentStatus } from "~/domain/entities/enrollment.types";
import { OutboxService } from "~/infrastructure/outbox/outbox.service";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";

export class SubmitEnrollmentCommand {
  public constructor(public readonly enrollmentId: string) {}
}

@CommandHandler(SubmitEnrollmentCommand)
export class SubmitEnrollmentHandler
  implements ICommandHandler<SubmitEnrollmentCommand, { referenceNumber: string }>
{
  public constructor(
    private readonly prisma: PrismaService,
    private readonly outbox: OutboxService
  ) {}

  public async execute(command: SubmitEnrollmentCommand): Promise<{ referenceNumber: string }> {
    const referenceNumber = `NUE-${new Date().getUTCFullYear()}-${Math.floor(Math.random() * 100000)
      .toString()
      .padStart(5, "0")}`;

    const updated = await this.prisma.enrollmentApplication.update({
      where: { id: command.enrollmentId },
      data: {
        referenceNumber,
        status: EnrollmentStatus.SUBMITTED,
        currentStep: EnrollmentStep.SUBMITTED,
        submittedAt: new Date(),
        effectiveDate: new Date()
      }
    });

    await this.outbox.write("enrollment.application.submitted", "enrollment.application.submitted", {
      enrollmentId: updated.id,
      referenceNumber,
      applicantId: updated.applicantId,
      submittedAt: new Date().toISOString()
    });

    return { referenceNumber };
  }
}

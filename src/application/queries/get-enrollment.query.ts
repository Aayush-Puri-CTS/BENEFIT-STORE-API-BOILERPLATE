import { NotFoundException } from "@nestjs/common";
import { IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";

export class GetEnrollmentQuery {
  public constructor(public readonly enrollmentId: string) {}
}

export interface EnrollmentView {
  id: string;
  planId: string;
  applicantId: string | null;
  status: string;
  currentStep: string;
  referenceNumber: string | null;
  createdAt: Date;
  updatedAt: Date;
}

@QueryHandler(GetEnrollmentQuery)
export class GetEnrollmentHandler implements IQueryHandler<GetEnrollmentQuery, EnrollmentView> {
  public constructor(private readonly prisma: PrismaService) {}

  public async execute(query: GetEnrollmentQuery): Promise<EnrollmentView> {
    const enrollment = await this.prisma.enrollmentApplication.findUnique({
      where: { id: query.enrollmentId },
      select: {
        id: true,
        planId: true,
        applicantId: true,
        status: true,
        currentStep: true,
        referenceNumber: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!enrollment) {
      throw new NotFoundException("Enrollment not found");
    }

    return {
      ...enrollment,
      status: enrollment.status,
      currentStep: enrollment.currentStep
    };
  }
}

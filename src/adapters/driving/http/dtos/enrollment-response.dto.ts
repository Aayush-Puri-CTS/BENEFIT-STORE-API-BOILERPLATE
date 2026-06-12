import { ApiProperty } from "@nestjs/swagger";
import { EnrollmentStep, EnrollmentStatus } from "~/domain/entities/enrollment.types";

export class EnrollmentResponseDto {
  @ApiProperty({
    description: "Unique enrollment ID",
    example: "clv123456789"
  })
  public id!: string;

  @ApiProperty({
    description: "Plan ID associated with enrollment",
    example: "plan_123456"
  })
  public planId!: string;

  @ApiProperty({
    description: "Applicant ID (nullable)",
    example: "applicant_789",
    nullable: true
  })
  public applicantId!: string | null;

  @ApiProperty({
    description: "Current enrollment status",
    enum: EnrollmentStatus,
    example: EnrollmentStatus.INITIATED
  })
  public status!: EnrollmentStatus;

  @ApiProperty({
    description: "Current step in enrollment flow",
    enum: EnrollmentStep,
    example: EnrollmentStep.PLAN_SELECTION
  })
  public currentStep!: EnrollmentStep;

  @ApiProperty({
    description: "Enrollment reference number (generated on submission)",
    example: "NUE-2026-12345",
    nullable: true
  })
  public referenceNumber!: string | null;

  @ApiProperty({
    description: "First name of applicant (if provided)",
    example: "John",
    nullable: true
  })
  public firstName!: string | null;

  @ApiProperty({
    description: "Last name of applicant (if provided)",
    example: "Doe",
    nullable: true
  })
  public lastName!: string | null;

  @ApiProperty({
    description: "Email of applicant (if provided)",
    example: "john.doe@example.com",
    nullable: true
  })
  public email!: string | null;

  @ApiProperty({
    description: "Whether applicant agreed to terms",
    example: false,
    nullable: true
  })
  public agreedToTerms!: boolean | null;

  @ApiProperty({
    description: "Timestamp when agreement was accepted",
    example: "2026-06-11T08:30:00Z",
    nullable: true
  })
  public agreedAt!: string | null;

  @ApiProperty({
    description: "Timestamp when enrollment was submitted",
    example: "2026-06-11T09:00:00Z",
    nullable: true
  })
  public submittedAt!: string | null;

  @ApiProperty({
    description: "Enrollment expiration date",
    example: "2026-06-14T08:30:00Z"
  })
  public expiresAt!: string;

  @ApiProperty({
    description: "When the enrollment was created",
    example: "2026-06-11T08:30:00Z"
  })
  public createdAt!: string;

  @ApiProperty({
    description: "When the enrollment was last updated",
    example: "2026-06-11T09:00:00Z"
  })
  public updatedAt!: string;
}

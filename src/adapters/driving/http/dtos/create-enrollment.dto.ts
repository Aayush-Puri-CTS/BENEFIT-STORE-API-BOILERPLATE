import { ApiProperty } from "@nestjs/swagger";

export class CreateEnrollmentDto {
  @ApiProperty({
    description: "Plan ID for enrollment",
    example: "plan_123456",
    type: "string"
  })
  public planId!: string;

  @ApiProperty({
    description: "Applicant ID (optional)",
    example: "applicant_789",
    type: "string",
    required: false
  })
  public applicantId?: string;
}

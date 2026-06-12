import { ApiProperty } from "@nestjs/swagger";

export class InitiateEnrollmentResponseDto {
  @ApiProperty({
    description: "The newly created enrollment ID",
    example: "clv123456789"
  })
  public enrollmentId!: string;
}

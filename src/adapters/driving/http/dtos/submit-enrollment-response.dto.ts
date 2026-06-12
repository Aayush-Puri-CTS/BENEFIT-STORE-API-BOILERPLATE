import { ApiProperty } from "@nestjs/swagger";

export class SubmitEnrollmentResponseDto {
  @ApiProperty({
    description: "The generated reference number for the submission",
    example: "NUE-2026-12345"
  })
  public referenceNumber!: string;
}

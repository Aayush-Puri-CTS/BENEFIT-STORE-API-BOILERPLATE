import { ApiProperty } from "@nestjs/swagger";

export class AgreementDto {
  @ApiProperty({
    description: "Whether the applicant agreed to terms and conditions",
    example: true,
    type: "boolean"
  })
  public agreedToTerms!: boolean;
}

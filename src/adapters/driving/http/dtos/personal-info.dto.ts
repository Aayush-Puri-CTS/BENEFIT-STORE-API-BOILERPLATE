import { ApiProperty } from "@nestjs/swagger";

export class PersonalInfoDto {
  @ApiProperty({
    description: "First name of the applicant",
    example: "John",
    type: "string"
  })
  public firstName!: string;

  @ApiProperty({
    description: "Last name of the applicant",
    example: "Doe",
    type: "string"
  })
  public lastName!: string;

  @ApiProperty({
    description: "Email address of the applicant",
    example: "john.doe@example.com",
    type: "string"
  })
  public email!: string;
}

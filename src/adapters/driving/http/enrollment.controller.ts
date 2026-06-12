import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Patch,
  Post
} from "@nestjs/common";
import { CommandBus, QueryBus } from "@nestjs/cqrs";
import { ApiBody, ApiResponse, ApiTags } from "@nestjs/swagger";
import { InitiateEnrollmentCommand } from "~/application/commands/initiate-enrollment.command";
import { SubmitEnrollmentCommand } from "~/application/commands/submit-enrollment.command";
import { GetEnrollmentQuery } from "~/application/queries/get-enrollment.query";
import { EnrollmentStep, EnrollmentStatus } from "~/domain/entities/enrollment.types";
import { PrismaService } from "~/infrastructure/prisma/prisma.service";
import {
  AgreementDto,
  CreateEnrollmentDto,
  EnrollmentResponseDto,
  InitiateEnrollmentResponseDto,
  PersonalInfoDto,
  SubmitEnrollmentResponseDto
} from "./dtos";

@ApiTags("Enrollment")
@Controller({ path: "enrollments", version: "1" })
export class EnrollmentController {
  public constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
    private readonly prisma: PrismaService
  ) {}

  @Post()
  @HttpCode(201)
  @ApiBody({ type: CreateEnrollmentDto })
  @ApiResponse({
    status: 201,
    description: "Enrollment successfully initiated",
    type: InitiateEnrollmentResponseDto
  })
  @ApiResponse({
    status: 400,
    description: "Invalid request body"
  })
  public async initiate(@Body() body: CreateEnrollmentDto): Promise<InitiateEnrollmentResponseDto> {
    return this.commandBus.execute(
      new InitiateEnrollmentCommand(body.planId, body.applicantId)
    );
  }

  @Get(":id")
  @ApiResponse({
    status: 200,
    description: "Enrollment details retrieved successfully",
    type: EnrollmentResponseDto
  })
  @ApiResponse({
    status: 404,
    description: "Enrollment not found"
  })
  public async getEnrollment(@Param("id") id: string): Promise<EnrollmentResponseDto> {
    return this.queryBus.execute(new GetEnrollmentQuery(id));
  }

  @Patch(":id/agreement")
  @HttpCode(204)
  @ApiBody({ type: AgreementDto })
  @ApiResponse({
    status: 204,
    description: "Agreement acceptance recorded"
  })
  @ApiResponse({
    status: 404,
    description: "Enrollment not found"
  })
  public async acceptAgreement(@Param("id") id: string, @Body() body: AgreementDto): Promise<void> {
    await this.prisma.enrollmentApplication.update({
      where: { id },
      data: {
        agreedToTerms: body.agreedToTerms,
        agreedAt: body.agreedToTerms ? new Date() : null,
        currentStep: EnrollmentStep.AGREEMENT,
        status: EnrollmentStatus.IN_PROGRESS
      }
    });
  }

  @Patch(":id/personal-info")
  @HttpCode(204)
  @ApiBody({ type: PersonalInfoDto })
  @ApiResponse({
    status: 204,
    description: "Personal information saved"
  })
  @ApiResponse({
    status: 404,
    description: "Enrollment not found"
  })
  public async savePersonalInfo(@Param("id") id: string, @Body() body: PersonalInfoDto): Promise<void> {
    await this.prisma.enrollmentApplication.update({
      where: { id },
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        currentStep: EnrollmentStep.PERSONAL_INFO,
        status: EnrollmentStatus.IN_PROGRESS
      }
    });
  }

  @Post(":id/submit")
  @HttpCode(200)
  @ApiResponse({
    status: 200,
    description: "Enrollment submitted successfully",
    type: SubmitEnrollmentResponseDto
  })
  @ApiResponse({
    status: 404,
    description: "Enrollment not found"
  })
  public async submit(@Param("id") id: string): Promise<SubmitEnrollmentResponseDto> {
    return this.commandBus.execute(new SubmitEnrollmentCommand(id));
  }
}

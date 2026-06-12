import { Module } from "@nestjs/common";
import { CqrsModule } from "@nestjs/cqrs";
import { EnrollmentController } from "~/adapters/driving/http/enrollment.controller";
import { InitiateEnrollmentHandler } from "~/application/commands/initiate-enrollment.command";
import { SubmitEnrollmentHandler } from "~/application/commands/submit-enrollment.command";
import { GetEnrollmentHandler } from "~/application/queries/get-enrollment.query";
import { OutboxRelayService } from "~/infrastructure/outbox/outbox-relay.service";
import { OutboxService } from "~/infrastructure/outbox/outbox.service";

@Module({
  imports: [CqrsModule],
  controllers: [EnrollmentController],
  providers: [
    OutboxService,
    OutboxRelayService,
    InitiateEnrollmentHandler,
    SubmitEnrollmentHandler,
    GetEnrollmentHandler
  ]
})
export class EnrollmentModule {}

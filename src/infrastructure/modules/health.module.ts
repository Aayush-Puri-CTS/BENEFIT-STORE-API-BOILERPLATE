import { Module } from "@nestjs/common";
import { HealthController } from "~/adapters/driving/http/health.controller";
import { NatsHealthIndicator } from "./health.indicators";

@Module({
  controllers: [HealthController],
  providers: [NatsHealthIndicator]
})
export class HealthModule {}

import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ScheduleModule } from "@nestjs/schedule";
import { APP_FILTER, APP_INTERCEPTOR } from "@nestjs/core";
import { LoggerModule } from "nestjs-pino";
import { AllExceptionsFilter } from "@shared_lib_nue/shared-errors";
import { TransformResponseInterceptor } from "@shared_lib_nue/shared-response";
import { NatsModule } from "~/adapters/driven/nats/nats.module";
import { PlanEventsListener } from "~/adapters/driving/nats/plan-events.listener";
import appConfig from "~/infrastructure/config/app.config";
import { validateEnv } from "~/infrastructure/config/env.validation";
import { CorrelationIdInterceptor } from "~/infrastructure/interceptors/correlation-id.interceptor";
import { LoggingInterceptor } from "~/infrastructure/interceptors/logging.interceptor";
import { EnrollmentModule } from "./enrollment.module";
import { HealthModule } from "./health.module";
import { PrismaModule } from "./prisma.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
      validate: validateEnv
    }),
    LoggerModule.forRoot(
      process.env.NODE_ENV !== "production"
        ? {
            pinoHttp: {
              level: process.env.LOG_LEVEL ?? "info",
              transport: { target: "pino-pretty", options: { singleLine: true } }
            }
          }
        : {
            pinoHttp: {
              level: process.env.LOG_LEVEL ?? "info"
            }
          }
    ),
    ScheduleModule.forRoot(),
    PrismaModule,
    NatsModule,
    EnrollmentModule,
    HealthModule
  ],
  providers: [
    PlanEventsListener,
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_INTERCEPTOR, useClass: CorrelationIdInterceptor },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: TransformResponseInterceptor }
  ]
})
export class AppModule {}

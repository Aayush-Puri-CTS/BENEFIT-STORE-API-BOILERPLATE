import { NestFactory } from "@nestjs/core";
import { FastifyAdapter, NestFastifyApplication } from "@nestjs/platform-fastify";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";
import { Logger } from "nestjs-pino";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { VersioningType } from "@nestjs/common";
import { AppModule } from "~/infrastructure/modules/app.module";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ logger: false })
  );

  await app.register(helmet);
  await app.register(cors, {
    origin: (process.env.ALLOWED_ORIGINS ?? "http://localhost:5173").split(","),
    credentials: true,
    methods: ["GET", "POST", "PATCH"],
    allowedHeaders: ["Authorization", "Content-Type"]
  });

  app.setGlobalPrefix("api");
  app.enableVersioning({ type: VersioningType.URI, prefix: "v" });
  app.useLogger(app.get(Logger));

  if ((process.env.ENABLE_SWAGGER ?? "true") === "true") {
    const config = new DocumentBuilder()
      .setTitle("Nuera Enrollment API")
      .setDescription("Enrollment backend service")
      .setVersion("1.0.0")
      .addBearerAuth()
      .build();

    const doc = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("api/docs", app, doc);
  }

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port, "0.0.0.0");
}

bootstrap();

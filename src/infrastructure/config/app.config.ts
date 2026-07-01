import { registerAs } from "@nestjs/config";
import { AppEnv } from "./env.validation";

export default registerAs("app", (): AppEnv => ({
  NODE_ENV: process.env.NODE_ENV as AppEnv["NODE_ENV"],
  PORT: Number(process.env.PORT ?? 3000),
  SERVICE_NAME: process.env.SERVICE_NAME ?? "nuera-enrollment-api",
  DATABASE_URL: process.env.DATABASE_URL ?? "",
  DATABASE_POOL_MIN: Number(process.env.DATABASE_POOL_MIN ?? 2),
  DATABASE_POOL_MAX: Number(process.env.DATABASE_POOL_MAX ?? 10),
  KEYCLOAK_JWKS_URI: process.env.KEYCLOAK_JWKS_URI ?? "",
  KEYCLOAK_ISSUER: process.env.KEYCLOAK_ISSUER ?? "",
  KEYCLOAK_AUDIENCE: process.env.KEYCLOAK_AUDIENCE ?? "",
  KEYCLOAK_CLIENT_ID: process.env.KEYCLOAK_CLIENT_ID ?? "",
  KEYCLOAK_CLIENT_SECRET: process.env.KEYCLOAK_CLIENT_SECRET ?? "",
  NATS_URL: process.env.NATS_URL ?? "nats://localhost:4222",
  NATS_STREAM_NAME: process.env.NATS_STREAM_NAME ?? "NUERA_ENROLLMENT",
  NATS_CONSUMER_NAME: process.env.NATS_CONSUMER_NAME ?? "enrollment-consumer",
  ENROLLMENT_TTL_HOURS: Number(process.env.ENROLLMENT_TTL_HOURS ?? 72),
  SESSION_TOKEN_SECRET: process.env.SESSION_TOKEN_SECRET ?? "",
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS ?? "http://localhost:5173",
  ENABLE_SWAGGER: (process.env.ENABLE_SWAGGER ?? "true") === "true",
  ENABLE_GUEST_FLOW: (process.env.ENABLE_GUEST_FLOW ?? "true") === "true",
  SENTRY_DSN: process.env.SENTRY_DSN
}));

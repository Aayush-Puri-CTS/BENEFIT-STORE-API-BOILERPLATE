import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "staging", "production", "test"]),
  PORT: z.coerce.number().default(3000),
  SERVICE_NAME: z.string().default("nuera-enrollment-api"),

  DATABASE_URL: z.string().url(),
  DATABASE_POOL_MIN: z.coerce.number().default(2),
  DATABASE_POOL_MAX: z.coerce.number().default(10),

  KEYCLOAK_JWKS_URI: z.string().url(),
  KEYCLOAK_ISSUER: z.string().url(),
  KEYCLOAK_AUDIENCE: z.string(),
  KEYCLOAK_CLIENT_ID: z.string(),
  KEYCLOAK_CLIENT_SECRET: z.string(),

  NATS_URL: z.string().default("nats://localhost:4222"),
  NATS_STREAM_NAME: z.string().default("NUERA_ENROLLMENT"),
  NATS_CONSUMER_NAME: z.string().default("enrollment-consumer"),

  ENROLLMENT_TTL_HOURS: z.coerce.number().default(72),
  SESSION_TOKEN_SECRET: z.string().min(32),

  ALLOWED_ORIGINS: z.string().default("http://localhost:5173"),
  ENABLE_SWAGGER: z.coerce.boolean().default(true),
  ENABLE_GUEST_FLOW: z.coerce.boolean().default(true),

  SENTRY_DSN: z.string().url().optional()
});

export type AppEnv = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): AppEnv {
  const result = envSchema.safeParse(config);
  if (!result.success) {
    throw new Error(
      `Environment validation failed:\n${result.error.issues
        .map((i) => `  ${i.path.join(".")}: ${i.message}`)
        .join("\n")}`
    );
  }
  return result.data;
}

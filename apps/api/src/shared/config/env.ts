// src/shared/config/env.ts
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3333),
  DATABASE_URL: z.string().min(1),
  CORS_ORIGINS: z.string().optional(),
  // REDIS_URL: z.string().min(1),
  // JWT_SECRET: z.string().min(32),
  // ACCESS_TOKEN_EXPIRES_IN: z.coerce.number().default(15),
  // REFRESH_TOKEN_EXPIRES_IN: z.coerce.number().default(10080)
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:");
  console.error(z.prettifyError(parsed.error));
  process.exit(1);
}

export const env = parsed.data;

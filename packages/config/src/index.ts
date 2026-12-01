import type { AppEnvironment } from '@railways/contracts';
import {
  appEnvironmentSchema,
  commaSeparatedOriginsSchema,
  logLevelSchema,
  nonEmptyStringSchema,
  parseWithSchema,
  portSchema,
  positiveIntSchema,
} from '@railways/validation';
import { z } from 'zod';

const postgresUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => value.startsWith('postgresql://') || value.startsWith('postgres://'),
    'DATABASE_URL must be a valid PostgreSQL connection string',
  );

const optionalRedisUrlSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined))
  .refine(
    (value) => value === undefined || value.startsWith('redis://') || value.startsWith('rediss://'),
    'REDIS_URL must start with redis:// or rediss:// when provided',
  );

export const apiEnvSchema = z.object({
  APP_ENV: appEnvironmentSchema.default('local'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  TZ: nonEmptyStringSchema.default('Asia/Kolkata'),
  LOG_LEVEL: logLevelSchema.default('info'),
  API_HOST: nonEmptyStringSchema.default('0.0.0.0'),
  API_PORT: portSchema.default(4100),
  API_PREFIX: nonEmptyStringSchema.default('api/v1'),
  CORS_ORIGINS: z
    .string()
    .trim()
    .default('http://localhost:3100,http://127.0.0.1:3100')
    .pipe(commaSeparatedOriginsSchema),
  DATABASE_URL: postgresUrlSchema,
  REDIS_URL: optionalRedisUrlSchema,
});

export type ApiEnv = z.infer<typeof apiEnvSchema>;

export const workerEnvSchema = z.object({
  APP_ENV: appEnvironmentSchema.default('local'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  TZ: nonEmptyStringSchema.default('Asia/Kolkata'),
  LOG_LEVEL: logLevelSchema.default('info'),
  WORKER_ID: nonEmptyStringSchema.default('worker-local-1'),
  WORKER_HEARTBEAT_INTERVAL_MS: positiveIntSchema.default(10000),
  DATABASE_URL: postgresUrlSchema,
  REDIS_URL: optionalRedisUrlSchema,
});

export type WorkerEnv = z.infer<typeof workerEnvSchema>;

/**
 * Frontend environment schema. Strictly limited to NEXT_PUBLIC_* variables;
 * database credentials and backend secrets must never appear here.
 */
export const webEnvSchema = z.object({
  NEXT_PUBLIC_APP_ENV: appEnvironmentSchema.default('local'),
  NEXT_PUBLIC_API_URL: z.string().trim().url().default('http://localhost:4100'),
  NEXT_PUBLIC_TIMEZONE: nonEmptyStringSchema.default('Asia/Kolkata'),
});

export type WebEnv = z.infer<typeof webEnvSchema>;

export function parseApiEnv(rawEnv: Record<string, string | undefined>): ApiEnv {
  return parseWithSchema(apiEnvSchema, rawEnv, 'Invalid API environment configuration');
}

export function parseWorkerEnv(rawEnv: Record<string, string | undefined>): WorkerEnv {
  return parseWithSchema(workerEnvSchema, rawEnv, 'Invalid worker environment configuration');
}

export function parseWebEnv(rawEnv: Record<string, string | undefined>): WebEnv {
  return parseWithSchema(webEnvSchema, rawEnv, 'Invalid web environment configuration');
}

export const REDACT_LOG_PATHS: string[] = [
  'req.headers.authorization',
  'req.headers.cookie',
  'res.headers["set-cookie"]',
  '*.password',
  '*.token',
  '*.secret',
  '*.databaseUrl',
  '*.DATABASE_URL',
];

export function isProductionEnvironment(appEnv: AppEnvironment): boolean {
  return appEnv === 'production';
}

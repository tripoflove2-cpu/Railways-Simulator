import { DomainError } from '@railways/domain';
import { z, type ZodIssue, type ZodType } from 'zod';

export const appEnvironmentSchema = z.enum(['local', 'staging', 'production']);

export const logLevelSchema = z.enum([
  'fatal',
  'error',
  'warn',
  'info',
  'debug',
  'trace',
  'silent',
]);

export const nonEmptyStringSchema = z.string().trim().min(1);

export const portSchema = z.coerce.number().int().min(1).max(65535);

export const positiveIntSchema = z.coerce.number().int().positive();

export const commaSeparatedOriginsSchema = z
  .string()
  .trim()
  .min(1)
  .transform((value) =>
    value
      .split(',')
      .map((origin) => origin.trim())
      .filter((origin) => origin.length > 0),
  )
  .refine((origins) => origins.length > 0, {
    message: 'At least one valid CORS origin is required',
  });

export interface ValidationFieldError {
  path: string;
  message: string;
}

/**
 * Error thrown when API or startup configuration fails schema validation.
 */
export class ValidationBoundaryError extends DomainError {
  public readonly issues: ValidationFieldError[];

  public constructor(message: string, issues: ValidationFieldError[]) {
    super('VALIDATION_ERROR', message, 400, { issues });
    this.name = 'ValidationBoundaryError';
    this.issues = issues;
  }
}

function formatIssues(issues: ZodIssue[]): ValidationFieldError[] {
  return issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.join('.') : 'root',
    message: issue.message,
  }));
}

/**
 * Validates untrusted input against a Zod schema and throws a structured ValidationBoundaryError.
 */
export function parseWithSchema<TOutput>(
  schema: ZodType<TOutput, z.ZodTypeDef, unknown>,
  input: unknown,
  context = 'Input validation failed',
): TOutput {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ValidationBoundaryError(context, formatIssues(result.error.issues));
  }
  return result.data;
}

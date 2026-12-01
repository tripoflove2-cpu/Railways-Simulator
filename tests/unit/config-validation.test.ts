import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { parseApiEnv, parseWebEnv, parseWorkerEnv } from '../../packages/config/src';
import { RAILWAY_TIMEZONE, formatRailwayTimestamp } from '../../packages/domain/src';
import { ValidationBoundaryError, parseWithSchema } from '../../packages/validation/src';

describe('Phase 1 config & validation foundations', () => {
  it('validates API env and parses CORS origins cleanly', () => {
    const env = parseApiEnv({
      APP_ENV: 'local',
      NODE_ENV: 'development',
      DATABASE_URL:
        'postgresql://railway:railway_dev_password@localhost:5434/indian_railway_simulator',
      CORS_ORIGINS: 'http://localhost:3100, https://staging.example.com',
    });

    expect(env.API_PORT).toBe(4100);
    expect(env.API_PREFIX).toBe('api/v1');
    expect(env.TZ).toBe('Asia/Kolkata');
    expect(env.CORS_ORIGINS).toEqual(['http://localhost:3100', 'https://staging.example.com']);
    expect(env.REDIS_URL).toBeUndefined();
  });

  it('uses default CORS origin array when CORS_ORIGINS is omitted', () => {
    const env = parseApiEnv({
      DATABASE_URL:
        'postgresql://railway:railway_dev_password@localhost:5434/indian_railway_simulator',
    });

    expect(env.CORS_ORIGINS).toEqual(['http://localhost:3100', 'http://127.0.0.1:3100']);
  });

  it('rejects missing or non-postgres DATABASE_URL for API and worker', () => {
    expect(() => parseApiEnv({})).toThrow(ValidationBoundaryError);
    expect(() =>
      parseWorkerEnv({
        DATABASE_URL: 'mysql://localhost:3306/bad',
      }),
    ).toThrow(ValidationBoundaryError);
  });

  it('validates web env with defaults and rejects invalid API URL', () => {
    const valid = parseWebEnv({});
    expect(valid.NEXT_PUBLIC_APP_ENV).toBe('local');
    expect(valid.NEXT_PUBLIC_API_URL).toBe('http://localhost:4100');
    expect(valid.NEXT_PUBLIC_TIMEZONE).toBe('Asia/Kolkata');

    expect(() =>
      parseWebEnv({
        NEXT_PUBLIC_API_URL: 'not-a-url',
      }),
    ).toThrow(ValidationBoundaryError);
  });

  it('formats timestamps in Asia/Kolkata (IST)', () => {
    expect(RAILWAY_TIMEZONE).toBe('Asia/Kolkata');
    const formatted = formatRailwayTimestamp(new Date('2026-01-15T10:30:00.000Z'));
    expect(formatted).toContain('IST');
    expect(formatted).toContain('16:00:00');
  });

  it('throws structured ValidationBoundaryError from parseWithSchema', () => {
    const schema = z.object({ count: z.number().int().positive() });
    try {
      parseWithSchema(schema, { count: -3 });
      expect.unreachable('Expected ValidationBoundaryError');
    } catch (error: unknown) {
      expect(error).toBeInstanceOf(ValidationBoundaryError);
      if (error instanceof ValidationBoundaryError) {
        expect(error.code).toBe('VALIDATION_ERROR');
        expect(error.issues[0]?.path).toBe('count');
      }
    }
  });
});

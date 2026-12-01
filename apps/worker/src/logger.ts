import { REDACT_LOG_PATHS } from '@railways/config';
import pino, { type Logger } from 'pino';

export function createWorkerLogger(level: string, environment: string, workerId: string): Logger {
  return pino({
    level,
    base: {
      service: 'worker',
      environment,
      workerId,
    },
    redact: {
      paths: REDACT_LOG_PATHS,
      censor: '[REDACTED]',
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  });
}

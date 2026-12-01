import { Injectable, type LoggerService } from '@nestjs/common';
import { REDACT_LOG_PATHS } from '@railways/config';
import pino, { type Logger } from 'pino';

@Injectable()
export class StructuredLoggerService implements LoggerService {
  private readonly logger: Logger;

  public constructor(level = 'info', environment = 'local') {
    this.logger = pino({
      level,
      base: {
        service: 'api',
        environment,
      },
      redact: {
        paths: REDACT_LOG_PATHS,
        censor: '[REDACTED]',
      },
      timestamp: pino.stdTimeFunctions.isoTime,
    });
  }

  public log(message: unknown, context?: string): void {
    this.logger.info({ context }, this.stringifyMessage(message));
  }

  public error(message: unknown, trace?: string, context?: string): void {
    this.logger.error({ context, trace }, this.stringifyMessage(message));
  }

  public warn(message: unknown, context?: string): void {
    this.logger.warn({ context }, this.stringifyMessage(message));
  }

  public debug(message: unknown, context?: string): void {
    this.logger.debug({ context }, this.stringifyMessage(message));
  }

  public verbose(message: unknown, context?: string): void {
    this.logger.trace({ context }, this.stringifyMessage(message));
  }

  public child(bindings: Record<string, unknown>): Logger {
    return this.logger.child(bindings);
  }

  private stringifyMessage(message: unknown): string {
    if (typeof message === 'string') {
      return message;
    }
    if (message instanceof Error) {
      return message.message;
    }
    return JSON.stringify(message);
  }
}

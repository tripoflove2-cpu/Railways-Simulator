import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { ApiErrorEnvelope } from '@railways/contracts';
import { DomainError, toIsoTimestamp } from '@railways/domain';
import type { Response } from 'express';
import type { RequestWithId } from '../logging/request-logging.middleware';
import { StructuredLoggerService } from '../logging/structured-logger.service';

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  public constructor(private readonly logger: StructuredLoggerService) {}

  public catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<RequestWithId>();
    const requestId = req.requestId;

    if (exception instanceof DomainError) {
      const payload: ApiErrorEnvelope = {
        error: {
          code: exception.code,
          message: exception.message,
          requestId,
          timestampIso: toIsoTimestamp(),
          details: exception.details,
        },
      };
      res.status(exception.httpStatus).json(payload);
      return;
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const responseBody = exception.getResponse();
      const message =
        typeof responseBody === 'string'
          ? responseBody
          : 'message' in responseBody &&
              typeof (responseBody as { message?: unknown }).message === 'string'
            ? (responseBody as { message: string }).message
            : exception.message;

      const payload: ApiErrorEnvelope = {
        error: {
          code: `HTTP_${String(status)}`,
          message,
          requestId,
          timestampIso: toIsoTimestamp(),
        },
      };
      res.status(status).json(payload);
      return;
    }

    const errorMessage =
      exception instanceof Error ? exception.message : 'Unexpected internal error';
    this.logger.error(
      JSON.stringify({
        event: 'http.unhandled_exception',
        requestId,
        method: req.method,
        path: req.originalUrl,
        message: errorMessage,
      }),
      exception instanceof Error ? exception.stack : undefined,
      'ApiExceptionFilter',
    );

    const payload: ApiErrorEnvelope = {
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected internal error occurred',
        requestId,
        timestampIso: toIsoTimestamp(),
      },
    };
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(payload);
  }
}

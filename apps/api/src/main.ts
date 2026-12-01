import 'reflect-metadata';
import 'dotenv/config';
import type { INestApplication } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ApiExceptionFilter } from './common/http-exception.filter';
import { ApiConfigService } from './config/api-config.service';
import { StructuredLoggerService } from './logging/structured-logger.service';

export async function createConfiguredApp(): Promise<INestApplication> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ApiConfigService);
  const logger = app.get(StructuredLoggerService);

  app.useLogger(logger);
  app.setGlobalPrefix(config.env.API_PREFIX);
  app.enableCors({
    origin: config.env.CORS_ORIGINS,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });
  app.useGlobalFilters(new ApiExceptionFilter(logger));
  app.enableShutdownHooks();

  return app;
}

async function bootstrap(): Promise<void> {
  const app = await createConfiguredApp();
  const config = app.get(ApiConfigService);
  const logger = app.get(StructuredLoggerService);

  await app.listen(config.env.API_PORT, config.env.API_HOST);
  logger.log(
    `API listening on http://${config.env.API_HOST}:${String(config.env.API_PORT)}/${config.env.API_PREFIX}`,
    'Bootstrap',
  );
}

if (require.main === module) {
  bootstrap().catch((error: unknown) => {
    console.error('Failed to bootstrap API:', error);
    process.exit(1);
  });
}

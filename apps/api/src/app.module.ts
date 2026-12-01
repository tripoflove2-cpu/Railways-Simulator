import { type MiddlewareConsumer, Module, type NestModule } from '@nestjs/common';
import { ApiConfigService } from './config/api-config.service';
import { HealthController } from './health/health.controller';
import { HealthService } from './health/health.service';
import { RequestLoggingMiddleware } from './logging/request-logging.middleware';
import { StructuredLoggerService } from './logging/structured-logger.service';
import { PrismaService } from './prisma/prisma.service';

@Module({
  controllers: [HealthController],
  providers: [
    {
      provide: ApiConfigService,
      useFactory: () => new ApiConfigService(process.env),
    },
    {
      provide: StructuredLoggerService,
      inject: [ApiConfigService],
      useFactory: (config: ApiConfigService) =>
        new StructuredLoggerService(config.env.LOG_LEVEL, config.env.APP_ENV),
    },
    PrismaService,
    HealthService,
  ],
  exports: [ApiConfigService, StructuredLoggerService, PrismaService, HealthService],
})
export class AppModule implements NestModule {
  public configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestLoggingMiddleware).forRoutes('{*path}');
  }
}

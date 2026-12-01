import { Inject, Injectable, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { ApiConfigService } from '../config/api-config.service';
import { StructuredLoggerService } from '../logging/structured-logger.service';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  public constructor(
    @Inject(ApiConfigService) config: ApiConfigService,
    @Inject(StructuredLoggerService) private readonly logger: StructuredLoggerService,
  ) {
    super({
      datasources: {
        db: {
          url: config.env.DATABASE_URL,
        },
      },
    });
  }

  public async onModuleInit(): Promise<void> {
    try {
      await this.$connect();
      this.logger.log('Connected to PostgreSQL via Prisma', 'PrismaService');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown connection error';
      this.logger.warn(
        `Initial PostgreSQL connection deferred/unavailable: ${message}`,
        'PrismaService',
      );
    }
  }

  public async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }

  public async ping(): Promise<void> {
    await this.$queryRaw`SELECT 1`;
  }
}

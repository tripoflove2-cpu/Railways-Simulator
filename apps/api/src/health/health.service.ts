import net from 'node:net';
import tls from 'node:tls';
import { Inject, Injectable } from '@nestjs/common';
import type { DependencyHealth, HealthResponse, ReadinessResponse } from '@railways/contracts';
import { formatRailwayTimestamp, toIsoTimestamp } from '@railways/domain';
import { ApiConfigService } from '../config/api-config.service';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class HealthService {
  private readonly startedAtMs = Date.now();

  public constructor(
    @Inject(ApiConfigService) private readonly config: ApiConfigService,
    @Inject(PrismaService) private readonly prisma: PrismaService,
  ) {}

  public getHealth(): HealthResponse {
    const now = new Date();
    return {
      status: 'ok',
      service: 'api',
      environment: this.config.env.APP_ENV,
      timestampIso: toIsoTimestamp(now),
      timestampIst: formatRailwayTimestamp(now),
      uptimeSeconds: Math.floor((Date.now() - this.startedAtMs) / 1000),
    };
  }

  public async getReadiness(): Promise<ReadinessResponse> {
    const now = new Date();
    const database = await this.checkDatabase();
    const redis = await this.checkRedisIfConfigured();

    const isReady =
      database.status === 'up' && (redis.status === 'up' || redis.status === 'disabled');

    return {
      status: isReady ? 'ok' : 'down',
      service: 'api',
      environment: this.config.env.APP_ENV,
      timestampIso: toIsoTimestamp(now),
      timestampIst: formatRailwayTimestamp(now),
      dependencies: {
        database,
        redis,
      },
    };
  }

  private async checkDatabase(): Promise<DependencyHealth> {
    const start = Date.now();
    try {
      await this.prisma.ping();
      return {
        status: 'up',
        latencyMs: Date.now() - start,
      };
    } catch (error: unknown) {
      return {
        status: 'down',
        latencyMs: Date.now() - start,
        detail: error instanceof Error ? error.message : 'Database ping failed',
      };
    }
  }

  private async checkRedisIfConfigured(): Promise<DependencyHealth> {
    const redisUrl = this.config.env.REDIS_URL;
    if (!redisUrl) {
      return { status: 'disabled' };
    }

    const start = Date.now();
    try {
      await pingRedisUrl(redisUrl, 1500);
      return {
        status: 'up',
        latencyMs: Date.now() - start,
      };
    } catch (error: unknown) {
      return {
        status: 'down',
        latencyMs: Date.now() - start,
        detail: error instanceof Error ? error.message : 'Redis ping failed',
      };
    }
  }
}

async function pingRedisUrl(rawUrl: string, timeoutMs: number): Promise<void> {
  const parsed = new URL(rawUrl);
  const host = parsed.hostname;
  const port = parsed.port ? Number(parsed.port) : 6379;
  const useTls = parsed.protocol === 'rediss:';

  await new Promise<void>((resolve, reject) => {
    const socket = useTls
      ? tls.connect({ host, port, rejectUnauthorized: true })
      : net.createConnection({ host, port });

    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error('Redis ping timed out'));
    }, timeoutMs);

    const finish = (err?: Error): void => {
      clearTimeout(timer);
      socket.removeAllListeners();
      socket.destroy();
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    };

    socket.once('error', (err: unknown) => {
      finish(err instanceof Error ? err : new Error('Redis socket error'));
    });

    socket.once('connect', () => {
      if (parsed.password) {
        const pass = decodeURIComponent(parsed.password);
        const user = parsed.username ? decodeURIComponent(parsed.username) : '';
        const authCmd = user
          ? `*3\r\n$4\r\nAUTH\r\n$${String(Buffer.byteLength(user))}\r\n${user}\r\n$${String(Buffer.byteLength(pass))}\r\n${pass}\r\n`
          : `*2\r\n$4\r\nAUTH\r\n$${String(Buffer.byteLength(pass))}\r\n${pass}\r\n`;
        socket.write(authCmd);
      }
      socket.write('*1\r\n$4\r\nPING\r\n');
    });

    socket.on('data', (chunk: Buffer) => {
      const text = chunk.toString('utf8');
      if (text.includes('+PONG')) {
        finish();
      } else if (text.startsWith('-')) {
        finish(new Error(text.trim()));
      }
    });
  });
}

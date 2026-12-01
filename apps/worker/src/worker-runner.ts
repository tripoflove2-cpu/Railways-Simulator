import { PrismaClient } from '@prisma/client';
import { type WorkerEnv, parseWorkerEnv } from '@railways/config';
import { formatRailwayTimestamp } from '@railways/domain';
import type { Logger } from 'pino';
import { createWorkerLogger } from './logger';

export class SimulationWorkerRunner {
  private readonly env: WorkerEnv;
  private readonly logger: Logger;
  private readonly prisma: PrismaClient;
  private timer: NodeJS.Timeout | undefined;
  private startedAt: Date | undefined;
  private running = false;

  public constructor(rawEnv: Record<string, string | undefined> = process.env) {
    this.env = parseWorkerEnv(rawEnv);
    this.logger = createWorkerLogger(this.env.LOG_LEVEL, this.env.APP_ENV, this.env.WORKER_ID);
    this.prisma = new PrismaClient({
      datasources: {
        db: {
          url: this.env.DATABASE_URL,
        },
      },
    });
  }

  public async start(): Promise<void> {
    if (this.running) {
      return;
    }

    await this.prisma.$connect();
    this.startedAt = new Date();
    this.running = true;

    await this.recordHeartbeat('RUNNING');

    this.logger.info(
      {
        event: 'worker.started',
        startedAtIst: formatRailwayTimestamp(this.startedAt),
        heartbeatIntervalMs: this.env.WORKER_HEARTBEAT_INTERVAL_MS,
      },
      'Simulation worker started independently',
    );

    this.timer = setInterval(() => {
      void this.tickHeartbeat();
    }, this.env.WORKER_HEARTBEAT_INTERVAL_MS);
  }

  public async tickHeartbeat(): Promise<void> {
    if (!this.running) {
      return;
    }

    try {
      await this.recordHeartbeat('RUNNING');
      this.logger.debug(
        {
          event: 'worker.heartbeat',
          beatAtIst: formatRailwayTimestamp(new Date()),
        },
        'Worker heartbeat persisted',
      );
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown heartbeat error';
      this.logger.error({ event: 'worker.heartbeat_failed', message }, 'Worker heartbeat failed');
    }
  }

  public async stop(signal = 'SIGTERM'): Promise<void> {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }

    if (this.running) {
      this.running = false;
      try {
        await this.recordHeartbeat('STOPPED');
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Failed to record STOPPED state';
        this.logger.warn({ event: 'worker.stop_heartbeat_failed', message });
      }
    }

    await this.prisma.$disconnect();
    this.logger.info({ event: 'worker.stopped', signal }, 'Simulation worker stopped cleanly');
  }

  private async recordHeartbeat(status: 'RUNNING' | 'STOPPED'): Promise<void> {
    const now = new Date();
    const startedAt = this.startedAt ?? now;
    await this.prisma.workerHeartbeat.upsert({
      where: { workerId: this.env.WORKER_ID },
      update: {
        environment: this.env.APP_ENV,
        status,
        lastBeatAt: now,
      },
      create: {
        workerId: this.env.WORKER_ID,
        environment: this.env.APP_ENV,
        status,
        startedAt,
        lastBeatAt: now,
      },
    });
  }
}

import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import type { HealthResponse, ReadinessResponse } from '../../packages/contracts/src';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createConfiguredApp } from '../../apps/api/src/main';
import { SimulationWorkerRunner } from '../../apps/worker/src/worker-runner';

const TEST_DB_URL =
  process.env.DATABASE_URL ??
  'postgresql://railway:railway_dev_password@localhost:5434/indian_railway_simulator?schema=public';

describe('Phase 1 API & Worker PostgreSQL integration', () => {
  let app: Awaited<ReturnType<typeof createConfiguredApp>>;
  let prisma: PrismaClient;

  beforeAll(async () => {
    process.env.DATABASE_URL = TEST_DB_URL;
    process.env.LOG_LEVEL = 'silent';

    app = await createConfiguredApp();
    await app.init();

    prisma = new PrismaClient({
      datasources: { db: { url: TEST_DB_URL } },
    });
    await prisma.$connect();
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  it('GET /api/v1/health returns 200 with IST timestamp and request id', async () => {
    const httpServer = app.getHttpServer() as Parameters<typeof request>[0];
    const res = await request(httpServer).get('/api/v1/health').expect(200);

    const body = res.body as HealthResponse;
    expect(body.status).toBe('ok');
    expect(body.service).toBe('api');
    expect(body.timestampIst).toContain('IST');
    expect(res.headers['x-request-id']).toBeTruthy();
  });

  it('GET /api/v1/ready returns 200 when PostgreSQL is reachable', async () => {
    const httpServer = app.getHttpServer() as Parameters<typeof request>[0];
    const res = await request(httpServer).get('/api/v1/ready').expect(200);

    const body = res.body as ReadinessResponse;
    expect(body.status).toBe('ok');
    expect(body.dependencies.database.status).toBe('up');
    expect(typeof body.dependencies.database.latencyMs).toBe('number');
  });

  it('GET /api/v1/ready returns 503 when database is unreachable', async () => {
    const previousUrl = process.env.DATABASE_URL;
    process.env.DATABASE_URL =
      'postgresql://railway:railway_dev_password@127.0.0.1:59999/indian_railway_simulator?connect_timeout=1';

    const failingApp = await createConfiguredApp();
    await failingApp.init();

    try {
      const httpServer = failingApp.getHttpServer() as Parameters<typeof request>[0];
      const res = await request(httpServer).get('/api/v1/ready').expect(503);
      const body = res.body as ReadinessResponse;
      expect(body.status).toBe('down');
      expect(body.dependencies.database.status).toBe('down');
      expect(body.dependencies.database.detail).toBeTruthy();
    } finally {
      process.env.DATABASE_URL = previousUrl;
      await failingApp.close();
    }
  });

  it('SimulationWorkerRunner starts independently, persists heartbeat, and stops cleanly', async () => {
    const workerId = `worker-test-${String(Date.now())}`;
    const runner = new SimulationWorkerRunner({
      APP_ENV: 'local',
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      WORKER_ID: workerId,
      WORKER_HEARTBEAT_INTERVAL_MS: '60000',
      DATABASE_URL: TEST_DB_URL,
    });

    await runner.start();

    try {
      const activeRow = await prisma.workerHeartbeat.findUnique({
        where: { workerId },
      });
      expect(activeRow).not.toBeNull();
      expect(activeRow?.status).toBe('RUNNING');
    } finally {
      await runner.stop('TEST_DONE');
    }

    const stoppedRow = await prisma.workerHeartbeat.findUnique({
      where: { workerId },
    });
    expect(stoppedRow?.status).toBe('STOPPED');

    await prisma.workerHeartbeat.delete({
      where: { workerId },
    });
  });
});

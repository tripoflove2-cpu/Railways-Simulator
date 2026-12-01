# Testing Guide

## Test Layers

1. **Unit Tests (`tests/unit/*.test.ts`)**:
   - Run with `pnpm test:unit` (Vitest).
   - Verifies environment schemas (`parseApiEnv`, `parseWorkerEnv`, `parseWebEnv`), Zod boundary validation (`parseWithSchema`), and `Asia/Kolkata` timestamp formatting.
2. **Integration Tests (`tests/integration/*.test.ts`)**:
   - Run with `pnpm test:integration` (Vitest + Supertest + real PostgreSQL via Prisma).
   - Verifies `/api/v1/health`, `/api/v1/ready` (`200` with live DB and `503` on simulated DB failure), and `SimulationWorkerRunner` lifecycle persistence (`RUNNING` -> `STOPPED`).
3. **End-to-End Smoke Tests (`tests/e2e/*.spec.ts`)**:
   - Run with `pnpm test:e2e` (Playwright).
   - Verifies the Next.js frontend renders and receives live `OK` / `UP` health & readiness status from the NestJS API.

## Pre-Phase-Gate Commands

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm db:validate
pnpm test
pnpm test:e2e
```

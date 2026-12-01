# Changelog

All notable phase completions and changes for the Indian Railway Simulator are recorded here.

## [0.1.0] — Phase 1: Project Foundation (2026-12-01)

- Added `MASTER_DEVELOPMENT_PLAN.md` defining the 8-phase build plan, rules, and quality gates.
- Initialized `pnpm` monorepo (`apps/web`, `apps/api`, `apps/worker`, `packages/config`, `packages/contracts`, `packages/domain`, `packages/validation`).
- Configured strict TypeScript (`tsconfig.base.json`), ESLint flat config (`eslint.config.mjs`), and Prettier (`.prettierrc`).
- Configured PostgreSQL + optional Redis `docker-compose.yml`, Prisma schema (`SystemMetadata`, `WorkerHeartbeat`), initial migration, and idempotent seed script (`prisma/seed.ts`).
- Implemented NestJS `/api/v1/health` and `/api/v1/ready` endpoints, CORS, `ApiExceptionFilter`, and Pino structured logging with secret redaction.
- Implemented standalone `SimulationWorkerRunner` with PostgreSQL heartbeat persistence and graceful shutdown.
- Implemented Next.js App Router + Tailwind CSS foundation status UI.
- Added Vitest unit & Supertest integration tests, Playwright E2E smoke test, deployment blueprints (`infra/`), and project documentation.

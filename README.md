# Indian Railway Simulator

Modular full-stack Indian Railway simulation platform built as a strict TypeScript `pnpm` monorepo.

> **Current Stage**: Phase 1 — Project Foundation (monorepo, Next.js frontend, NestJS API, independent worker, PostgreSQL + Prisma, shared packages, testing harness, and infrastructure templates). Railway operational features are gated for Phases 2–8 per [MASTER_DEVELOPMENT_PLAN.md](./MASTER_DEVELOPMENT_PLAN.md).

## Repository Structure

```text
apps/
  web/        Next.js (App Router, React, Tailwind CSS) frontend
  api/        NestJS REST API (/api/v1/health, /api/v1/ready, structured logging)
  worker/     Standalone persistent worker process (PostgreSQL heartbeat lifecycle)
packages/
  config/     Startup Zod environment validation and log redaction paths
  contracts/  Shared API DTO contracts and error envelope types
  domain/     Shared domain primitives, DomainError, and Asia/Kolkata formatting
  validation/ Shared Zod boundary validation helpers
prisma/       PostgreSQL schema, migrations, and idempotent seed script
tests/        Unit, Supertest integration, and Playwright E2E smoke tests
infra/        Vercel and Render deployment blueprints
```

## Quick Start (Local Development)

1. **Prerequisites**: Node.js `>=22`, pnpm `>=9`, and Docker Desktop (for PostgreSQL).
2. **Configure environment**:
   ```bash
   cp .env.example .env
   ```
3. **Start PostgreSQL (and optional Redis with `--profile redis`)**:
   ```bash
   docker compose up -d
   ```
4. **Install dependencies, generate Prisma client, migrate, and seed**:
   ```bash
   pnpm install
   pnpm db:generate
   pnpm db:migrate:deploy
   pnpm db:seed
   ```
5. **Build shared packages and start applications**:
   ```bash
   pnpm build:packages
   pnpm dev:api
   pnpm dev:worker
   pnpm dev:web
   ```

## Verification Commands

- `pnpm typecheck`
- `pnpm lint`
- `pnpm format:check`
- `pnpm build`
- `pnpm test`
- `pnpm test:e2e`

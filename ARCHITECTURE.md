# Architecture Overview

## Monorepo Boundaries

The platform separates presentation, HTTP API orchestration, persistent background simulation execution, and shared libraries into explicit workspace packages:

1. **`apps/web` (Next.js App Router)**:
   - Renders user interfaces and communicates with `apps/api` over HTTP/JSON (and Socket.IO in later phases).
   - Never imports Prisma or reads `DATABASE_URL` or backend secrets.
   - Only reads `NEXT_PUBLIC_*` environment variables validated by `@railways/config`.

2. **`apps/api` (NestJS)**:
   - Authoritative HTTP API gateway mounted under `/api/v1`.
   - Validates startup environment via `ApiConfigService` (`parseApiEnv`).
   - Uses Pino-backed `StructuredLoggerService` with secret redaction and `x-request-id` correlation middleware.
   - Normalizes error responses through `ApiExceptionFilter` (`ApiErrorEnvelope`).

3. **`apps/worker` (Standalone Node Process)**:
   - Boots independently of `apps/api` via `SimulationWorkerRunner`.
   - Validates its own startup environment (`parseWorkerEnv`), connects directly to PostgreSQL via Prisma, persists lifecycle heartbeats, and handles `SIGINT`/`SIGTERM` gracefully.

4. **Shared Packages (`packages/*`)**:
   - `@railways/contracts`: Transport-safe TypeScript interfaces (`HealthResponse`, `ReadinessResponse`, `ApiErrorEnvelope`).
   - `@railways/domain`: Pure domain primitives (`DomainError`, `RAILWAY_TIMEZONE`, `formatRailwayTimestamp`).
   - `@railways/validation`: Zod boundary validation helpers (`parseWithSchema`, `ValidationBoundaryError`).
   - `@railways/config`: Strict startup environment schemas for API, worker, and web, plus log redaction paths.

## Timezone Convention

All backend and UI railway displays use `Asia/Kolkata` (`IST`) formatted consistently alongside canonical UTC ISO timestamps (`timestampIso`, `timestampIst`).

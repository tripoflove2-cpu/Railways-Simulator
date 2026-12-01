# Database Architecture & Migration Workflow

## Database Engine

- **Engine**: Dedicated PostgreSQL 16 instance (`indian_railway_simulator`), isolated from any unrelated systems.
- **ORM**: Prisma (`prisma/schema.prisma`).

## Phase 1 Schema Models

- `system_metadata` (`SystemMetadata`): Key-value foundation metadata table populated idempotently by `prisma/seed.ts` to verify schema migrations and transactional upserts.
- `worker_heartbeats` (`WorkerHeartbeat`): Lifecycle tracking table written by `apps/worker` (`RUNNING` / `STOPPED`) to verify independent worker connectivity and shutdown persistence.

## Safe Migration & Seed Workflow

- Validate schema syntax: `pnpm db:validate`
- Generate Prisma client: `pnpm db:generate`
- Create a new migration locally: `pnpm db:migrate:dev`
- Apply committed migrations safely (CI/staging/prod): `pnpm db:migrate:deploy`
- Run idempotent seed script: `pnpm db:seed`

Never reset staging or production databases or silently alter committed migrations.

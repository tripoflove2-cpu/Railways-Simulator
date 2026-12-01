# Deployment Architecture & Environments

## Target Topology

- **Frontend (`apps/web`)**: Vercel (`infra/vercel/README.md`).
- **Backend API (`apps/api`)**: Render Web Service (`infra/render/render.yaml`), health check `/api/v1/health`.
- **Simulation Worker (`apps/worker`)**: Render Background Worker (`infra/render/render.yaml`), running independently from the API.
- **Database**: Managed PostgreSQL (separate database per environment: local, staging, production).
- **Optional Cache/Queue**: Managed Redis when enabled via `REDIS_URL`.

## Environment Separation Rules

- Never share credentials or databases across `local`, `staging`, and `production`.
- Never place `DATABASE_URL` or backend secrets in Vercel client/frontend configuration.
- Run `pnpm db:migrate:deploy` only against explicitly targeted environments with verified backups before production rollout.

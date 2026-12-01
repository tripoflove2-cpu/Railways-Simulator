# Vercel Deployment Reference (`apps/web`)

- **Root Directory**: `apps/web` (with monorepo workspace build enabled)
- **Install Command**: `pnpm install --frozen-lockfile`
- **Build Command**: `pnpm --filter @railways/contracts build && pnpm --filter @railways/domain build && pnpm --filter @railways/validation build && pnpm --filter @railways/config build && pnpm --filter @railways/web build`
- **Required Public Environment Variables** (never add `DATABASE_URL` or server secrets):
  - `NEXT_PUBLIC_APP_ENV` (`staging` or `production`)
  - `NEXT_PUBLIC_API_URL` (Render API origin)
  - `NEXT_PUBLIC_TIMEZONE=Asia/Kolkata`

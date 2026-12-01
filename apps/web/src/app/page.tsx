import { formatRailwayTimestamp } from '@railways/domain';
import { SystemStatusPanel } from '@/components/system-status-panel';
import { getWebEnv } from '@/lib/env';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const env = getWebEnv();
  const renderTimeIst = formatRailwayTimestamp(new Date());

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-12">
      <header className="space-y-3 border-b border-slate-800 pb-6">
        <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
          Phase 1 · Project Foundation
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Indian Railway Simulator
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
          Monorepo foundation workspace verifying Next.js frontend, NestJS API, independent
          simulation worker, and PostgreSQL connectivity. Railway operational domains are gated for
          subsequent phases.
        </p>
        <p className="font-mono text-xs text-slate-400">Server render time: {renderTimeIst}</p>
      </header>

      <SystemStatusPanel
        apiBaseUrl={env.NEXT_PUBLIC_API_URL}
        appEnvironment={env.NEXT_PUBLIC_APP_ENV}
        timezone={env.NEXT_PUBLIC_TIMEZONE}
      />

      <section
        aria-labelledby="phase-roadmap-heading"
        className="rounded-xl border border-slate-800 bg-slate-900/50 p-6"
      >
        <h2 id="phase-roadmap-heading" className="text-lg font-semibold text-white">
          Foundation Verification Scope
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
          <li>
            Strict TypeScript pnpm monorepo (`apps/web`, `apps/api`, `apps/worker`, `packages/*`).
          </li>
          <li>
            Startup environment validation with strict frontend/backend credential separation.
          </li>
          <li>Authoritative PostgreSQL readiness and persistent worker lifecycle tracking.</li>
        </ul>
      </section>
    </main>
  );
}

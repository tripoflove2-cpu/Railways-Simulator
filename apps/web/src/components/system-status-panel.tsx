'use client';

import type { HealthResponse, ReadinessResponse } from '@railways/contracts';
import { formatRailwayTimestamp } from '@railways/domain';
import { useCallback, useEffect, useState } from 'react';

interface SystemStatusPanelProps {
  apiBaseUrl: string;
  appEnvironment: string;
  timezone: string;
}

type FetchState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'loaded'; health: HealthResponse; readiness: ReadinessResponse };

export function SystemStatusPanel({
  apiBaseUrl,
  appEnvironment,
  timezone,
}: SystemStatusPanelProps) {
  const [state, setState] = useState<FetchState>({ kind: 'loading' });
  const [checkedAtIst, setCheckedAtIst] = useState<string>('');

  const loadStatus = useCallback(async () => {
    setState({ kind: 'loading' });
    const normalizedBase = apiBaseUrl.replace(/\/+$/, '');

    try {
      const [healthRes, readyRes] = await Promise.all([
        fetch(`${normalizedBase}/api/v1/health`, { cache: 'no-store' }),
        fetch(`${normalizedBase}/api/v1/ready`, { cache: 'no-store' }),
      ]);

      if (!healthRes.ok) {
        throw new Error(`Health endpoint returned HTTP ${String(healthRes.status)}`);
      }

      const health = (await healthRes.json()) as HealthResponse;
      const readiness = (await readyRes.json()) as ReadinessResponse;

      setCheckedAtIst(formatRailwayTimestamp(new Date()));
      setState({ kind: 'loaded', health, readiness });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unable to reach backend API';
      setCheckedAtIst(formatRailwayTimestamp(new Date()));
      setState({ kind: 'error', message });
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  return (
    <section
      aria-labelledby="platform-health-heading"
      className="rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="platform-health-heading" className="text-lg font-semibold text-white">
            Backend Health &amp; Readiness
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Environment: <span className="font-mono text-slate-200">{appEnvironment}</span> ·
            Timezone: <span className="font-mono text-slate-200">{timezone}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            void loadStatus();
          }}
          className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-500/20 focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          Refresh Status
        </button>
      </div>

      <div className="mt-6">
        {state.kind === 'loading' && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-lg border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-300"
          >
            Checking API liveness and database readiness...
          </div>
        )}

        {state.kind === 'error' && (
          <div
            role="alert"
            className="rounded-lg border border-rose-500/40 bg-rose-950/40 p-4 text-sm text-rose-200"
          >
            <p className="font-semibold">Backend API unreachable</p>
            <p className="mt-1 text-rose-300">{state.message}</p>
            {checkedAtIst && (
              <p className="mt-2 font-mono text-xs text-rose-300/80">Last check: {checkedAtIst}</p>
            )}
          </div>
        )}

        {state.kind === 'loaded' && (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">API Liveness</p>
              <p className="mt-2 text-base font-semibold text-emerald-400">
                {state.health.status.toUpperCase()}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Uptime: {String(state.health.uptimeSeconds)}s
              </p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">PostgreSQL</p>
              <p
                className={`mt-2 text-base font-semibold ${
                  state.readiness.dependencies.database.status === 'up'
                    ? 'text-emerald-400'
                    : 'text-rose-400'
                }`}
              >
                {state.readiness.dependencies.database.status.toUpperCase()}
              </p>
              {state.readiness.dependencies.database.latencyMs !== undefined && (
                <p className="mt-1 text-xs text-slate-400">
                  Latency: {String(state.readiness.dependencies.database.latencyMs)} ms
                </p>
              )}
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">Redis (Optional)</p>
              <p className="mt-2 text-base font-semibold text-slate-200">
                {(state.readiness.dependencies.redis?.status ?? 'disabled').toUpperCase()}
              </p>
              {checkedAtIst && (
                <p className="mt-1 text-xs text-slate-400">Checked: {checkedAtIst}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export type AppEnvironment = 'local' | 'staging' | 'production';

export type DependencyStatus = 'up' | 'down' | 'disabled';

export interface DependencyHealth {
  status: DependencyStatus;
  latencyMs?: number;
  detail?: string;
}

export interface HealthResponse {
  status: 'ok';
  service: string;
  environment: AppEnvironment;
  timestampIso: string;
  timestampIst: string;
  uptimeSeconds: number;
}

export interface ReadinessResponse {
  status: 'ok' | 'down';
  service: string;
  environment: AppEnvironment;
  timestampIso: string;
  timestampIst: string;
  dependencies: {
    database: DependencyHealth;
    redis?: DependencyHealth;
  };
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    requestId?: string;
    timestampIso: string;
    details?: Record<string, unknown>;
  };
}

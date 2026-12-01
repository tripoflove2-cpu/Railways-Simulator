# Security Baseline (Phase 1)

## Implemented Controls

1. **Strict Environment Isolation**:
   - `apps/web` validates only `NEXT_PUBLIC_*` variables (`parseWebEnv`); database URLs and backend secrets cannot enter frontend config validation.
   - `apps/api` and `apps/worker` fail fast at startup on missing or malformed environment variables.
2. **Secret & Log Redaction**:
   - `StructuredLoggerService` and `createWorkerLogger` configure Pino `redact` rules (`REDACT_LOG_PATHS`) for `authorization`, `cookie`, `set-cookie`, `password`, `token`, `secret`, and `DATABASE_URL` fields.
   - `.env` and `.env*.local` are ignored via `.gitignore`; only `.env.example` is tracked.
3. **CORS & Error Sanitization**:
   - `apps/api` enables CORS strictly for the configured `CORS_ORIGINS` allowlist.
   - `ApiExceptionFilter` catches unexpected errors and returns a generic `INTERNAL_SERVER_ERROR` envelope without exposing stack traces or credentials to callers.
4. **Strict TypeScript & Boundary Validation**:
   - `strict: true`, `noImplicitAny: true`, `noUncheckedIndexedAccess: true`, and `@typescript-eslint/no-explicit-any: error` enforced across the workspace.
   - Shared Zod validation boundary helper (`parseWithSchema`) throws structured `ValidationBoundaryError`.

Authentication, RBAC, session management, rate limiting, and CSRF protections will be added in Phase 2.

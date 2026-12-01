# API Documentation

Base URL (local): `http://localhost:4100`  
Global Prefix: `/api/v1`

Every response includes an `x-request-id` header (echoed from the incoming request if provided, or generated as a UUID).

## Endpoints (Phase 1)

### `GET /api/v1/health`

Liveness probe confirming the NestJS HTTP process is running.

- **Success (`200 OK`)**:
  ```json
  {
    "status": "ok",
    "service": "api",
    "environment": "local",
    "timestampIso": "2026-12-01T11:45:00.000Z",
    "timestampIst": "01/12/2026, 17:15:00 IST",
    "uptimeSeconds": 12
  }
  ```

### `GET /api/v1/ready`

Readiness probe checking PostgreSQL connectivity (`SELECT 1` via Prisma) and optional Redis (`PING` if `REDIS_URL` is configured).

- **Ready (`200 OK`)**:
  ```json
  {
    "status": "ok",
    "service": "api",
    "environment": "local",
    "timestampIso": "2026-12-01T11:45:00.000Z",
    "timestampIst": "01/12/2026, 17:15:00 IST",
    "dependencies": {
      "database": { "status": "up", "latencyMs": 3 },
      "redis": { "status": "disabled" }
    }
  }
  ```
- **Not Ready (`503 Service Unavailable`)**: Returned when PostgreSQL (or a configured Redis instance) fails its health check.

## Error Envelope

Unhandled exceptions, `HttpException`s, and `DomainError`s return a consistent JSON structure:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Input validation failed",
    "requestId": "uuid",
    "timestampIso": "2026-12-01T11:45:00.000Z"
  }
}
```

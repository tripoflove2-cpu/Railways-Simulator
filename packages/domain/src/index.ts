export const RAILWAY_TIMEZONE = 'Asia/Kolkata' as const;

const istFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: RAILWAY_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

/**
 * Formats a Date in Asia/Kolkata (IST) for consistent railway display and telemetry.
 */
export function formatRailwayTimestamp(date: Date = new Date()): string {
  return `${istFormatter.format(date)} IST`;
}

/**
 * Returns a canonical UTC ISO-8601 timestamp string.
 */
export function toIsoTimestamp(date: Date = new Date()): string {
  return date.toISOString();
}

/**
 * Base error for domain-rule violations that carry stable machine-readable codes.
 */
export class DomainError extends Error {
  public readonly code: string;
  public readonly httpStatus: number;
  public readonly details?: Record<string, unknown>;

  public constructor(
    code: string,
    message: string,
    httpStatus = 400,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'DomainError';
    this.code = code;
    this.httpStatus = httpStatus;
    this.details = details;
  }
}

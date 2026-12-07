/**
 * Day arithmetic for the board, on plain `YYYY-MM-DD` strings.
 *
 * A wrapping job is measured in days, not minutes: a car goes on the bench on one morning and
 * comes off on another, and both of those days count. Every span in here is inclusive at both
 * ends, which is what the studio means by "Montag bis Donnerstag".
 *
 * The maths runs in UTC on purpose. Parsing a day as UTC midnight and adding whole days of
 * milliseconds never lands an hour short of the date it should, which is exactly what a local-time
 * `setDate` does on the two nights a year the clocks move. Only `todayYmd` reads a local calendar,
 * because "today" is the studio's own day, and it reads it from the Date's local parts rather than
 * from its instant.
 */

const DAY_MS = 86_400_000;

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** The local calendar day of `now`, `YYYY-MM-DD`. */
export function todayYmd(now: Date = new Date()): string {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function toUtc(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

function fromUtc(ms: number): string {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** The day `days` after `ymd` — negative walks back. */
export function shiftYmd(ymd: string, days: number): string {
  return fromUtc(toUtc(ymd) + days * DAY_MS);
}

/** How many days a span covers, both ends counted. Never less than one. */
export function spanDays(from: string, to: string): number {
  const days = Math.round((toUtc(to) - toUtc(from)) / DAY_MS) + 1;
  return days < 1 ? 1 : days;
}

/** Does the span `from`…`to` touch the window `windowFrom`…`windowTo`? All four ends inclusive. */
export function overlaps(from: string, to: string, windowFrom: string, windowTo: string): boolean {
  return from <= windowTo && to >= windowFrom;
}

/** `count` days running from `start`, as `YYYY-MM-DD`. */
export function windowDays(start: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => shiftYmd(start, i));
}

/**
 * Minimal IANA time-zone helpers (no date library): the shop runs on Europe/Berlin while
 * the database stores timestamptz (UTC). Everything below is DST-safe via Intl.
 */
import type { DayKey } from '@/lib/settings';
import { intlTag, type Locale } from '@/lib/i18n/locale';

export const SHOP_TZ = 'Europe/Berlin';

const DAY_KEYS: Record<string, DayKey> = {
  Mon: 'mon',
  Tue: 'tue',
  Wed: 'wed',
  Thu: 'thu',
  Fri: 'fri',
  Sat: 'sat',
  Sun: 'sun',
};

const partsCache = new Map<string, Intl.DateTimeFormat>();
function formatter(tz: string) {
  let f = partsCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    partsCache.set(tz, f);
  }
  return f;
}

export interface ZonedParts {
  year: number;
  month: number; // 1-12
  day: number;
  hour: number;
  minute: number;
  second: number;
  weekday: DayKey;
}

/** Wall-clock parts of an instant in `tz`. */
export function zonedParts(date: Date, tz = SHOP_TZ): ZonedParts {
  const p: Record<string, string> = {};
  for (const part of formatter(tz).formatToParts(date)) p[part.type] = part.value;
  return {
    year: Number(p.year),
    month: Number(p.month),
    day: Number(p.day),
    hour: Number(p.hour),
    minute: Number(p.minute),
    second: Number(p.second),
    weekday: DAY_KEYS[p.weekday],
  };
}

/** Offset of `tz` from UTC at the given instant, in minutes (Berlin: 60 or 120). */
export function tzOffsetMinutes(date: Date, tz = SHOP_TZ): number {
  const p = zonedParts(date, tz);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - date.getTime()) / 60_000);
}

/** "YYYY-MM-DD" + "HH:MM" wall-clock time in `tz` → UTC instant. */
export function zonedToUtc(ymd: string, hm: string, tz = SHOP_TZ): Date {
  const [y, m, d] = ymd.split('-').map(Number);
  const [hh, mm] = hm.split(':').map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let result = guess - tzOffsetMinutes(new Date(guess), tz) * 60_000;
  // second pass so DST transitions resolve to the right offset
  const offset2 = tzOffsetMinutes(new Date(result), tz);
  result = guess - offset2 * 60_000;
  return new Date(result);
}

/** "YYYY-MM-DD" of an instant in `tz`. */
export function ymdInTz(date: Date, tz = SHOP_TZ): string {
  const p = zonedParts(date, tz);
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}

/** "HH:MM" of an instant in `tz`. */
export function hmInTz(date: Date, tz = SHOP_TZ): string {
  const p = zonedParts(date, tz);
  return `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
}

export function weekdayInTz(date: Date, tz = SHOP_TZ): DayKey {
  return zonedParts(date, tz).weekday;
}

/** Adds whole calendar days to a "YYYY-MM-DD" string (calendar arithmetic, tz-independent). */
export function addDays(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const t = Date.UTC(y, m - 1, d + days);
  const r = new Date(t);
  return `${r.getUTCFullYear()}-${String(r.getUTCMonth() + 1).padStart(2, '0')}-${String(r.getUTCDate()).padStart(2, '0')}`;
}

export function minutesOf(hm: string): number {
  const [h, m] = hm.split(':').map(Number);
  return h * 60 + m;
}

/** Long form, e.g. "Freitag, 19. September 2026, 14:30 Uhr" / "Friday, 19 September 2026, 14:30". */
export function formatDateTime(date: Date, locale: Locale = 'de', tz = SHOP_TZ): string {
  const d = new Intl.DateTimeFormat(intlTag(locale), {
    timeZone: tz,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  return locale === 'de' ? `${d}, ${hmInTz(date, tz)} Uhr` : `${d}, ${hmInTz(date, tz)}`;
}

/** German long form (mails, legacy call sites). */
export function formatDateTimeDe(date: Date, tz = SHOP_TZ): string {
  return formatDateTime(date, 'de', tz);
}

export function formatDate(
  date: Date,
  locale: Locale = 'de',
  opts: Intl.DateTimeFormatOptions = {},
  tz = SHOP_TZ,
): string {
  return new Intl.DateTimeFormat(intlTag(locale), {
    timeZone: tz,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    ...opts,
  }).format(date);
}

export function formatDateDe(
  date: Date,
  tz = SHOP_TZ,
  opts: Intl.DateTimeFormatOptions = {},
): string {
  return formatDate(date, 'de', opts, tz);
}

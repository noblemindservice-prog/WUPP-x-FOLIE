import type { Locale } from '@/lib/i18n/locale';
import { HOURS, SHOP } from '@/lib/demo/shop';
import { servicesFor } from '@/lib/demo/services';

/**
 * In the source build this module read the settings row and the service table out of Postgres.
 * Phase one has no database, so the same exported surface is served from lib/demo/ — the
 * signatures are unchanged, which is what makes phase two a swap of these two function bodies
 * rather than a change that reaches the components.
 */

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type HoursMap = Record<DayKey, [string, string][]>;

export interface ShopInfo {
  name: string;
  legalName: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
  tiktok: string;
  googleReviewUrl: string;
  mapsUrl: string;
  /** real figures only; empty means the hero shows no review row */
  reviewRating: string;
  reviewCount: string;
}

export interface Settings {
  shop: ShopInfo;
  hours: HoursMap;
  slotStep: number;
  /** per-day overrides, "YYYY-MM-DD" → ranges; [] means closed that day */
  specialHours: Record<string, [string, string][]>;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: 'wrap' | 'protection' | 'glass' | 'package';
  priceCents: number;
  durationMin: number;
  bufferMin: number;
  isPackage: boolean;
  includes: string[];
  description: string | null;
  label: string | null;
  sort: number;
}

export const DEFAULT_SETTINGS: Settings = {
  shop: SHOP,
  hours: HOURS,
  slotStep: 30,
  specialHours: {},
};

export async function getSettings(): Promise<Settings> {
  return DEFAULT_SETTINGS;
}

export async function getServices(locale: Locale = 'de'): Promise<Service[]> {
  return servicesFor(locale).sort((a, b) => a.sort - b.sort);
}

// ---------------------------------------------------------------- helpers

const DAY_LABELS: Record<DayKey, string> = {
  mon: 'Mo',
  tue: 'Di',
  wed: 'Mi',
  thu: 'Do',
  fri: 'Fr',
  sat: 'Sa',
  sun: 'So',
};
const DAY_ORDER: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const SCHEMA_DAYS: Record<DayKey, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
};

/**
 * Collapses an hours map into human rows, e.g.
 * [["Mo–Fr", "10–19"], ["Sa", "9–18"], ["So", "geschlossen"]].
 */
/**
 * Whether the studio has published any opening hours at all.
 *
 * An empty week and a week of closures look identical in the data, but they are different
 * claims: formatHours would render "Mo–So geschlossen" for a shop whose hours this build
 * simply has not been told. The footer uses this to say so instead.
 */
export function hasPublishedHours(hours: HoursMap): boolean {
  return DAY_ORDER.some((day) => (hours[day] ?? []).length > 0);
}

export function formatHours(hours: HoursMap, closed = 'geschlossen'): [string, string][] {
  const fmt = (ranges: [string, string][]) =>
    ranges.length === 0
      ? closed
      : ranges.map(([a, b]) => `${trimTime(a)}–${trimTime(b)}`).join(', ');

  const rows: [string, string][] = [];
  let start = 0;
  while (start < DAY_ORDER.length) {
    let end = start;
    const value = fmt(hours[DAY_ORDER[start]] ?? []);
    while (end + 1 < DAY_ORDER.length && fmt(hours[DAY_ORDER[end + 1]] ?? []) === value) end++;
    const label =
      end === start
        ? DAY_LABELS[DAY_ORDER[start]]
        : `${DAY_LABELS[DAY_ORDER[start]]}–${DAY_LABELS[DAY_ORDER[end]]}`;
    rows.push([label, value]);
    start = end + 1;
  }
  return rows;
}

/** "09:00" → "9", "09:30" → "9:30", "19:00" → "19" */
function trimTime(t: string) {
  const short = t.endsWith(':00') ? t.slice(0, -3) : t;
  return short.replace(/^0(\d)/, '$1');
}

/** Validates the special_hours jsonb: { "YYYY-MM-DD": [["10:00","14:00"]] } */
export function specialHoursOf(raw: unknown): Record<string, [string, string][]> {
  const out: Record<string, [string, string][]> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !Array.isArray(v)) continue;
    out[k] = v
      .filter((r): r is [string, string] => Array.isArray(r) && r.length === 2)
      .map((r) => [String(r[0]), String(r[1])]);
  }
  return out;
}

/** The ranges that apply on one shop-local day: a special-hours override, else the weekday. */
export function rangesForDay(
  hours: HoursMap,
  specialHours: Record<string, [string, string][]> | undefined,
  ymd: string,
  weekday: DayKey,
): [string, string][] {
  return specialHours?.[ymd] ?? hours[weekday] ?? [];
}

/**
 * schema.org specialOpeningHoursSpecification: closed ranges (absences) and per-day overrides,
 * so Google shows holidays and changed hours (BRD-6 §C.4).
 */
export function specialOpeningHoursSpecification(
  closures: { from: string; to: string }[],
  specialHours: Record<string, [string, string][]>,
) {
  const closed = closures.map((c) => ({
    '@type': 'OpeningHoursSpecification',
    validFrom: c.from,
    validThrough: c.to,
    opens: '00:00',
    closes: '00:00',
  }));
  const special = Object.entries(specialHours).flatMap(([day, ranges]) =>
    ranges.length
      ? ranges.map(([opens, closes]) => ({
          '@type': 'OpeningHoursSpecification',
          validFrom: day,
          validThrough: day,
          opens,
          closes,
        }))
      : [
          {
            '@type': 'OpeningHoursSpecification',
            validFrom: day,
            validThrough: day,
            opens: '00:00',
            closes: '00:00',
          },
        ],
  );
  return [...closed, ...special];
}

/** schema.org OpeningHoursSpecification entries for JSON-LD. */
export function openingHoursSpecification(hours: HoursMap) {
  return DAY_ORDER.flatMap((day) =>
    (hours[day] ?? []).map(([opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SCHEMA_DAYS[day],
      opens,
      closes,
    })),
  );
}

/**
 * Prices are whole euros ("35 €") until an offer or a discount produces cents — then the cents
 * are shown ("17,50 €"), because the displayed price must be the price that is charged.
 */
export function formatEuro(cents: number) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

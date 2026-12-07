/**
 * Which half hours an inspection can start in, for one calendar day.
 *
 * The source build's engine read the appointment table, the absences and the closure list out of
 * Postgres and returned UTC instants. Here the look at a car is free, unlimited and not yet
 * booked against anything, so what is left is the honest minimum: the studio's own opening hours
 * for that weekday (or that date, if it has its own), stepped by `slotStep`, keeping only the
 * starts whose inspection still finishes before closing.
 *
 * Pure wall-clock arithmetic: the ranges are "HH:MM" and so is the answer, so no instant and no
 * time zone is involved. Only the weekday of the date needs the studio's zone, and `tz.ts` has it.
 *
 * It does not drop a start that is already past — a date is the caller's choice, and the picker
 * offers tomorrow onwards.
 */
import type { Service, Settings } from '@/lib/settings';
import { INSPECTION_MINUTES } from '@/lib/demo/shop';
import { minutesOf, weekdayInTz, zonedToUtc } from '@/lib/booking/tz';

const hm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** How long the visit has to fit in: the longest of the chosen services, else an inspection. */
function inspectionMinutes(services: Service[]): number {
  return services.reduce((max, s) => Math.max(max, s.durationMin), 0) || INSPECTION_MINUTES;
}

/** Slot starts as "HH:MM", ascending, for the studio-local day `ymd`. */
export function getDaySlots(ymd: string, settings: Settings, services: Service[]): string[] {
  const weekday = weekdayInTz(zonedToUtc(ymd, '12:00'));
  const ranges = settings.specialHours[ymd] ?? settings.hours[weekday] ?? [];
  if (ranges.length === 0) return [];

  const duration = inspectionMinutes(services);
  const step = settings.slotStep > 0 ? settings.slotStep : 30;
  const starts: string[] = [];

  for (const [open, close] of ranges) {
    const from = minutesOf(open);
    const to = minutesOf(close);
    if (to <= from) continue;
    for (let t = from; t + duration <= to; t += step) starts.push(hm(t));
  }
  return [...new Set(starts)].sort();
}

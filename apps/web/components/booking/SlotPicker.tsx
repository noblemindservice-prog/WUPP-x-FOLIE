'use client';

import { useMemo, useState } from 'react';
import type { Service, Settings } from '@/lib/settings';
import { hasPublishedHours } from '@/lib/settings';
import { useContent, useLocale } from '@/lib/i18n/context';
import { getDaySlots } from '@/lib/booking/availability';
import { addDays, formatDate, ymdInTz, zonedToUtc } from '@/lib/booking/tz';
import { BOOKING_HORIZON_DAYS } from '@/lib/demo/shop';

const VISIBLE = 7;

/**
 * The window a visitor may *wish* for while the studio has published no opening hours.
 *
 * It is not a claim about when we are open — the heading above the grid says so in as many
 * words, and the enquiry reaches the board as a wish the studio confirms. The moment real hours
 * are entered (lib/demo/shop.ts, or the board's Einstellungen), they take over and this is gone.
 */
const WISH_RANGE: [string, string][] = [['09:00', '18:00']];

export interface SlotPickerProps {
  settings: Settings;
  /** the services picked so far — their length is what has to fit before closing */
  services: Service[];
  /** "YYYY-MM-DDTHH:MM", or null for "call me back" */
  value: string | null;
  onChange: (slot: string | null) => void;
}

/** Step 2: a seven-day strip and the half hours free on the day in front. */
export function SlotPicker({ settings, services, value, onChange }: SlotPickerProps) {
  const { booking } = useContent();
  const locale = useLocale();
  const published = hasPublishedHours(settings.hours);

  const effective: Settings = useMemo(
    () =>
      published
        ? settings
        : {
            ...settings,
            specialHours: {},
            hours: {
              mon: WISH_RANGE,
              tue: WISH_RANGE,
              wed: WISH_RANGE,
              thu: WISH_RANGE,
              fri: WISH_RANGE,
              sat: WISH_RANGE,
              sun: [],
            },
          },
    [published, settings],
  );

  const today = useMemo(() => ymdInTz(new Date()), []);
  // From tomorrow: today's remaining half hours are mostly behind us, and nobody drives over
  // for a look in the next twenty minutes.
  const [offset, setOffset] = useState(1);
  const [picked, setPicked] = useState<string | null>(null);

  const days = useMemo(
    () =>
      Array.from({ length: VISIBLE }, (_, i) => {
        const ymd = addDays(today, offset + i);
        const slots =
          offset + i <= BOOKING_HORIZON_DAYS ? getDaySlots(ymd, effective, services) : [];
        return { ymd, slots, label: formatDate(zonedToUtc(ymd, '12:00'), locale) };
      }),
    [today, offset, effective, services, locale],
  );

  // `picked` counts only while the strip still shows it. Paging a week forward used to leave
  // `date` outside `days`, so every later week read "nothing free today" — the studio looked
  // fully booked for a month.
  const stillShown = days.some((d) => d.ymd === picked && d.slots.length > 0) ? picked : null;
  const date = stillShown ?? days.find((d) => d.slots.length > 0)?.ymd ?? days[0].ymd;
  const slots = days.find((d) => d.ymd === date)?.slots ?? [];

  return (
    <div className="book-slots">
      <h2 className="book-step-title display display-sm">{booking.slot.heading}</h2>
      <p className="book-step-hint body-2">
        {published ? booking.slot.hint : booking.slot.wishHint}
      </p>

      <div className="slot-strip" role="group" aria-label={booking.slot.heading}>
        <button
          type="button"
          className="slot-nav"
          onClick={() => setOffset((o) => Math.max(1, o - VISIBLE))}
          disabled={offset <= 1}
          aria-label={booking.slot.prev}
        >
          ‹
        </button>
        <ul className="slot-days">
          {days.map((d) => (
            <li key={d.ymd}>
              <button
                type="button"
                className="slot-day"
                data-active={d.ymd === date}
                disabled={d.slots.length === 0}
                aria-pressed={d.ymd === date}
                onClick={() => setPicked(d.ymd)}
              >
                {d.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="slot-nav"
          onClick={() => setOffset((o) => o + VISIBLE)}
          disabled={offset + VISIBLE > BOOKING_HORIZON_DAYS}
          aria-label={booking.slot.next}
        >
          ›
        </button>
      </div>

      {slots.length === 0 ? (
        <p className="slot-empty body-2">{booking.slot.noneToday}</p>
      ) : (
        <ul className="slot-times">
          {slots.map((hm) => {
            const slot = `${date}T${hm}`;
            return (
              <li key={hm}>
                <button
                  type="button"
                  className="slot-time"
                  data-slot={slot}
                  data-active={value === slot}
                  aria-pressed={value === slot}
                  onClick={() => onChange(slot)}
                >
                  {hm}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button type="button" className="slot-callback" onClick={() => onChange(null)}>
        {booking.slot.callbackLabel}
      </button>
    </div>
  );
}

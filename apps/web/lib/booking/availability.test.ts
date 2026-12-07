import { describe, expect, it } from 'vitest';
import { getDaySlots } from '@/lib/booking/availability';

const settings = (ranges: [string, string][]) =>
  ({
    hours: { mon: ranges, tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] },
    slotStep: 30,
    specialHours: {},
  }) as never;

describe('getDaySlots', () => {
  it('offers half-hour slots across an open day', () => {
    expect(getDaySlots('2026-12-07', settings([['09:00', '11:00']]), [])).toEqual([
      '09:00',
      '09:30',
      '10:00',
      '10:30',
    ]);
  });
  it('offers nothing on a closed day', () => {
    expect(getDaySlots('2026-12-08', settings([['09:00', '17:00']]), [])).toEqual([]);
  });
  it('offers nothing when the day has no ranges at all', () => {
    expect(getDaySlots('2026-12-07', settings([]), [])).toEqual([]);
  });
  it('never offers a slot whose inspection would run past closing', () => {
    expect(getDaySlots('2026-12-07', settings([['09:00', '09:20']]), [])).toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import { overlaps, shiftYmd, spanDays, todayYmd, windowDays } from './board';

describe('todayYmd', () => {
  it('reads the local calendar day, not a UTC instant', () => {
    expect(todayYmd(new Date(2026, 11, 7, 23, 30))).toBe('2026-12-07');
    expect(todayYmd(new Date(2026, 0, 1, 0, 5))).toBe('2026-01-01');
  });
});

describe('shiftYmd', () => {
  it('walks forward and back over a month end', () => {
    expect(shiftYmd('2026-12-07', 3)).toBe('2026-12-10');
    expect(shiftYmd('2026-12-31', 1)).toBe('2027-01-01');
    expect(shiftYmd('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('counts calendar days across the spring clock change', () => {
    // Europe/Berlin loses an hour on 29 March 2026; a day is still a day.
    expect(shiftYmd('2026-03-28', 2)).toBe('2026-03-30');
  });
});

describe('spanDays', () => {
  it('counts both ends: one day on the bench is one day', () => {
    expect(spanDays('2026-12-07', '2026-12-07')).toBe(1);
    expect(spanDays('2026-12-07', '2026-12-09')).toBe(3);
    expect(spanDays('2026-12-28', '2027-01-03')).toBe(7);
  });

  it('never goes below one, even when the end precedes the start', () => {
    expect(spanDays('2026-12-09', '2026-12-07')).toBe(1);
  });
});

describe('overlaps', () => {
  const from = '2026-12-07';
  const to = '2026-12-20';

  it('takes a span that touches either end of the window', () => {
    expect(overlaps('2026-12-01', '2026-12-07', from, to)).toBe(true);
    expect(overlaps('2026-12-20', '2026-12-30', from, to)).toBe(true);
    expect(overlaps('2026-12-01', '2026-12-30', from, to)).toBe(true);
  });

  it('leaves out a span that ends before or starts after it', () => {
    expect(overlaps('2026-11-01', '2026-12-06', from, to)).toBe(false);
    expect(overlaps('2026-12-21', '2026-12-30', from, to)).toBe(false);
  });
});

describe('windowDays', () => {
  it('lists the days from the start, that many of them', () => {
    const days = windowDays('2026-12-07', 14);
    expect(days).toHaveLength(14);
    expect(days[0]).toBe('2026-12-07');
    expect(days[13]).toBe('2026-12-20');
  });
});

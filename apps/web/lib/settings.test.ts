import { describe, expect, it } from 'vitest';
import { formatHours, getServices, getSettings, hasPublishedHours } from '@/lib/settings';
import type { HoursMap } from '@/lib/settings';

describe('the shop', () => {
  it('states the real address', async () => {
    const { shop } = await getSettings();
    expect(shop.street).toBe('Vor d. Beule 9');
    expect(shop.zip).toBe('42277');
    expect(shop.city).toBe('Wuppertal');
  });

  it('invents no contact detail that is not known', async () => {
    const { shop } = await getSettings();
    expect([shop.phone, shop.whatsapp, shop.email]).toEqual(['', '', '']);
  });

  it('needs no environment and never throws', async () => {
    await expect(getSettings()).resolves.toBeDefined();
  });
});

describe('the services', () => {
  it('offers the four wrapping services and the three packages', async () => {
    const s = await getServices('de');
    expect(s.filter((x) => !x.isPackage).map((x) => x.slug)).toEqual([
      'vollfolierung',
      'farbwechsel',
      'lackschutzfolie',
      'scheibentoenung',
    ]);
    expect(s.filter((x) => x.isPackage).map((x) => x.slug)).toEqual([
      'teilfolierung',
      'vollpaket',
      'rundum-schutz',
    ]);
  });

  it('prices nothing, because every job is quoted after an inspection', async () => {
    expect((await getServices()).every((x) => x.priceCents === 0)).toBe(true);
  });

  it('makes the inspection a short appointment', async () => {
    expect((await getServices()).every((x) => x.durationMin === 30)).toBe(true);
  });

  it('names them in German by default and in English on request', async () => {
    expect((await getServices('de'))[0].name).toBe('Vollfolierung');
    expect((await getServices('en'))[0].name).toBe('Full wrap');
  });
});

describe('formatHours', () => {
  it('labels a day with no ranges as closed', () => {
    const hours: HoursMap = {
      mon: [],
      tue: [['09:00', '18:00']],
      wed: [],
      thu: [],
      fri: [],
      sat: [],
      sun: [],
    };
    expect(formatHours(hours, 'geschlossen')[0][1]).toBe('geschlossen');
  });
});

/**
 * "Mo–So geschlossen" is a claim about the business, and it is false: this build simply does
 * not know the studio's hours. The footer needs to tell the two states apart.
 */
describe('hasPublishedHours', () => {
  const empty: HoursMap = { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] };

  it('is false when not one day has been filled in', () => {
    expect(hasPublishedHours(empty)).toBe(false);
  });

  it('is true as soon as a single day has a range', () => {
    expect(hasPublishedHours({ ...empty, sat: [['10:00', '14:00']] })).toBe(true);
  });

  it('is false for a week of explicitly empty days, not just a missing key', () => {
    expect(hasPublishedHours({ ...empty, mon: [] })).toBe(false);
  });
});

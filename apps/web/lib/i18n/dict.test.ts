import { describe, expect, it } from 'vitest';
import { dict } from '@/lib/i18n/dict';

const keys = (o: unknown, p = ''): string[] =>
  o && typeof o === 'object' && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => [`${p}${k}`, ...keys(v, `${p}${k}.`)])
    : [];

describe('the interface dictionary', () => {
  it('says the same things in both languages', () => {
    expect(keys(dict.en)).toEqual(keys(dict.de));
  });

  it('leaves no string empty', () => {
    for (const locale of ['de', 'en'] as const) {
      expect(JSON.stringify(dict[locale]).match(/""/g) ?? [], locale).toEqual([]);
    }
  });
});

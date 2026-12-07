import { describe, expect, it } from 'vitest';
import { contentFor, site } from '@/lib/content';

const keys = (o: unknown, p = ''): string[] =>
  o && typeof o === 'object' && !Array.isArray(o)
    ? Object.entries(o).flatMap(([k, v]) => [`${p}${k}`, ...keys(v, `${p}${k}.`)])
    : [];

describe('both languages', () => {
  it('carry exactly the same keys', () => {
    expect(keys(contentFor('en'))).toEqual(keys(contentFor('de')));
  });

  it('leave no string empty', () => {
    expect(JSON.stringify(contentFor('de')).match(/""/g) ?? []).toEqual([]);
    expect(JSON.stringify(contentFor('en')).match(/""/g) ?? []).toEqual([]);
  });
});

describe('the brand', () => {
  it('is the wrapping studio, not the barber', () => {
    expect(site.wordmark).toBe('WUPP × FOLIE');
    expect(site.wordmarkSub).toBe('IHR FOLIERER IM TAL');
    expect(site.city).toBe('Wuppertal');
  });

  it('navigates to the wrapping pages and to no perfume shop', () => {
    expect(contentFor('de').nav.map((n) => n.href)).toEqual([
      '/leistungen',
      '/galerie',
      '/ueber',
      '/termin',
    ]);
  });

  it('names the four services in German', () => {
    expect(contentFor('de').services.blocks.map((b) => b.title)).toEqual([
      'Vollfolierung',
      'Farbwechsel',
      'Lackschutzfolie',
      'Scheibentönung',
    ]);
  });

  it('quotes every package rather than pricing it', () => {
    expect(contentFor('de').packages.cards.every((c) => c.price === null)).toBe(true);
  });

  it('walks the customer through three steps', () => {
    expect(contentFor('de').process.steps.map((s) => s.n)).toEqual(['01', '02', '03']);
  });

  it('answers at least four questions', () => {
    expect(contentFor('de').faq.items.length).toBeGreaterThanOrEqual(4);
  });

  it('marks each service block with a technical index, never a kanji', () => {
    for (const b of contentFor('de').services.blocks) {
      expect(b.marker).toMatch(/^\d{2} \/ [A-ZÄÖÜ]+$/);
    }
  });
});

describe('the gallery', () => {
  // The three pictures came from the studio's own landing page. Which car, in which year, under
  // which film is not documented anywhere — so the cards must not say. A caption invented to look
  // like a portfolio entry is a claim about work nobody can check.
  const invented = /\b(19|20)\d{2}\b|Satin Dark Grey|Matte Charcoal|PPF klar|Kombi/i;

  for (const locale of ['de', 'en'] as const) {
    it(`claims no year and no film for its pictures (${locale})`, () => {
      const gallery = contentFor(locale).gallery;
      expect(Object.keys(gallery)).not.toContain('yearLabel');
      expect(Object.keys(gallery)).not.toContain('filmLabel');
      for (const card of gallery.cards) {
        expect(JSON.stringify(card)).not.toMatch(invented);
      }
    });
  }
});

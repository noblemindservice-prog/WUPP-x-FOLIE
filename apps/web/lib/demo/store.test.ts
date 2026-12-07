import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadStore, saveStore, resetStore } from '@/lib/demo/store';

describe('a browser that has never seen the site', () => {
  beforeEach(() => globalThis.localStorage?.clear());
  it('starts from the seed, not from nothing', () => {
    const s = loadStore();
    expect(s.customers.length).toBeGreaterThan(0);
    expect(s.jobs.length).toBeGreaterThan(0);
  });
  it('gives every job a vehicle that exists', () => {
    const s = loadStore();
    const ids = new Set(s.vehicles.map((v) => v.id));
    expect(s.jobs.every((j) => ids.has(j.vehicleId))).toBe(true);
  });
  it('spans each job over at least three days', () => {
    for (const j of loadStore().jobs) {
      const days = (Date.parse(j.to) - Date.parse(j.from)) / 86400000;
      expect(days).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('a browser that refuses storage', () => {
  it('still loads and still saves without throwing', () => {
    const boom = () => {
      throw new Error('QuotaExceededError');
    };
    vi.stubGlobal('localStorage', { getItem: boom, setItem: boom, removeItem: boom, clear: boom });
    expect(() => loadStore()).not.toThrow();
    expect(() => saveStore(resetStore())).not.toThrow();
    expect(loadStore().customers.length).toBeGreaterThan(0);
    vi.unstubAllGlobals();
  });
});

describe('what is written stays', () => {
  it('reads back a change made through saveStore', () => {
    const s = loadStore();
    saveStore({ ...s, inquiries: [...s.inquiries, { ...s.inquiries[0], id: 'x1' }] });
    expect(loadStore().inquiries.some((i) => i.id === 'x1')).toBe(true);
  });
});

describe('a saved store, however it looks', () => {
  const stub = (saved: string | null) =>
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => (k === 'wf_demo_v1' ? saved : null),
      setItem: () => {},
      removeItem: () => {},
      clear: () => {},
    });

  it('honours empty collections instead of reseeding over them', () => {
    stub(JSON.stringify({ customers: [], vehicles: [], jobs: [], inquiries: [] }));
    const s = loadStore();
    expect(s.customers).toEqual([]);
    expect(s.jobs).toEqual([]);
    expect(s.shop.street).toBe('Vor d. Beule 9');
    vi.unstubAllGlobals();
  });

  it('falls back to the seed when the blob is not a store', () => {
    stub('{"customers":"all of them"}');
    expect(loadStore().customers.length).toBeGreaterThan(0);
    vi.unstubAllGlobals();
  });
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type * as StoreModule from './store';

/**
 * These tests run in Vitest's node environment, which has no `localStorage` at all. Without the
 * stub below, every one of them would exercise the module's in-memory fallback and prove nothing
 * about persistence — the one thing this module exists for. So each test gets a real-enough
 * Storage, and a freshly imported module, which is also what a second tab would get.
 */
function fakeStorage(seed: Record<string, string> = {}) {
  const map = new Map(Object.entries(seed));
  return {
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
  };
}

/** A new tab: the module's own `memory` starts empty, and only storage carries anything over. */
async function freshTab(storage: unknown = fakeStorage()): Promise<typeof StoreModule> {
  vi.resetModules();
  vi.stubGlobal('localStorage', storage);
  return import('./store');
}

beforeEach(() => vi.unstubAllGlobals());

describe('a browser that has never seen the site', () => {
  it('starts from the seed, not from nothing', async () => {
    const { loadStore } = await freshTab();
    const s = loadStore();
    expect(s.customers.length).toBeGreaterThan(0);
    expect(s.jobs.length).toBeGreaterThan(0);
  });

  it('writes that seed to storage, so the next load is the same demo', async () => {
    const storage = fakeStorage();
    const { loadStore } = await freshTab(storage);
    loadStore();
    expect(storage.getItem('wf_demo_v1')).toContain('"customers"');
  });

  it('gives every job a vehicle that exists', async () => {
    const { loadStore } = await freshTab();
    const s = loadStore();
    const ids = new Set(s.vehicles.map((v) => v.id));
    expect(s.jobs.every((j) => ids.has(j.vehicleId))).toBe(true);
  });

  it('spans each job over at least three days', async () => {
    const { loadStore } = await freshTab();
    for (const j of loadStore().jobs) {
      const days = (Date.parse(j.to) - Date.parse(j.from)) / 86400000;
      expect(days).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('a browser that refuses storage', () => {
  it('still loads and still saves without throwing', async () => {
    const boom = () => {
      throw new Error('QuotaExceededError');
    };
    const { loadStore, saveStore, resetStore } = await freshTab({
      getItem: boom,
      setItem: boom,
      removeItem: boom,
      clear: boom,
    });
    expect(() => loadStore()).not.toThrow();
    expect(() => saveStore(resetStore())).not.toThrow();
    expect(loadStore().customers.length).toBeGreaterThan(0);
  });
});

describe('what is written stays', () => {
  it('reaches storage, and a second tab reads it back', async () => {
    const storage = fakeStorage();
    const first = await freshTab(storage);
    const s = first.loadStore();
    first.saveStore({ ...s, inquiries: [...s.inquiries, { ...s.inquiries[0], id: 'x1' }] });
    expect(storage.getItem('wf_demo_v1')).toContain('"x1"');

    const second = await freshTab(storage);
    expect(second.loadStore().inquiries.some((i) => i.id === 'x1')).toBe(true);
  });

  it('puts the demo back the way it started', async () => {
    const storage = fakeStorage();
    const { loadStore, saveStore, resetStore } = await freshTab(storage);
    saveStore({ ...loadStore(), inquiries: [] });
    expect(loadStore().inquiries).toEqual([]);
    resetStore();
    expect(loadStore().inquiries.length).toBeGreaterThan(0);
    expect(storage.getItem('wf_demo_v1')).toContain('"inquiries"');
  });
});

describe('a saved store, however it looks', () => {
  it('honours empty collections instead of reseeding over them', async () => {
    const { loadStore } = await freshTab(
      fakeStorage({
        wf_demo_v1: JSON.stringify({ customers: [], vehicles: [], jobs: [], inquiries: [] }),
      }),
    );
    const s = loadStore();
    expect(s.customers).toEqual([]);
    expect(s.jobs).toEqual([]);
    expect(s.shop.street).toBe('Vor d. Beule 9');
  });

  it('falls back to the seed when the blob is not a store', async () => {
    const { loadStore } = await freshTab(
      fakeStorage({ wf_demo_v1: '{"customers":"all of them"}' }),
    );
    expect(loadStore().customers.length).toBeGreaterThan(0);
  });

  it('keeps the studio details that were saved with it', async () => {
    const storage = fakeStorage();
    const first = await freshTab(storage);
    const s = first.loadStore();
    first.saveStore({ ...s, shop: { ...s.shop, phone: '0202 123456' } });

    const second = await freshTab(storage);
    expect(second.loadStore().shop.phone).toBe('0202 123456');
  });
});

'use client';

import { useCallback, useEffect, useState } from 'react';
import { seedStore } from '@/lib/demo/seed';
import { HOURS, SHOP } from '@/lib/demo/shop';
import type { DemoStore } from '@/lib/demo/types';

/**
 * The board's whole database, phase one: one JSON blob in `localStorage`.
 *
 * Three things it has to survive, because all three happen on real phones:
 *   1. storage that throws — private windows and a full quota both do — so every single access
 *      is wrapped and falls back to a copy held in this module for the life of the tab;
 *   2. a blob written by an older build, or by hand: anything that does not parse into the four
 *      collections is discarded and the seed takes its place;
 *   3. a studio that has deliberately emptied a list. A saved blob is honoured exactly as saved,
 *      empty collections included — only the *absence* of the key seeds. The board's empty
 *      states are a feature, not a loading failure.
 *
 * Phase two swaps these four functions for Supabase queries. Nothing above them changes.
 */

const KEY = 'wf_demo_v1';

/** The tab's copy. Also the only copy when storage refuses us. */
let memory: DemoStore | null = null;

const listeners = new Set<() => void>();

function readRaw(): string | null {
  try {
    return globalThis.localStorage?.getItem(KEY) ?? null;
  } catch {
    return null;
  }
}

function writeRaw(value: string): void {
  try {
    globalThis.localStorage?.setItem(KEY, value);
  } catch {
    /* private mode, or the quota is full — the in-memory copy still carries the change */
  }
}

/** A saved blob is only usable if the four collections are all there; shop and hours may lag. */
function parse(raw: string): DemoStore | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== 'object') return null;
  const v = value as Partial<DemoStore>;
  if (
    !Array.isArray(v.customers) ||
    !Array.isArray(v.vehicles) ||
    !Array.isArray(v.jobs) ||
    !Array.isArray(v.inquiries)
  ) {
    return null;
  }
  return {
    customers: v.customers,
    vehicles: v.vehicles,
    jobs: v.jobs,
    inquiries: v.inquiries,
    shop: { ...SHOP, ...(v.shop ?? {}) },
    hours: { ...HOURS, ...(v.hours ?? {}) },
  };
}

/** The current store. Seeds on the first visit, and only then. Always a fresh copy. */
export function loadStore(): DemoStore {
  const raw = readRaw();
  if (raw !== null) {
    const parsed = parse(raw);
    // A key that is there but unusable is replaced by the seed, not by the tab's older copy:
    // storage is the record, and a copy from before the blob broke is not more trustworthy.
    memory = parsed ?? reseed();
    return structuredClone(memory);
  }
  // Nothing readable: either storage refuses us or this is a first visit.
  memory ??= reseed();
  return structuredClone(memory);
}

function reseed(): DemoStore {
  const fresh = seedStore();
  writeRaw(JSON.stringify(fresh));
  return fresh;
}

/** Writes the store and wakes every `useStore` in the tab. */
export function saveStore(store: DemoStore): void {
  memory = structuredClone(store);
  writeRaw(JSON.stringify(memory));
  for (const listener of [...listeners]) listener();
}

/** Throws away whatever is saved and starts from the seed again. Returns the new store. */
export function resetStore(): DemoStore {
  const fresh = seedStore();
  saveStore(fresh);
  return fresh;
}

/**
 * Client hook: the store, and a way to change it.
 *
 * The first render is the seed on both sides of hydration — never what storage happens to hold —
 * and the real store arrives in the effect that follows.
 *
 * That effect has no dependency array on purpose: it runs after every render, so moving between
 * the board's screens re-reads what is saved even when the component is not remounted. It cannot
 * loop, because the state is only replaced when the saved store actually differs. The `storage`
 * event keeps a second tab in step, which is how the owner will use the board in practice: the
 * shop screen open beside the phone.
 */
export function useStore(): [DemoStore, (fn: (s: DemoStore) => DemoStore) => void] {
  const [store, setStore] = useState<DemoStore>(seedStore);

  const sync = useCallback(() => {
    const next = loadStore();
    setStore((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
  }, []);

  useEffect(sync);

  useEffect(() => {
    listeners.add(sync);
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === KEY) {
        memory = null;
        sync();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(sync);
      window.removeEventListener('storage', onStorage);
    };
  }, [sync]);

  const update = useCallback((fn: (s: DemoStore) => DemoStore) => {
    saveStore(fn(loadStore()));
  }, []);

  return [store, update];
}

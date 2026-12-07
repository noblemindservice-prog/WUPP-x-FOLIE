import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * The studio's own repo shipped its logo and photos truncated to exactly 192 KiB, each cut four
 * bytes short of its last data block. Nothing caught it, so these ship with the build.
 */
const dir = new URL('../public/media/', import.meta.url);
const files = () => {
  try {
    return readdirSync(dir).filter((f) => f.endsWith('.png'));
  } catch {
    return [];
  }
};

describe('every shipped png is whole', () => {
  it('ships at least one', () => {
    expect(files().length).toBeGreaterThan(0);
  });

  it('ends each one with IEND', () => {
    for (const f of files()) {
      const d = readFileSync(new URL(f, dir));
      expect(d.subarray(-8, -4).toString('latin1'), f).toBe('IEND');
    }
  });

  it('never lands exactly on the 192 KiB cut', () => {
    for (const f of files()) {
      expect(readFileSync(new URL(f, dir)).length, f).not.toBe(196608);
    }
  });

  it('keeps the logo transparent', () => {
    const d = readFileSync(new URL('wupp-logo.png', dir));
    expect(d.readUInt8(25)).toBe(6); // IHDR colour type 6 = RGBA
  });
});

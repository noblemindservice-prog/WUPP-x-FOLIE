import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * The spec's §4.1: a site that still reads as a recoloured barber shop is a failure even if it
 * works. These scans are the cheapest place to catch that, and they run on every commit.
 *
 * The scan walks the tree in Node rather than shelling out to grep: grep -E has no \x{...}
 * escape, so the CJK range silently became "Invalid range end", and a grep over a directory
 * that does not exist exits non-zero, which a catch would read as "nothing found".
 */
const ROOT = new URL('..', import.meta.url).pathname;
const ROOTS = ['app', 'components', 'lib'];

function sources(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    let entries: string[];
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of entries) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      // tests are not shipped, and they must be free to name what they guard against
      else if (/\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name)) out.push(full);
    }
  };
  for (const r of ROOTS) walk(join(ROOT, r));
  return out;
}

const offenders = (re: RegExp) =>
  sources()
    .filter((f) => re.test(readFileSync(f, 'utf8')))
    .map((f) => f.slice(ROOT.length));

describe('the guard can see the tree', () => {
  it('finds source files to scan, so a green run means something', () => {
    expect(sources().length).toBeGreaterThan(0);
  });
});

describe('the tree carries nothing from the barber', () => {
  it('imports no backend SDK', () => {
    expect(offenders(/from '(@supabase\/|stripe|resend|@stripe\/)/)).toEqual([]);
  });

  it('uses no barber vocabulary', () => {
    expect(offenders(/SAMT|[Bb]arber|Haarschnitt|Nassrasur|Parfum/)).toEqual([]);
  });

  it('carries no CJK characters', () => {
    expect(offenders(/[　-鿿]/)).toEqual([]);
  });
});

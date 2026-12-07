import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrastRatio } from '@/lib/contrast';

const css = readFileSync(new URL('../styles/tokens.css', import.meta.url), 'utf8');
const token = (name: string) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))![1];

describe('known ratios', () => {
  it('scores white on black as 21', () => {
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 1);
  });

  it('scores a colour against itself as 1', () => {
    expect(contrastRatio('#8FD400', '#8FD400')).toBeCloseTo(1, 5);
  });
});

describe('the brand reads on both surfaces', () => {
  it('puts lime only where it is legible: on ink', () => {
    expect(contrastRatio(token('lime'), token('ink'))).toBeGreaterThanOrEqual(4.5);
  });

  it('gives light surfaces a darkened lime', () => {
    expect(contrastRatio(token('lime-ink'), token('paper'))).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps no red token behind', () => {
    expect(css).not.toMatch(/--red\s*:/);
  });
});

/**
 * A filled accent — a button on hover, the cursor disc, the cookie bar's primary — needs a
 * foreground chosen with it, not inherited. globals.css pairs the two per surface; these read
 * the pair back out of the stylesheet so a later recolour cannot quietly break the pairing.
 */
describe('the filled accent carries its own foreground', () => {
  const globals = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
  const pair = (surface: string) => {
    const block = globals.match(new RegExp(`\\.surface-${surface}\\s*\\{([^}]*)\\}`))![1];
    const accent = block.match(/--accent:\s*var\(--([a-z-]+)\)/)![1];
    const fg = block.match(/--accent-fg:\s*(var\(--([a-z-]+)\)|#[0-9a-fA-F]{3,6})/)!;
    return [token(accent), fg[2] ? token(fg[2]) : fg[1]] as const;
  };

  it('reads on the dark surface', () => {
    const [bg, fg] = pair('ink');
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it('reads on the paper surface', () => {
    const [bg, fg] = pair('paper');
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

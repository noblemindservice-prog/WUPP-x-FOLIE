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

import { describe, expect, it } from 'vitest';
import { reviewsFrom } from '@/lib/reviews';

/**
 * The star row is the one claim on the page a visitor can check. It renders only from figures
 * the studio entered itself; while the fields are empty — as they are in this build — there is
 * no row at all.
 */
describe('reviewsFrom', () => {
  it('shows nothing while the fields are empty', () => {
    expect(reviewsFrom({ reviewRating: '', reviewCount: '' })).toBeNull();
  });

  it('shows nothing when only one of the two is filled', () => {
    expect(reviewsFrom({ reviewRating: '4.9', reviewCount: '' })).toBeNull();
    expect(reviewsFrom({ reviewRating: '', reviewCount: '128' })).toBeNull();
  });

  it('reads a German decimal comma', () => {
    expect(reviewsFrom({ reviewRating: '4,9', reviewCount: '128' })).toEqual({
      rating: 4.9,
      count: 128,
    });
  });

  it('refuses a rating outside one to five', () => {
    expect(reviewsFrom({ reviewRating: '6', reviewCount: '10' })).toBeNull();
    expect(reviewsFrom({ reviewRating: '0', reviewCount: '10' })).toBeNull();
  });

  it('refuses a count that is not a whole number above zero', () => {
    expect(reviewsFrom({ reviewRating: '4.5', reviewCount: '0' })).toBeNull();
    expect(reviewsFrom({ reviewRating: '4.5', reviewCount: '12.5' })).toBeNull();
    expect(reviewsFrom({ reviewRating: '4.5', reviewCount: 'viele' })).toBeNull();
  });

  it('rounds the rating to one decimal', () => {
    expect(reviewsFrom({ reviewRating: '4.86', reviewCount: '7' })?.rating).toBe(4.9);
  });
});

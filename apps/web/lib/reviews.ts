/**
 * Turns the two free-text review fields from the shop record into a row the hero can render,
 * or null.
 *
 * Null is the honest default: the studio's rating is not known to this build, so the star row
 * is absent rather than filled with a flattering guess. Everything is validated, because the
 * fields are typed by hand in the admin — a comma, a stray word, a five-star claim with no
 * count behind it all end as null.
 */
export function reviewsFrom(shop: { reviewRating?: string; reviewCount?: string }): {
  rating: number;
  count: number;
} | null {
  if (!shop.reviewRating?.trim() || !shop.reviewCount?.trim()) return null;
  const rating = Number(shop.reviewRating.replace(',', '.').trim());
  const count = Number(shop.reviewCount.trim());
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) return null;
  if (!Number.isInteger(count) || count < 1) return null;
  return { rating: Math.round(rating * 10) / 10, count };
}

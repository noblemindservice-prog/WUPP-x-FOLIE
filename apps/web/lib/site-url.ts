import { headers } from 'next/headers';

/**
 * The deployment's own origin, read from the request.
 *
 * Phase one ships with no environment variables, so there is no NEXT_PUBLIC_SITE_URL to read.
 * Vercel sets x-forwarded-host and x-forwarded-proto on every request, which means robots.txt
 * and the sitemap name the domain the visitor actually reached — a preview URL on a preview,
 * the real domain once one is attached — without a redeploy.
 */
export async function siteUrl(): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}

import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await siteUrl();
  const now = new Date();
  const routes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/leistungen', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/termin', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/galerie', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/ueber', priority: 0.6, changeFrequency: 'yearly' },
  ];
  return routes.map(({ path, ...rest }) => ({
    url: `${base}${path}`,
    lastModified: now,
    ...rest,
  }));
}

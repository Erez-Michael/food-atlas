import type { MetadataRoute } from 'next';
import { CATALOG } from '@/lib/catalog';
import { FOODS } from '@/lib/foods';
import { siteUrl } from '@/lib/site';

const BUILT = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl().origin;
  return [
    { url: `${base}/`, lastModified: BUILT, changeFrequency: 'monthly', priority: 1 },
    ...FOODS.map((f) => ({
      url: `${base}/${f.id}`,
      lastModified: BUILT,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [`${base}/${f.id}/opengraph-image`],
    })),
    ...CATALOG.items.map((i) => ({
      url: `${base}/explore/${i.id}`,
      lastModified: BUILT,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}

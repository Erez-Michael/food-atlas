import type { MetadataRoute } from 'next';
import { FOODS } from '@/lib/foods';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl().origin;
  return [{ url: `${base}/` }, ...FOODS.map((f) => ({ url: `${base}/${f.id}` }))];
}

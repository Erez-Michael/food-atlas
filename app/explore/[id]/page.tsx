import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactElement } from 'react';
import { CATALOG, itemTitle } from '@/lib/catalog';
import { itemJsonLd, jsonLdScript } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { id: string }[] {
  return CATALOG.items.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const item = CATALOG.items.find((i) => i.id === id);
  if (!item) return {};
  const title = itemTitle(item);
  return {
    title,
    description: item.text,
    alternates: { canonical: `/explore/${item.id}` },
    keywords: [item.name, item.sci, `origin of ${item.name.toLowerCase()}`, ...item.varieties.map((v) => v.name), ...item.dishes].filter(Boolean),
    openGraph: { title, description: item.text, type: 'article', url: `/explore/${item.id}` },
    twitter: { card: 'summary_large_image', title, description: item.text },
  };
}

export default async function ExplorePage({ params }: Params): Promise<ReactElement> {
  const { id } = await params;
  const item = CATALOG.items.find((i) => i.id === id);
  if (!item) notFound();
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(itemJsonLd(item, siteUrl())) }} />;
}

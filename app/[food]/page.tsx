import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactElement } from 'react';
import { FOODS } from '@/lib/foods';
import { foodJsonLd, foodTitle, jsonLdScript } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

type Params = { params: Promise<{ food: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { food: string }[] {
  return FOODS.map((f) => ({ food: f.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { food: id } = await params;
  const food = FOODS.find((f) => f.id === id);
  if (!food) return {};
  const title = foodTitle(food);
  return {
    title,
    description: food.intro,
    alternates: { canonical: `/${food.id}` },
    keywords: [food.name, `${food.name} history`, `origin of ${food.name.toLowerCase()}`, ...food.stops.map((s) => s.place)],
    openGraph: { title, description: food.intro, type: 'article', url: `/${food.id}` },
    twitter: { card: 'summary_large_image', title, description: food.intro },
  };
}

export default async function FoodPage({ params }: Params): Promise<ReactElement> {
  const { food: id } = await params;
  const food = FOODS.find((f) => f.id === id);
  if (!food) notFound();
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(foodJsonLd(food, siteUrl())) }} />;
}

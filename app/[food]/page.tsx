import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FOODS } from '@/lib/foods';

type Params = { params: Promise<{ food: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { food: string }[] {
  return FOODS.map((f) => ({ food: f.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { food: id } = await params;
  const food = FOODS.find((f) => f.id === id);
  if (!food) return {};
  const title = `${food.name}: from ${food.stops[0].place} to the world`;
  return {
    title,
    description: food.intro,
    alternates: { canonical: `/${food.id}` },
    openGraph: { title, description: food.intro, type: 'article', url: `/${food.id}` },
  };
}

export default async function FoodPage({ params }: Params): Promise<null> {
  const { food: id } = await params;
  if (!FOODS.some((f) => f.id === id)) notFound();
  return null;
}

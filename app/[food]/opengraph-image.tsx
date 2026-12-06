import type { ImageResponse } from 'next/og';
import { FOODS } from '@/lib/foods';
import { OG_SIZE, ogImage } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'A food’s journey around the world on Food Atlas';

export function generateStaticParams(): { food: string }[] {
  return FOODS.map((f) => ({ food: f.id }));
}

export default async function Image({ params }: { params: Promise<{ food: string }> }): Promise<ImageResponse> {
  const { food } = await params;
  return ogImage(FOODS.find((f) => f.id === food) ?? null);
}

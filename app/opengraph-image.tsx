import type { ImageResponse } from 'next/og';
import { OG_SIZE, ogImage } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Food Atlas: how the world’s food travelled';

export default function Image(): ImageResponse {
  return ogImage(null);
}

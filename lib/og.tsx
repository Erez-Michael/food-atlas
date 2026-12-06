import { ImageResponse } from 'next/og';
import type { Food } from './foods';
import { SITE_NAME, SITE_TAGLINE } from './site';

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage(food: Food | null): ImageResponse {
  const color = food?.color ?? '#d8402b';
  const places = food ? food.stops.map((s) => s.place) : ['Andes', 'Ethiopia', 'Yangtze', 'New Guinea', 'Mexico'];
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#17434a', color: '#eef3ef', padding: 64, fontFamily: 'serif' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720 }}>
          <div style={{ fontSize: 30, opacity: 0.85 }}>{SITE_NAME}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: food ? 104 : 84, lineHeight: 1.02 }}>{food ? food.name : SITE_TAGLINE}</div>
            <div style={{ fontSize: 34, marginTop: 18, opacity: 0.9 }}>
              {food ? `From ${food.stops[0].place}, ${food.stops.length} stops around the world` : '32 foods, followed around a 3D globe'}
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 24, opacity: 0.8 }}>{places.slice(0, 6).join('  →  ')}</div>
        </div>
        <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 340, height: 340, borderRadius: 999, background: '#1d5560', border: '8px solid #bfe3dc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 150, height: 150, borderRadius: 999, background: color, boxShadow: '0 0 0 18px rgba(255,255,255,.12)' }} />
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

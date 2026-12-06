import type { Food, Stop } from './foods';

export interface RouteStop extends Stop {
  from: number | null;
}

export interface Arc {
  a: RouteStop;
  b: RouteStop;
  live: boolean;
}

export function withOrigins(stops: Stop[]): RouteStop[] {
  return stops.map((s, i) => ({ ...s, from: s.from === undefined ? (i === 0 ? null : i - 1) : s.from }));
}

export function arcsUpTo(stops: RouteStop[], cur: number): Arc[] {
  const arcs: Arc[] = [];
  for (let i = 1; i <= cur && i < stops.length; i++) {
    const s = stops[i];
    if (s.from !== null) arcs.push({ a: stops[s.from], b: s, live: i === cur });
  }
  return arcs;
}

export function visitedCountries(stops: Stop[], cur: number): Set<string> {
  return new Set(stops.slice(0, cur + 1).map((s) => s.country).filter((c): c is string => Boolean(c)));
}

export function clampStop(i: number, length: number): number {
  return Math.max(0, Math.min(length - 1, i));
}

export function foodFromPath(pathname: string, foods: Food[]): Food | null {
  const id = decodeURIComponent(pathname.replace(/^\/+|\/+$/g, ''));
  return foods.find((f) => f.id === id) ?? null;
}

export function textOn(hex: string): '#18201f' | '#ffffff' {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number): number => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  // White wherever it reaches 3.4:1, which large bold button text needs; dark text otherwise.
  return 1.05 / (lum + 0.05) >= 3.4 ? '#ffffff' : '#18201f';
}

export function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

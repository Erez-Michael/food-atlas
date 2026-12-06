export function withOrigins(stops) {
  return stops.map((s, i) => ({ ...s, from: s.from === undefined ? (i === 0 ? null : i - 1) : s.from }));
}

export function arcsUpTo(stops, cur) {
  const arcs = [];
  for (let i = 1; i <= cur && i < stops.length; i++) {
    const s = stops[i];
    if (s.from !== null) arcs.push({ a: stops[s.from], b: s, live: i === cur });
  }
  return arcs;
}

export function visitedCountries(stops, cur) {
  return new Set(stops.slice(0, cur + 1).map((s) => s.country).filter(Boolean));
}

export function clampStop(i, length) {
  return Math.max(0, Math.min(length - 1, i));
}

export function foodFromHash(hash, foods) {
  const id = decodeURIComponent(String(hash).replace(/^#/, ''));
  return foods.find((f) => f.id === id) ?? null;
}

export function textOn(hex) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const lum = 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (lum + 0.05) / 0.05 > 1.05 / (lum + 0.05) ? '#18201f' : '#ffffff';
}

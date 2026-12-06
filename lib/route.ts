export type Route =
  | { kind: 'home' }
  | { kind: 'journey'; id: string }
  | { kind: 'item'; id: string; variety: number }
  | { kind: 'tour'; id: string };

const clean = (s: string): string => decodeURIComponent(s.replace(/^\/+|\/+$/g, ''));

export function parseRoute(pathname: string, search: string): Route {
  const parts = clean(pathname).split('/').filter(Boolean);
  if (parts.length === 0) return { kind: 'home' };
  const q = new URLSearchParams(search);
  if (parts[0] === 'explore' && parts[1]) {
    if (q.has('tour')) return { kind: 'tour', id: parts[1] };
    const v = Number(q.get('v'));
    return { kind: 'item', id: parts[1], variety: q.has('v') && Number.isInteger(v) && v >= 0 ? v : -1 };
  }
  return parts.length === 1 ? { kind: 'journey', id: parts[0] } : { kind: 'home' };
}

export function routePath(r: Route): string {
  switch (r.kind) {
    case 'home': return '/';
    case 'journey': return `/${encodeURIComponent(r.id)}`;
    case 'item': return `/explore/${encodeURIComponent(r.id)}${r.variety >= 0 ? `?v=${r.variety}` : ''}`;
    case 'tour': return `/explore/${encodeURIComponent(r.id)}?tour`;
  }
}

// The atlas app's internal key for a route: "" home, "tomato", "i/parsley/v2", "t/mint".
export function routeKey(r: Route): string {
  switch (r.kind) {
    case 'home': return '';
    case 'journey': return r.id;
    case 'item': return `i/${r.id}${r.variety >= 0 ? `/v${r.variety}` : ''}`;
    case 'tour': return `t/${r.id}`;
  }
}

import { describe, expect, it } from 'vitest';
import { parseRoute, routeKey, routePath, type Route } from '../lib/route';

describe('routes', () => {
  it('reads every kind of address', () => {
    expect(parseRoute('/', '')).toEqual({ kind: 'home' });
    expect(parseRoute('/tomato', '')).toEqual({ kind: 'journey', id: 'tomato' });
    expect(parseRoute('/explore/parsley', '')).toEqual({ kind: 'item', id: 'parsley', variety: -1 });
    expect(parseRoute('/explore/parsley', '?v=2')).toEqual({ kind: 'item', id: 'parsley', variety: 2 });
    expect(parseRoute('/explore/mint', '?tour')).toEqual({ kind: 'tour', id: 'mint' });
  });

  it('ignores a variety that is not a whole number', () => {
    expect(parseRoute('/explore/parsley', '?v=x')).toEqual({ kind: 'item', id: 'parsley', variety: -1 });
    expect(parseRoute('/explore/parsley', '?v=-3')).toEqual({ kind: 'item', id: 'parsley', variety: -1 });
  });

  it('round-trips through its own paths', () => {
    const all: Route[] = [{ kind: 'home' }, { kind: 'journey', id: 'rice' }, { kind: 'item', id: 'mint', variety: 3 }, { kind: 'item', id: 'mint', variety: -1 }, { kind: 'tour', id: 'jicama' }];
    for (const r of all) {
      const url = new URL(routePath(r), 'https://x.test');
      expect(parseRoute(url.pathname, url.search)).toEqual(r);
    }
  });

  it('gives the app one key per route', () => {
    expect(routeKey({ kind: 'item', id: 'mint', variety: 3 })).toBe('i/mint/v3');
    expect(routeKey({ kind: 'tour', id: 'mint' })).toBe('t/mint');
    expect(routeKey({ kind: 'home' })).toBe('');
  });
});

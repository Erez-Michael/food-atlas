import { describe, expect, it } from 'vitest';
import type { Food, Stop } from '../lib/foods';
import { arcsUpTo, clampStop, foodFromPath, textOn, visitedCountries, withOrigins } from '../lib/journey';

const stop = (place: string, country: string | null, from?: number | null): Stop =>
  ({ y: '', place, country, lat: 0, lng: 0, title: '', text: '', dish: '', ...(from !== undefined ? { from } : {}) });
const stops = withOrigins([stop('A', 'Peru'), stop('B', 'Mexico'), stop('C', null, null), stop('D', 'Spain', 0)]);

describe('journey', () => {
  it('links each stop to the previous one unless told otherwise', () => {
    expect(stops.map((s) => s.from)).toEqual([null, 0, null, 0]);
  });

  it('draws one arc per reached stop, skipping independent origins, the newest one live', () => {
    const arcs = arcsUpTo(stops, 3);
    expect(arcs.map((a) => `${a.a.place}>${a.b.place}${a.live ? '*' : ''}`)).toEqual(['A>B', 'A>D*']);
    expect(arcsUpTo(stops, 0)).toEqual([]);
    expect(arcsUpTo(stops, -1)).toEqual([]);
  });

  it('collects the countries reached so far, ignoring stops with no country', () => {
    expect([...visitedCountries(stops, 2)]).toEqual(['Peru', 'Mexico']);
  });

  it('keeps the stop index inside the journey', () => {
    expect(clampStop(-3, 4)).toBe(0);
    expect(clampStop(9, 4)).toBe(3);
  });

  it('reads the food from the page path', () => {
    const foods = [{ id: 'tomato' }, { id: 'rice' }] as Food[];
    expect(foodFromPath('/rice', foods)).toEqual({ id: 'rice' });
    expect(foodFromPath('/rice/', foods)).toEqual({ id: 'rice' });
    expect(foodFromPath('/', foods)).toBeNull();
    expect(foodFromPath('/nope', foods)).toBeNull();
  });
});

describe('textOn', () => {
  it('puts dark text on pale food colours and white on deep ones', () => {
    expect(textOn('#c9b98a')).toBe('#18201f');
    expect(textOn('#e8cf4a')).toBe('#18201f');
    expect(textOn('#6b4226')).toBe('#ffffff');
    expect(textOn('#b3261e')).toBe('#ffffff');
  });

  it('gives large buttons in tomato red white text, as the design does', () => {
    expect(textOn('#d8402b')).toBe('#ffffff');
  });
});

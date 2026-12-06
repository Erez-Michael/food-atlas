import { describe, expect, it } from 'vitest';
import { arcsUpTo, clampStop, foodFromHash, visitedCountries, withOrigins } from '../src/journey.js';

const stops = withOrigins([
  { place: 'A', country: 'Peru' },
  { place: 'B', country: 'Mexico' },
  { place: 'C', country: null, from: null },
  { place: 'D', country: 'Spain', from: 0 },
]);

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

  it('reads the food from the address hash', () => {
    const foods = [{ id: 'tomato' }, { id: 'rice' }];
    expect(foodFromHash('#rice', foods)).toEqual({ id: 'rice' });
    expect(foodFromHash('', foods)).toBeNull();
    expect(foodFromHash('#nope', foods)).toBeNull();
  });
});

describe('textOn', () => {
  it('puts dark text on pale food colours and white on deep ones', async () => {
    const { textOn } = await import('../src/journey.js');
    expect(textOn('#c9b98a')).toBe('#18201f');
    expect(textOn('#e8cf4a')).toBe('#18201f');
    expect(textOn('#6b4226')).toBe('#ffffff');
    expect(textOn('#b3261e')).toBe('#ffffff');
  });
});

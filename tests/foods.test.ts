import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CATEGORIES, FOODS } from '../lib/foods';

const atlas = JSON.parse(readFileSync(new URL('../public/countries-110m.json', import.meta.url), 'utf8')) as {
  objects: { countries: { geometries: { properties: { name: string } }[] } };
};
const countryNames = new Set(atlas.objects.countries.geometries.map((g) => g.properties.name));
const categoryIds = new Set<string>(CATEGORIES.map(([id]) => id));

describe('food journeys', () => {
  it('has unique, hash-safe ids', () => {
    const ids = FOODS.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z][a-z0-9-]*$/);
  });

  it.each(FOODS.map((f) => [f.id, f]))('%s is complete and consistent', (_id, food) => {
    expect(food.name).toBeTruthy();
    expect(food.intro.length).toBeGreaterThan(40);
    expect(food.color).toMatch(/^#[0-9a-f]{6}$/i);
    expect(categoryIds.has(food.cat)).toBe(true);
    expect(food.stops.length).toBeGreaterThanOrEqual(5);
    food.stops.forEach((s, i) => {
      const where = `${food.id} stop ${i} (${s.place})`;
      for (const k of ['y', 'place', 'title', 'text', 'dish'] as const) expect(s[k], `${where}: ${k}`).toBeTruthy();
      expect(Math.abs(s.lat), where).toBeLessThanOrEqual(90);
      expect(Math.abs(s.lng), where).toBeLessThanOrEqual(180);
      if (s.country !== null) expect(countryNames.has(s.country), `${where}: unknown country ${s.country}`).toBe(true);
      if (s.from !== undefined && s.from !== null) {
        expect(Number.isInteger(s.from), where).toBe(true);
        expect(s.from, `${where}: must come from an earlier stop`).toBeLessThan(i);
        expect(s.from).toBeGreaterThanOrEqual(0);
      }
    });
    expect(food.stops[0].from ?? null, `${food.id}: first stop is an origin`).toBeNull();
  });
});

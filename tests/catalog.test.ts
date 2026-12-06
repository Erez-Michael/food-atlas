import { describe, expect, it } from 'vitest';
import { CATALOG } from '../lib/catalog';
import { FOODS } from '../lib/foods';

const REGIONS = new Set('Andes, Amazonia, Mesoamerica, Caribbean, North America, Southern Cone, Mediterranean, Western Europe, Northern Europe, Eastern Europe, Balkans, Caucasus, Anatolia, Fertile Crescent, Levant, Arabian Peninsula, Persian Plateau, Central Asia, South Asia, Himalaya, East Asia, Southeast Asia, Maritime Southeast Asia, New Guinea, Pacific Islands, Australia, North Africa, Nile Valley, Sahel, West Africa, Central Africa, Ethiopian Highlands, East Africa, Southern Africa, Madagascar & Indian Ocean'.split(', '));

describe('catalogue', () => {
  const items = CATALOG.items;

  it('gives every food a unique id', () => {
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
  });

  it('includes every journey, marked as one', () => {
    for (const f of FOODS) expect(items.find((i) => i.id === f.id)?.journey, f.id).toBe(true);
    expect(items.filter((i) => i.journey).length).toBe(FOODS.length);
  });

  it('files every food under a known category and subcategory', () => {
    for (const i of items) {
      const cat = CATALOG.cats.find((c) => c.id === i.cat);
      expect(cat, i.id).toBeDefined();
      expect(cat?.subs, i.id).toContain(i.sub);
    }
  });

  it('places every origin and variety on the map, in a named region', () => {
    for (const i of items) {
      for (const p of [i.origin, ...i.varieties]) {
        expect(Math.abs(p.lat), i.id).toBeLessThanOrEqual(90);
        expect(Math.abs(p.lng), i.id).toBeLessThanOrEqual(180);
        expect(REGIONS.has(p.region), `${i.id}: ${p.region}`).toBe(true);
      }
    }
  });

  it('cites papers only by DOI and never Wikipedia', () => {
    for (const i of items) {
      for (const r of i.refs) {
        if (r.kind === 'paper') expect(r.doi, `${i.id}: ${r.title}`).toMatch(/^10\.\d{4,}\//);
        expect(JSON.stringify(r).toLowerCase(), i.id).not.toContain('wikipedia');
      }
    }
  });

  it('knows the continent of every country it names', () => {
    for (const i of items) for (const c of [i.origin.country, ...i.uses]) if (c) expect(CATALOG.contOf[c], `${i.id}: ${c}`).toBeDefined();
  });
});

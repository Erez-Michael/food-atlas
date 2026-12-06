import catalogJson from '../public/data/catalog.json';

export type Place = { place: string; country: string; region: string; continent: string; lat: number; lng: number };
export type Variety = Place & { name: string; text: string };
export type Reference = { kind: 'book' | 'paper'; title: string; by?: string; year?: number; pub?: string; journal?: string; doi?: string; note?: string };
export type CatalogItem = {
  id: string; name: string; sci: string; cat: string; sub: string;
  origin: Place; since: string; text: string; uses: string[]; dishes: string[];
  varieties: Variety[]; refs: Reference[]; journey: boolean; color: string;
};
export type CatalogCategory = { id: string; label: string; color: string; subs: string[] };
export type Catalog = { cats: CatalogCategory[]; items: CatalogItem[]; contOf: Record<string, string> };

// Server-side only: the browser fetches /data/catalog.json instead of bundling it.
export const CATALOG = catalogJson as Catalog;

export function itemTitle(item: CatalogItem): string {
  const n = item.varieties.length;
  return `${item.name}: where it comes from${n ? `, ${n} ${n === 1 ? 'variety' : 'varieties'}` : ''} and where it is cooked`;
}

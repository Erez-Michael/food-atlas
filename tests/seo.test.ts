import { describe, expect, it } from 'vitest';
import { FOODS } from '../lib/foods';
import { foodJsonLd, itemJsonLd, siteJsonLd } from '../lib/seo';
import { CATALOG, itemTitle } from '../lib/catalog';

const base = new URL('https://atlas.example');

describe('structured data', () => {
  it('describes the site as a web app with a search-free home', () => {
    const data = siteJsonLd(base);
    expect(data['@context']).toBe('https://schema.org');
    const types = data['@graph'].map((n) => n['@type']);
    expect(types).toEqual(['WebSite', 'WebApplication']);
    expect(data['@graph'][0].url).toBe('https://atlas.example/');
  });

  it('describes a food page as an article with breadcrumbs and every place it reached', () => {
    const coffee = FOODS.find((f) => f.id === 'coffee')!;
    const data = foodJsonLd(coffee, base);
    const [article, crumbs] = data['@graph'];
    expect(article['@type']).toBe('Article');
    expect(article.headline).toBe('Coffee: from Kaffa to the world');
    expect(article.url).toBe('https://atlas.example/coffee');
    expect(article.image).toBe('https://atlas.example/coffee/opengraph-image');
    expect(article.about).toEqual({ '@type': 'Thing', name: 'Coffee', alternateName: 'Coffea arabica' });
    expect((article.spatialCoverage as { name: string }[]).map((p: { name: string }) => p.name)).toEqual(coffee.stops.map((s) => s.place));
    expect(crumbs['@type']).toBe('BreadcrumbList');
    expect((crumbs.itemListElement as { name: string }[]).map((i: { name: string }) => i.name)).toEqual(['Food Atlas', 'Coffee']);
  });

  it('escapes markup so the JSON can sit in a script tag', async () => {
    const { jsonLdScript } = await import('../lib/seo');
    expect(jsonLdScript({ a: '</script><b>' })).not.toContain('</script>');
  });
});

describe('catalogue pages', () => {
  const parsley = CATALOG.items.find((i) => i.id === 'parsley');
  if (!parsley) throw new Error('parsley missing from the catalogue');
  const graph = itemJsonLd(parsley, new URL('https://atlas.test'));
  const article = graph['@graph'][0] as Record<string, unknown>;

  it('describes the food as an article at its own address', () => {
    expect(article['@type']).toBe('Article');
    expect(article.url).toBe('https://atlas.test/explore/parsley');
    expect(article.headline).toBe(itemTitle(parsley));
  });

  it('cites its sources, linking papers by DOI', () => {
    const cites = article.citation as Array<Record<string, unknown>>;
    expect(cites.length).toBe(parsley.refs.length);
    for (const r of cites) expect(['Book', 'ScholarlyArticle']).toContain(r['@type']);
    const papers = cites.filter((c) => c['@type'] === 'ScholarlyArticle');
    for (const p of papers) expect(String(p.url)).toMatch(/^https:\/\/doi\.org\/10\./);
  });

  it('places the origin and every variety on the map', () => {
    expect((article.spatialCoverage as unknown[]).length).toBe(1 + parsley.varieties.length);
  });
});

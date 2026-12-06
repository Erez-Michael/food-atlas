import { describe, expect, it } from 'vitest';
import { FOODS } from '../lib/foods';
import { foodJsonLd, siteJsonLd } from '../lib/seo';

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

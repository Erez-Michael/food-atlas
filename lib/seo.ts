import type { CatalogItem, Reference } from './catalog';
import { itemTitle } from './catalog';
import type { Food } from './foods';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from './site';

type Node = Record<string, unknown>;
export type Graph = { '@context': 'https://schema.org'; '@graph': Node[] };

export function foodTitle(food: Food): string {
  return `${food.name}: from ${food.stops[0].place} to the world`;
}

export function siteJsonLd(base: URL): Graph {
  const url = new URL('/', base).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: SITE_NAME, alternateName: SITE_TAGLINE, url, description: SITE_DESCRIPTION, inLanguage: 'en' },
      {
        '@type': 'WebApplication',
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires WebGL',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        image: new URL('/opengraph-image', base).href,
      },
    ],
  };
}

export function foodJsonLd(food: Food, base: URL): Graph {
  const url = new URL(`/${food.id}`, base).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: foodTitle(food),
        description: food.intro,
        url,
        mainEntityOfPage: url,
        image: new URL(`/${food.id}/opengraph-image`, base).href,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: new URL('/', base).href },
        about: { '@type': 'Thing', name: food.name, alternateName: food.sci },
        spatialCoverage: food.stops.map((s) => ({
          '@type': 'Place',
          name: s.place,
          geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: new URL('/', base).href },
          { '@type': 'ListItem', position: 2, name: food.name, item: url },
        ],
      },
    ],
  };
}

function citation(r: Reference): Node {
  if (r.kind === 'paper' && r.doi) {
    return { '@type': 'ScholarlyArticle', name: r.title, author: r.by, datePublished: r.year ? String(r.year) : undefined, isPartOf: r.journal, url: `https://doi.org/${r.doi}` };
  }
  return { '@type': 'Book', name: r.title, author: r.by, datePublished: r.year ? String(r.year) : undefined, publisher: r.pub };
}

export function itemJsonLd(item: CatalogItem, base: URL): Graph {
  const url = new URL(`/explore/${item.id}`, base).href;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: itemTitle(item),
        description: item.text,
        url,
        mainEntityOfPage: url,
        image: new URL('/opengraph-image', base).href,
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: new URL('/', base).href },
        about: { '@type': 'Thing', name: item.name, alternateName: item.sci || undefined },
        spatialCoverage: [item.origin, ...item.varieties].map((p) => ({
          '@type': 'Place',
          name: p.place,
          geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng },
        })),
        citation: item.refs.map(citation),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: new URL('/', base).href },
          { '@type': 'ListItem', position: 2, name: item.name, item: url },
        ],
      },
    ],
  };
}

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

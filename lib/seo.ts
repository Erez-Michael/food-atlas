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

export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

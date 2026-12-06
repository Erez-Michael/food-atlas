export const SITE_NAME = 'Food Atlas';
export const SITE_TAGLINE = 'How the world’s food travelled';
export const SITE_DESCRIPTION =
  'Follow how tomato, rice, coffee, chili and 28 other foods travelled around the world and into its cuisines, on a 3D globe.';

export function siteUrl(): URL {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  return new URL(host ? `https://${host}` : 'http://localhost:3000');
}

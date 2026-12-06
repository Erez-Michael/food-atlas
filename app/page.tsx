import type { ReactElement } from 'react';
import { jsonLdScript, siteJsonLd } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

// The atlas itself lives in the root layout so the globe stays mounted between foods;
// each page contributes its address, metadata and structured data.
export default function HomePage(): ReactElement {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(siteJsonLd(siteUrl())) }} />;
}

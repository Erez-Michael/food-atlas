'use client';

import type { ReactElement } from 'react';
import { useEffect } from 'react';
import { startAtlas } from '@/components/atlas/app';
import { SHELL } from '@/components/atlas/shell';
import { CATEGORIES, FOODS } from '@/lib/foods';

// The root layout renders this once, so the globe stays mounted while the address changes.
export function Atlas(): ReactElement {
  useEffect(() => {
    startAtlas({ foods: FOODS, categories: CATEGORIES });
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    (async () => {
      try {
        const reg = await navigator.serviceWorker.register(`/sw.js?v=${process.env.NEXT_PUBLIC_BUILD_ID ?? 'dev'}`);
        await navigator.serviceWorker.ready;
        const assets = performance.getEntriesByType('resource').map((e) => e.name).filter((u) => u.startsWith(location.origin));
        const pages = ['/', ...FOODS.map((f) => `/${f.id}`)];
        const data = ['/data/catalog.json', '/data/more.json', '/countries-110m.json', '/logo.svg'];
        (reg.active ?? navigator.serviceWorker.controller)?.postMessage({ type: 'cache', urls: [...assets, ...pages, ...data] });
      } catch (err) {
        console.warn('Offline mode unavailable', err);
      }
    })();
  }, []);

  return <div className="atlas" dangerouslySetInnerHTML={{ __html: SHELL }} />;
}

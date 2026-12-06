import type { NextConfig } from 'next';

const config: NextConfig = {
  env: {
    // Versions the service worker's cache, so each deploy replaces the last one's files.
    NEXT_PUBLIC_BUILD_ID: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ?? Date.now().toString(36),
  },
  async headers() {
    return [{ source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }];
  },
};

export default config;

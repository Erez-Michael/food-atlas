// Renders the app icons from one SVG. Run with `npm run icons` where Playwright is installed.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = (name) => fileURLToPath(new URL(`../public/icons/${name}`, import.meta.url));

const svg = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#17434a"/>
  <g transform="translate(256 256) scale(${1 - pad}) translate(-256 -256)">
    <clipPath id="g"><circle cx="256" cy="256" r="186"/></clipPath>
    <circle cx="256" cy="256" r="190" fill="#1d5560" stroke="#bfe3dc" stroke-width="10"/>
    <g clip-path="url(#g)"><path d="M120 300c40-30 90-20 120 0s60 40 100 10c20-15 40-15 60-5v40c-30 60-90 100-150 100-70 0-120-40-150-100z" fill="#ece8dc"/>
    <path d="M150 170c30-40 80-50 110-30 20 15 10 40 40 45 30 5 50-20 70 0" fill="none" stroke="#ece8dc" stroke-width="26" stroke-linecap="round"/></g>
    <path d="M140 330C170 160 330 120 380 200" fill="none" stroke="#d8402b" stroke-width="16" stroke-linecap="round" stroke-dasharray="1 30"/>
    <circle cx="140" cy="330" r="22" fill="#d8402b"/>
    <circle cx="380" cy="200" r="30" fill="#d8402b"/>
    <path d="M372 172c6-10 16-12 22-8m-22 8c-8-8-18-8-24-2" stroke="#5d8a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, size, pad] of [['icon-192.png', 192, 0.08], ['icon-512.png', 512, 0.08], ['icon-maskable-512.png', 512, 0.22], ['apple-touch-icon.png', 180, 0.08]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg(pad)}`);
  await page.screenshot({ path: out(name), omitBackground: false });
}
await browser.close();

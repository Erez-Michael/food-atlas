// Renders every icon from assets/icon.svg (large sizes) and assets/icon-small.svg (16-48px, where
// the detailed globe turns to mush). Run with `npm run icons` where Playwright is installed.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const big = readFileSync(path('assets/icon.svg'), 'utf8');
const small = readFileSync(path('assets/icon-small.svg'), 'utf8');
const SEA = '#17434a';

// scale: how much of the square the globe fills; bg: square background colour or null for transparent.
const TARGETS = [
  { file: 'public/icons/icon-192.png', size: 192, svg: big, scale: 0.9, bg: SEA },
  { file: 'public/icons/icon-512.png', size: 512, svg: big, scale: 0.9, bg: SEA },
  { file: 'public/icons/icon-maskable-512.png', size: 512, svg: big, scale: 0.66, bg: SEA },
  { file: 'public/icons/apple-touch-icon.png', size: 180, svg: big, scale: 0.84, bg: SEA },
  { file: 'app/apple-icon.png', size: 180, svg: big, scale: 0.84, bg: SEA },
  { file: 'public/icons/favicon-96.png', size: 96, svg: big, scale: 1, bg: null },
  { file: 'public/icons/favicon-48.png', size: 48, svg: small, scale: 1, bg: null },
];
const ICO_SIZES = [16, 32, 48];

async function render(page, { size, svg, scale, bg, mono }) {
  await page.setViewportSize({ width: size, height: size });
  const filter = mono ? 'filter:brightness(0) invert(1);' : '';
  await page.setContent(`<style>html,body{margin:0;background:transparent}
    div{width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg ?? 'transparent'}}
    svg{width:${size * scale}px;height:${size * scale}px;${filter}}</style><div>${svg}</div>`);
  return page.screenshot({ omitBackground: !bg, clip: { x: 0, y: 0, width: size, height: size } });
}

function ico(pngs) {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const t of TARGETS) writeFileSync(path(t.file), await render(page, t));
const pngs = [];
for (const size of ICO_SIZES) pngs.push({ size, data: await render(page, { size, svg: small, scale: 1, bg: null }) });
writeFileSync(path('app/favicon.ico'), ico(pngs));
writeFileSync(path('app/icon.svg'), big);
await browser.close();
console.log(`Wrote ${TARGETS.length} PNGs, app/favicon.ico (${ICO_SIZES.join(', ')}) and app/icon.svg`);

# Food Atlas

How the world's food travelled. A 3D-globe web app (installable PWA, desktop and phone) that follows
32 staple foods around the world and into its cuisines. Pick a food and the globe flies along its
route, stop by stop: where it went, when, who carried it, and the dishes it became.

**Foods:** tomato, chili pepper, potato, rice, maize, wheat, coffee, tea, sugar cane, cacao, banana,
pepper and spices, citrus, soybean, cassava, peanut, vanilla, noodles and pasta, onion and garlic,
apple, chicken, pineapple, avocado, eggplant, mango, coconut, olive, sorghum and millet, pumpkin and
squash, beans, turkey, saffron.

## Use it

- Home: every food's origin is a dot on the globe. Tap a dot or a card.
- Journey: plays automatically. Back / Next / arrow keys step through the stops; tap a stop to jump.
- Every food has its own page (`/tomato`, `/coffee`) with its own title, description and
  link-preview image, so shared links look right on WhatsApp, X and Slack.
- Install it from the browser menu ("Install app" / "Add to Home Screen"). After the first visit
  every food works offline.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # data and journey checks (vitest)
npm run typecheck
npm run build && npm start   # production build; the service worker only runs here
npm run icons      # re-render public/icons (needs Playwright)
```

## Stack

Next.js 16 (App Router, all pages prerendered) · React 19 · TypeScript · globe.gl (three.js/WebGL) ·
Natural Earth countries from world-atlas · Vitest · hosted on Vercel.

## How it is built

- `lib/foods.ts`: every journey. A stop has a date label, place, country (as named in the world-atlas
  map), coordinates, story and the dishes it became. `from` points at the stop it came from (default:
  the previous one; `null` for an independent origin, such as African rice). `tests/foods.test.ts`
  checks every country name and route link.
- `lib/journey.ts`: pure logic (arcs reached so far, countries reached, path to food), tested in
  `tests/journey.test.ts`.
- `components/Atlas.tsx`: the whole UI. It is rendered by the root layout, so the globe stays mounted
  while you move between foods; `app/[food]/page.tsx` only gives each food its address and metadata.
- `app/[food]/opengraph-image.tsx`: the per-food link-preview image. Also `manifest.ts`,
  `sitemap.ts`, `robots.ts`.
- `public/sw.js`: hand-written service worker. Pages are network-first with a cached fallback,
  Next's hashed static files cache-first, and each deploy gets a fresh cache.

### Adding a food

Add an entry to `FOODS` in `lib/foods.ts` and run `npm test`. It gets a page, a preview image, a dot
on the globe and a card on the home page. Dates are approximate; mark popular but unproven stories as
"legend" in the text.

## Deploy on Vercel

Import the repository at vercel.com/new. It detects Next.js; no settings or environment variables
are needed. Every push to `main` deploys to production, every pull request gets a preview URL.

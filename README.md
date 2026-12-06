# How Food Travelled

A 3D-globe web app (installable PWA, desktop and phone) that follows how 32 staple foods travelled
around the world and into its cuisines. Pick a food and the globe flies along its route, stop by stop:
where it went, when, who carried it, and the dishes it became.

**Foods:** tomato, chili pepper, potato, rice, maize, wheat, coffee, tea, sugar cane, cacao, banana,
pepper and spices, citrus, soybean, cassava, peanut, vanilla, noodles and pasta, onion and garlic,
apple, chicken, pineapple, avocado, eggplant, mango, coconut, olive, sorghum and millet, pumpkin and
squash, beans, turkey, saffron.

## Use it

- Home: every food's origin is a dot on the globe. Tap a dot or a card.
- Journey: plays automatically. Back / Next / arrow keys step through the stops; tap a stop to jump.
- Each food has its own address (`#tomato`, `#coffee`) to bookmark or share.
- Install it from the browser menu ("Install app" / "Add to Home Screen"). After the first visit it
  works offline.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # data and journey checks
npm run build     # static site in dist/
npm run preview   # serve the build (the service worker only runs in a build)
npm run icons     # re-render public/icons (needs Playwright)
```

## How it is built

- `src/data/foods.js`: every journey. A stop has a date label, place, country (as named in the
  world-atlas map), coordinates, story and the dishes it became. `from` points at the stop it came
  from (default: the previous one; `null` for an independent origin, such as African rice).
  `tests/foods.test.js` checks every country name and route link.
- `src/journey.js`: pure logic (arcs reached so far, countries reached, hash routing), tested in
  `tests/journey.test.js`.
- `src/main.js`: the UI, with [globe.gl](https://github.com/vasturiano/globe.gl) for the globe and
  Natural Earth country shapes from [world-atlas](https://github.com/topojson/world-atlas).
- `public/sw.js`: hand-written service worker. Pages are network-first, hashed assets cache-first,
  and each build gets a fresh cache.

### Adding a food

Add an entry to `FOODS` in `src/data/foods.js`, run `npm test`, and it appears on the globe and the
home page. Dates are approximate; mark popular but unproven stories as "legend" in the text.

## Deploy

`.github/workflows/deploy.yml` runs the tests and publishes `dist/` to GitHub Pages on every push to
`main`. Turn it on once in **Settings → Pages → Source: GitHub Actions**. Pages needs a public
repository (or a paid plan for a private one).

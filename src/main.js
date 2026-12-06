import '@fontsource/dm-serif-display';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/600.css';
import '@fontsource/figtree/700.css';
import './style.css';
import { CATEGORIES, FOODS } from './data/foods.js';
import { arcsUpTo, clampStop, foodFromHash, textOn, visitedCountries, withOrigins } from './journey.js';

const $ = (id) => document.getElementById(id);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => matchMedia('(max-width: 860px)').matches;
const LAND = 'rgba(236,232,220,.92)';
const STEP_MS = 5200;

const journeys = new Map(FOODS.map((f) => [f.id, withOrigins(f.stops)]));
let food = null;
let stops = [];
let cur = -1;
let timer = null;
let world = null;

function renderHome() {
  const side = $('side');
  side.style.removeProperty('--c');
  side.innerHTML = `<div class="home">
    <h2>Where did your dinner come from?</h2>
    <p>Tomatoes from the Andes, coffee from Ethiopia, chili from Mexico. Pick a food, or a dot on the globe, and follow its journey across the world and into its dishes.</p>
    ${CATEGORIES.map(([cat, label]) => {
      const list = FOODS.filter((f) => f.cat === cat);
      return `<h3>${esc(label)}</h3><div class="grid">${list.map((f) => `<button class="food-btn" style="--c:${f.color}" data-food="${f.id}"><i></i><b>${esc(f.name)}</b><small>from ${esc(f.stops[0].place)}</small></button>`).join('')}</div>`;
    }).join('')}
  </div>`;
  $('card').hidden = true;
}

function renderJourneyPanel() {
  const side = $('side');
  side.style.setProperty('--c', food.color);
  side.style.setProperty('--on-c', textOn(food.color));
  side.innerHTML = `
    <div class="top"><button id="back">All foods</button><span class="sp"></span><button id="prevFood" aria-label="Previous food">‹</button><button id="nextFood" aria-label="Next food">›</button></div>
    <div class="food"><h2><i></i>${esc(food.name)}</h2><div class="sci">${esc(food.sci)}</div><p class="intro">${esc(food.intro)}</p></div>
    <div class="ctl"><button id="prev">Back</button><button id="play" class="play">Play journey</button><button id="next">Next</button></div>
    <div class="prog"><b id="bar"></b></div>
    <ol class="log" id="log">${stops.map((s, i) => `<li tabindex="0" data-i="${i}"><div class="y">${esc(s.y)}</div><div><h3>${esc(s.title)}</h3><div class="pl">${esc(s.place)}</div><p>${esc(s.text)}</p><div class="dish">Became: <b>${esc(s.dish)}</b></div></div></li>`).join('')}</ol>
    <div class="note">Dates are approximate. Stories marked "legend" are popular but unproven.</div>`;
  $('back').onclick = () => { location.hash = ''; };
  const idx = FOODS.indexOf(food);
  $('prevFood').onclick = () => { location.hash = FOODS[(idx - 1 + FOODS.length) % FOODS.length].id; };
  $('nextFood').onclick = () => { location.hash = FOODS[(idx + 1) % FOODS.length].id; };
  $('play').onclick = togglePlay;
  $('prev').onclick = () => { stop(); go(cur - 1); };
  $('next').onclick = () => { stop(); go(cur + 1); };
  $('log').addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (li) { stop(); go(+li.dataset.i); }
  });
  $('log').addEventListener('keydown', (e) => {
    const li = e.target.closest('li');
    if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); stop(); go(+li.dataset.i); }
  });
}

function renderStep() {
  const here = stops[cur];
  document.querySelectorAll('.log li').forEach((li, i) => {
    li.classList.toggle('seen', i <= cur);
    li.classList.toggle('on', i === cur);
  });
  $('bar').style.width = `${((cur + 1) / stops.length) * 100}%`;
  const card = $('card');
  card.hidden = false;
  card.style.setProperty('--c', food.color);
  card.innerHTML = here
    ? `<div class="yr"><i></i>${esc(here.y)} · ${esc(here.place)}</div><h3>${esc(here.title)}</h3><p>${esc(here.dish)}</p>`
    : `<h3>${esc(food.name)}</h3><p>${stops.length} stops, from ${esc(stops[0].place)}</p>`;
  if (!world) return;
  const visited = visitedCountries(stops, cur);
  world
    .arcsData(arcsUpTo(stops, cur))
    .arcColor((d) => (d.live ? ['#fff3e8', food.color] : [food.color, food.color]))
    .pointsData(stops.slice(0, cur + 1))
    .pointColor(() => '#ffffff')
    .labelsData(stops.slice(0, cur + 1))
    .ringsData(here ? [here] : [])
    .ringColor(() => (t) => rgba(food.color, 1 - t))
    .polygonCapColor((f) => (f.properties.name === here?.country ? rgba(food.color, 0.9) : visited.has(f.properties.name) ? rgba(food.color, 0.5) : LAND));
  if (here) {
    world.controls().autoRotate = false;
    world.pointOfView({ lat: here.lat - (narrow() ? 4 : 8), lng: here.lng, altitude: narrow() ? 2.1 : 1.7 }, reduce ? 0 : 1800);
  }
}

function renderHomeGlobe() {
  if (!world) return;
  const origins = FOODS.map((f) => ({ ...f.stops[0], food: f }));
  world
    .arcsData([]).labelsData([]).ringsData([])
    .pointsData(origins)
    .pointColor((d) => d.food.color)
    .polygonCapColor(() => LAND);
  world.controls().autoRotate = !reduce;
  world.pointOfView({ lat: 15, lng: 20, altitude: narrow() ? 2.8 : 2.3 }, reduce ? 0 : 1200);
}

function go(i) {
  cur = clampStop(i, stops.length);
  renderStep();
  const li = document.querySelector(`.log li[data-i="${cur}"]`);
  if (li) li.scrollIntoView({ block: narrow() ? 'center' : 'nearest', behavior: reduce ? 'auto' : 'smooth' });
}

function stop() {
  clearInterval(timer);
  timer = null;
  const btn = $('play');
  if (btn) btn.textContent = cur >= stops.length - 1 ? 'Replay' : 'Play journey';
}

function togglePlay() {
  if (timer) return stop();
  if (cur >= stops.length - 1) cur = -1;
  go(cur + 1);
  $('play').textContent = 'Pause';
  timer = setInterval(() => {
    if (cur >= stops.length - 1) return stop();
    go(cur + 1);
  }, STEP_MS);
}

function route() {
  stop();
  food = foodFromHash(location.hash, FOODS);
  if (!food) {
    stops = [];
    cur = -1;
    renderHome();
    renderHomeGlobe();
    document.title = 'How Food Travelled';
    return;
  }
  document.title = `${food.name} · How Food Travelled`;
  stops = journeys.get(food.id);
  cur = -1;
  renderJourneyPanel();
  $('side').scrollTop = 0;
  togglePlay();
}

$('side').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-food]');
  if (btn) location.hash = btn.dataset.food;
});
addEventListener('hashchange', route);
addEventListener('keydown', (e) => {
  if (!food || e.target.closest('input, textarea')) return;
  if (e.key === 'ArrowRight') { stop(); go(cur + 1); }
  if (e.key === 'ArrowLeft') { stop(); go(cur - 1); }
});

async function boot() {
  route();
  try {
    const [{ default: Globe }, { feature }, topo] = await Promise.all([
      import('globe.gl'),
      import('topojson-client'),
      fetch('./countries-110m.json').then((r) => r.json()),
    ]);
    const countries = feature(topo, topo.objects.countries).features.filter((f) => f.properties.name !== 'Antarctica');
    const el = $('globe');
    world = new Globe(el, { animateIn: !reduce })
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true).atmosphereColor('#bfe3dc').atmosphereAltitude(0.18)
      .polygonsData(countries).polygonAltitude(0.008)
      .polygonSideColor(() => 'rgba(0,0,0,.15)').polygonStrokeColor(() => 'rgba(23,67,74,.55)')
      .polygonCapColor(() => LAND)
      .polygonLabel((f) => esc(f.properties.name))
      .arcStartLat((d) => d.a.lat).arcStartLng((d) => d.a.lng).arcEndLat((d) => d.b.lat).arcEndLng((d) => d.b.lng)
      .arcStroke((d) => (d.live ? 1.1 : 0.6)).arcAltitudeAutoScale(0.3)
      .arcDashLength((d) => (d.live ? 0.35 : 1)).arcDashGap((d) => (d.live ? 0.15 : 0))
      .arcDashAnimateTime((d) => (d.live && !reduce ? 1600 : 0))
      .pointLat('lat').pointLng('lng').pointAltitude(0.02).pointRadius((d) => (d.food ? 0.7 : 0.45))
      .pointLabel((d) => (d.food ? `<b>${esc(d.food.name)}</b><br>from ${esc(d.place)}` : esc(d.place)))
      .labelLat('lat').labelLng('lng').labelText('place').labelSize(1.1).labelDotRadius(0.5)
      .labelColor(() => 'rgba(255,255,255,.95)').labelResolution(3).labelAltitude(0.025)
      .ringLat('lat').ringLng('lng').ringMaxRadius(5).ringPropagationSpeed(2.5).ringRepeatPeriod(reduce ? 0 : 1100)
      .onPointClick((d) => {
        if (d.food) { location.hash = d.food.id; return; }
        stop(); go(stops.indexOf(d));
      })
      .onLabelClick((d) => { stop(); go(stops.indexOf(d)); });
    world.globeMaterial().color.set('#1d5560');
    world.controls().autoRotateSpeed = 0.35;
    el.addEventListener('pointerdown', () => { world.controls().autoRotate = false; });
    const fit = () => world.width(el.clientWidth).height(el.clientHeight);
    const resizer = new ResizeObserver(fit);
    resizer.observe(el);
    fit();
    $('loading').remove();
    if (food) renderStep(); else renderHomeGlobe();
  } catch (err) {
    console.error(err);
    $('loading').textContent = 'The globe could not load. The journeys still read in the panel.';
  }
}

boot();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
      const urls = performance.getEntriesByType('resource').map((e) => e.name).filter((u) => u.startsWith(location.origin));
      (reg.active ?? navigator.serviceWorker.controller)?.postMessage({ type: 'cache', urls });
    } catch (err) {
      console.warn('Offline mode unavailable', err);
    }
  });
}

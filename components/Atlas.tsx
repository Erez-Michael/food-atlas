'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { GlobeInstance } from 'globe.gl';
import type { CSSProperties, KeyboardEvent, ReactElement } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORIES, FOODS, type Food, type Stop } from '@/lib/foods';
import { arcsUpTo, clampStop, foodFromPath, rgba, textOn, visitedCountries, withOrigins, type Arc, type RouteStop } from '@/lib/journey';

const LAND = 'rgba(236,232,220,.92)';
const STEP_MS = 5200;

type OriginPoint = Stop & { food: Food };
type CountryFeature = { properties: { name: string } };

const escapeHtml = (t: string): string =>
  t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

const isNarrow = (): boolean => matchMedia('(max-width: 860px)').matches;
const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Atlas(): ReactElement {
  const pathname = usePathname();
  const router = useRouter();
  const food = foodFromPath(pathname, FOODS);
  const stops = useMemo<RouteStop[]>(() => (food ? withOrigins(food.stops) : []), [food]);

  const [cur, setCur] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [globeState, setGlobeState] = useState<'loading' | 'ready' | 'failed'>('loading');

  const globeEl = useRef<HTMLDivElement>(null);
  const world = useRef<GlobeInstance | null>(null);
  const logRef = useRef<HTMLOListElement>(null);
  const handlers = useRef({ openFood: (_id: string) => {}, pickStop: (_s: RouteStop) => {} });

  const pickStop = useCallback((i: number) => {
    setPlaying(false);
    setCur(clampStop(i, stops.length));
  }, [stops.length]);

  handlers.current.openFood = (id) => router.push(`/${id}`);
  handlers.current.pickStop = (s) => pickStop(stops.indexOf(s));

  useEffect(() => {
    setCur(-1);
    setPlaying(Boolean(food));
    document.querySelector('.side')?.scrollTo({ top: 0 });
  }, [food]);

  useEffect(() => {
    if (!playing) return;
    if (cur >= stops.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setCur((c) => c + 1), cur < 0 ? 0 : STEP_MS);
    return () => clearTimeout(t);
  }, [playing, cur, stops.length]);

  useEffect(() => {
    const el = globeEl.current;
    if (!el) return;
    let cancelled = false;
    let resizer: ResizeObserver | null = null;
    (async () => {
      try {
        const [{ default: Globe }, { feature }, topo] = await Promise.all([
          import('globe.gl'),
          import('topojson-client'),
          fetch('/countries-110m.json').then((r) => r.json()),
        ]);
        if (cancelled) return;
        const fc = feature(topo, topo.objects.countries) as unknown as { features: CountryFeature[] };
        const countries = fc.features.filter((f) => f.properties.name !== 'Antarctica');
        const reduce = prefersReducedMotion();
        const g = new Globe(el, { animateIn: !reduce })
          .backgroundColor('rgba(0,0,0,0)')
          .showAtmosphere(true).atmosphereColor('#bfe3dc').atmosphereAltitude(0.18)
          .polygonsData(countries).polygonAltitude(0.008)
          .polygonSideColor(() => 'rgba(0,0,0,.15)').polygonStrokeColor(() => 'rgba(23,67,74,.55)')
          .polygonCapColor(() => LAND)
          .polygonLabel((f) => escapeHtml((f as CountryFeature).properties.name))
          .arcStartLat((d) => (d as Arc).a.lat).arcStartLng((d) => (d as Arc).a.lng)
          .arcEndLat((d) => (d as Arc).b.lat).arcEndLng((d) => (d as Arc).b.lng)
          .arcStroke((d) => ((d as Arc).live ? 1.1 : 0.6)).arcAltitudeAutoScale(0.3)
          .arcDashLength((d) => ((d as Arc).live ? 0.35 : 1)).arcDashGap((d) => ((d as Arc).live ? 0.15 : 0))
          .arcDashAnimateTime((d) => ((d as Arc).live && !reduce ? 1600 : 0))
          .pointLat('lat').pointLng('lng').pointAltitude(0.02)
          .pointRadius((d) => ('food' in (d as object) ? 0.7 : 0.45))
          .pointLabel((d) => {
            const p = d as OriginPoint | RouteStop;
            return 'food' in p ? `<b>${escapeHtml(p.food.name)}</b><br>from ${escapeHtml(p.place)}` : escapeHtml(p.place);
          })
          .labelLat('lat').labelLng('lng').labelText('place').labelSize(1.1).labelDotRadius(0.5)
          .labelColor(() => 'rgba(255,255,255,.95)').labelResolution(3).labelAltitude(0.025)
          .ringLat('lat').ringLng('lng').ringMaxRadius(5).ringPropagationSpeed(2.5).ringRepeatPeriod(reduce ? 0 : 1100)
          .onPointClick((d) => {
            const p = d as OriginPoint | RouteStop;
            if ('food' in p) handlers.current.openFood(p.food.id);
            else handlers.current.pickStop(p);
          })
          .onLabelClick((d) => handlers.current.pickStop(d as RouteStop));
        (g.globeMaterial() as unknown as { color: { set: (c: string) => void } }).color.set('#1d5560');
        g.controls().autoRotateSpeed = 0.35;
        el.addEventListener('pointerdown', () => { g.controls().autoRotate = false; });
        const fit = (): void => { g.width(el.clientWidth).height(el.clientHeight); };
        resizer = new ResizeObserver(fit);
        resizer.observe(el);
        fit();
        world.current = g;
        setGlobeState('ready');
      } catch (err) {
        console.error(err);
        if (!cancelled) setGlobeState('failed');
      }
    })();
    return () => {
      cancelled = true;
      resizer?.disconnect();
      world.current?._destructor();
      world.current = null;
    };
  }, []);

  useEffect(() => {
    const g = world.current;
    if (!g || globeState !== 'ready') return;
    const reduce = prefersReducedMotion();
    if (!food) {
      g.arcsData([]).labelsData([]).ringsData([])
        .pointsData(FOODS.map((f) => ({ ...f.stops[0], food: f })))
        .pointColor((d) => (d as OriginPoint).food.color)
        .polygonCapColor(() => LAND);
      g.controls().autoRotate = !reduce;
      g.pointOfView({ lat: 15, lng: 20, altitude: isNarrow() ? 2.05 : 2.3 }, reduce ? 0 : 1200);
      return;
    }
    const here = stops[cur];
    const visited = visitedCountries(stops, cur);
    g.arcsData(arcsUpTo(stops, cur))
      .arcColor((d: object) => ((d as Arc).live ? ['#fff3e8', food.color] : [food.color, food.color]))
      .pointsData(stops.slice(0, cur + 1))
      .pointColor(() => '#ffffff')
      .labelsData(stops.slice(0, cur + 1))
      .ringsData(here ? [here] : [])
      .ringColor(() => (t: number) => rgba(food.color, 1 - t))
      
      .polygonCapColor((f: object) => {
        const name = (f as CountryFeature).properties.name;
        if (name === here?.country) return rgba(food.color, 0.9);
        return visited.has(name) ? rgba(food.color, 0.5) : LAND;
      });
    if (here) {
      g.controls().autoRotate = false;
      g.pointOfView({ lat: here.lat - (isNarrow() ? 4 : 8), lng: here.lng, altitude: isNarrow() ? 1.75 : 1.7 }, reduce ? 0 : 1800);
    }
  }, [food, stops, cur, globeState]);

  useEffect(() => {
    if (cur < 0) return;
    logRef.current?.querySelector(`[data-i="${cur}"]`)?.scrollIntoView({
      block: isNarrow() ? 'center' : 'nearest',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [cur]);

  useEffect(() => {
    if (!food) return;
    const onKey = (e: globalThis.KeyboardEvent): void => {
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      if (e.key === 'ArrowRight') pickStop(cur + 1);
      if (e.key === 'ArrowLeft') pickStop(cur - 1);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [food, cur, pickStop]);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    (async () => {
      try {
        const reg = await navigator.serviceWorker.register(`/sw.js?v=${process.env.NEXT_PUBLIC_BUILD_ID ?? 'dev'}`);
        await navigator.serviceWorker.ready;
        const assets = performance.getEntriesByType('resource').map((e) => e.name).filter((u) => u.startsWith(location.origin));
        const pages = ['/', ...FOODS.map((f) => `/${f.id}`)];
        (reg.active ?? navigator.serviceWorker.controller)?.postMessage({ type: 'cache', urls: [...assets, ...pages] });
      } catch (err) {
        console.warn('Offline mode unavailable', err);
      }
    })();
  }, []);

  const togglePlay = (): void => {
    if (playing) return setPlaying(false);
    if (cur >= stops.length - 1) setCur(-1);
    setPlaying(true);
  };

  const onStopKey = (e: KeyboardEvent<HTMLLIElement>, i: number): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pickStop(i);
    }
  };

  const here = food ? stops[cur] : undefined;
  const idx = food ? FOODS.indexOf(food) : -1;
  const sideStyle = food ? ({ '--c': food.color, '--on-c': textOn(food.color) } as CSSProperties) : undefined;

  return (
    <div className="app">
      <section className="stage" aria-label="Globe">
        <div className="brand">
          <Link href="/" className="home-link"><h1>Food Atlas</h1></Link>
          <p>How the world’s food travelled</p>
        </div>
        {globeState !== 'ready' && (
          <div className="loading">{globeState === 'loading' ? 'Loading the globe' : 'The globe could not load. The journeys still read in the panel.'}</div>
        )}
        <div id="globe" ref={globeEl} />
        {food && (
          <div className="stopcard" aria-live="polite" style={{ '--c': food.color } as CSSProperties}>
            {here ? (
              <>
                <div className="yr"><i />{here.y} · {here.place}</div>
                <h3>{here.title}</h3>
                <p>{here.dish}</p>
              </>
            ) : (
              <>
                <h3>{food.name}</h3>
                <p>{stops.length} stops, from {stops[0].place}</p>
              </>
            )}
          </div>
        )}
      </section>

      <aside className="side" style={sideStyle}>
        {!food ? (
          <div className="home">
            <h2>Where did your dinner come from?</h2>
            <p>Tomatoes from the Andes, coffee from Ethiopia, chili from Mexico. Pick a food, or a dot on the globe, and follow its journey across the world and into its dishes.</p>
            {CATEGORIES.map(([cat, label]) => (
              <section key={cat}>
                <h3>{label}</h3>
                <div className="grid">
                  {FOODS.filter((f) => f.cat === cat).map((f) => (
                    <Link key={f.id} href={`/${f.id}`} className="food-btn" style={{ '--c': f.color } as CSSProperties}>
                      <i /><b>{f.name}</b><small>from {f.stops[0].place}</small>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <>
            <div className="top">
              <Link href="/" className="btn">All foods</Link>
              <span className="sp" />
              <Link href={`/${FOODS[(idx - 1 + FOODS.length) % FOODS.length].id}`} className="btn" aria-label="Previous food">‹</Link>
              <Link href={`/${FOODS[(idx + 1) % FOODS.length].id}`} className="btn" aria-label="Next food">›</Link>
            </div>
            <div className="food">
              <h2><i />{food.name}</h2>
              <div className="sci">{food.sci}</div>
              <p className="intro">{food.intro}</p>
            </div>
            <div className="ctl">
              <button type="button" onClick={() => pickStop(cur - 1)}>Back</button>
              <button type="button" className="play" onClick={togglePlay}>
                {playing ? 'Pause' : cur >= stops.length - 1 ? 'Replay' : 'Play journey'}
              </button>
              <button type="button" onClick={() => pickStop(cur + 1)}>Next</button>
            </div>
            <div className="prog"><b style={{ width: `${((cur + 1) / stops.length) * 100}%` }} /></div>
            <ol className="log" ref={logRef}>
              {stops.map((s, i) => (
                <li
                  key={`${food.id}-${i}`}
                  data-i={i}
                  tabIndex={0}
                  className={[i <= cur ? 'seen' : '', i === cur ? 'on' : ''].join(' ').trim() || undefined}
                  onClick={() => pickStop(i)}
                  onKeyDown={(e) => onStopKey(e, i)}
                >
                  <div className="y">{s.y}</div>
                  <div>
                    <h3>{s.title}</h3>
                    <div className="pl">{s.place}</div>
                    <p>{s.text}</p>
                    <div className="dish">Became: <b>{s.dish}</b></div>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
        <Credits />
      </aside>

      {!food && (
        <nav className="mbar mbar-home" aria-label="Explore">
          <button type="button" onClick={() => document.querySelector('.home h3')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>
            Foods
          </button>
          <button type="button" className="mplay" onClick={() => router.push(`/${FOODS[Math.floor(Math.random() * FOODS.length)].id}`)}>
            <span className="pill">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="line"><path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.5 4-3.5M13 9.5c1-2 2-2.5 4-2.5h3M18 4l3 3-3 3M18 14l3 3-3 3" /></svg>
            </span>
            <em>Surprise me</em>
          </button>
          <button type="button" onClick={() => scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z" /></svg>
            Globe
          </button>
        </nav>
      )}

      {food && (
        <nav className="mbar" aria-label="Journey controls" style={sideStyle}>
          <div className="mprog"><b style={{ width: `${((cur + 1) / stops.length) * 100}%` }} /></div>
          <Link href="/">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>
            Foods
          </Link>
          <button type="button" onClick={() => pickStop(cur - 1)} disabled={cur <= 0}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            Back
          </button>
          <button type="button" className="mplay" onClick={togglePlay} aria-label={playing ? 'Pause journey' : 'Play journey'}>
            <span className="pill">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5.5v13l10.5-6.5z" />}
              </svg>
            </span>
            <em>{playing ? 'Pause' : cur >= stops.length - 1 ? 'Replay' : 'Play'}</em>
          </button>
          <button type="button" onClick={() => pickStop(cur + 1)} disabled={cur >= stops.length - 1}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            Next
          </button>
        </nav>
      )}
    </div>
  );
}

function Credits(): ReactElement {
  return (
    <footer className="credits">
      <b>Food Atlas</b>
      <p>Dates are approximate. Stories marked “legend” are popular but unproven.</p>
      <p>
        Country shapes from <a href="https://www.naturalearthdata.com/">Natural Earth</a> via{' '}
        <a href="https://github.com/topojson/world-atlas">world-atlas</a>. Globe by{' '}
        <a href="https://github.com/vasturiano/globe.gl">globe.gl</a>.
      </p>
    </footer>
  );
}

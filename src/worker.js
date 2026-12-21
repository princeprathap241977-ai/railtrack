// RailTrack India — Cloudflare Worker: serves the app and proxies RailRadar with caching.
import { demoLive, demoRoute, demoFleet, fleetItem, demoStationLive, demoSearchTrains, demoSearchStations, demoBetween, demoPnr, demoFare, demoSeats } from './demo.js';
import HTML from './app.html';
import { MANIFEST, SW, ICON_SVG, PNG } from './assets.js';

const API = 'https://api.railradar.in';
const mem = new Map(); // per-isolate cache: key -> { exp, body }
const stats = { calls: 0, since: new Date().toISOString(), lastError: null };

const DEFAULT_FLEET = '12951,12952,12301,12302,22691,12423,12425,22436,22439,12627';

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', ...extra } });

const staleReq = (key) => new Request('https://cache.railtrack/stale/' + encodeURIComponent(key));
const stale = new Map();

async function cached(key, ttlSec, fn) {
  const hit = mem.get(key);
  if (hit && hit.exp > Date.now()) return hit.body;
  const cacheReq = new Request('https://cache.railtrack/' + encodeURIComponent(key));
  try {
    const c = await caches.default.match(cacheReq);
    if (c) { const body = await c.json(); mem.set(key, { exp: Date.now() + ttlSec * 1000, body }); return body; }
  } catch (_) {}
  const body = await fn();
  if (body && body.success !== false) {
    mem.set(key, { exp: Date.now() + ttlSec * 1000, body });
    if (mem.size > 800) mem.delete(mem.keys().next().value);
    stale.set(key, body); if (stale.size > 800) stale.delete(stale.keys().next().value);
    try {
      await caches.default.put(cacheReq, new Response(JSON.stringify(body), { headers: { 'cache-control': `max-age=${ttlSec}` } }));
      await caches.default.put(staleReq(key), new Response(JSON.stringify(body), { headers: { 'cache-control': 'max-age=604800' } }));
    } catch (_) {}
    return body;
  }
  // Upstream failed or we are protecting the quota: fall back to the last good answer.
  if (body && (body.busy || body.status === 429 || body.status >= 500)) {
    let old = stale.get(key);
    if (!old) { try { const c = await caches.default.match(staleReq(key)); if (c) old = await c.json(); } catch (_) {} }
    if (old) return { ...old, stale: true, busy: true };
  }
  return body;
}

// ---- Busy mode: protect the monthly RailRadar quota ----
const busy = { until: 0 };
const ipHits = new Map(); // ip -> { reset, n }
function quotaLow(env) {
  if (Date.now() < busy.until) return true;
  const rl = stats.rateLimit || {};
  const month = +rl['x-ratelimit-remaining-month'], minute = +rl['x-ratelimit-remaining-min'];
  const reserve = +(env.QUOTA_RESERVE || 1000);
  return (Number.isFinite(month) && month <= reserve) || (Number.isFinite(minute) && minute <= 3);
}
function ipOver(env, ip) {
  if (!ip) return false;
  const now = Date.now(), lim = +(env.IP_LIMIT || 80); // upstream calls per visitor per 10 min
  let h = ipHits.get(ip);
  if (!h || h.reset < now) { h = { reset: now + 600000, n: 0 }; ipHits.set(ip, h); if (ipHits.size > 5000) ipHits.delete(ipHits.keys().next().value); }
  return ++h.n > lim;
}
const BUSY = { success: false, busy: true, status: 503, error: { code: 'BUSY', message: 'RailTrack is very busy right now. Showing the latest saved data — please try again in a few minutes.' } };

async function rr(env, path) {
  if (quotaLow(env) || ipOver(env, env.__ip)) { stats.busyHits = (stats.busyHits || 0) + 1; return { ...BUSY }; }
  stats.calls++;
  const r = await fetch(API + path, { headers: { Authorization: `Bearer ${env.RAILRADAR_KEY}`, 'X-Api-Key': env.RAILRADAR_KEY, accept: 'application/json' } });
  const rl = {}; r.headers.forEach((v, k) => { if (/rate|quota|remaining|limit|usage/i.test(k)) rl[k] = v; });
  if (Object.keys(rl).length) stats.rateLimit = rl;
  let body;
  try { body = await r.json(); } catch (_) { body = { success: false, error: { code: 'BAD_RESPONSE', message: `RailRadar returned HTTP ${r.status}` } }; }
  if (!r.ok && body.success !== false) body = { success: false, error: { code: String(r.status), message: body?.message || `HTTP ${r.status}` } };
  if (r.status === 429) busy.until = Date.now() + 120000;
  if (body.success === false) { body.status = r.status; stats.lastError = { at: new Date().toISOString(), ...body.error }; }
  return body;
}

const ok = (data, mode) => ({ success: true, mode, data });
// When live data is unavailable because of busy mode, use the simulation (clearly labelled) instead of an error.
const fb = (b, mode, demoFn) => { if (b && b.busy && b.success === false) { const d = demoFn(); if (d) return { success: true, mode: 'demo', busy: true, data: d }; } return { ...b, mode }; };
const notFound = (msg) => ({ success: false, error: { code: 'NOT_FOUND', message: msg } });

async function handleApi(url, env, ctx) {
  const live = !!env.RAILRADAR_KEY && env.DEMO !== '1' && url.searchParams.get('demo') !== '1';
  const mode = live ? 'live' : 'demo';
  const p = url.pathname.replace(/^\/api\//, '').split('/').map(decodeURIComponent);
  const q = url.searchParams;
  const lang = q.get('lang') ? `&lang=${encodeURIComponent(q.get('lang'))}` : '';
  const clean = (s) => String(s || '').replace(/[^\w\-/ ]/g, '').trim();

  switch (p[0]) {
    case 'status':
      return { success: true, mode, data: { mode, calls: stats.calls, since: stats.since, lastError: stats.lastError, rateLimit: stats.rateLimit || null, busy: quotaLow(env), busyHits: stats.busyHits || 0, fleetTtl: +(env.FLEET_TTL || 1800) } };

    case 'live': {
      const n = clean(p[1]); const date = /^\d{4}-\d{2}-\d{2}$/.test(q.get('date') || '') ? q.get('date') : '';
      if (!live) { const d = demoLive(n, date); return d ? ok(d, mode) : notFound(`Train ${n} isn't in the demo network. Try 12951, 12301 or 22436.`); }
      const ttl = +(env.LIVE_TTL || 60);
      const b = await cached(`live:${n}:${date}:${lang}`, ttl, () => rr(env, `/v1/trains/${encodeURIComponent(n)}/live?includeCoordinates=true${date ? `&date=${date}` : ''}${lang}`));
      return fb(b, mode, () => demoLive(n, date));
    }
    case 'route': {
      const n = clean(p[1]);
      if (!live) { const d = demoRoute(n); return d ? ok(d, mode) : notFound('No route'); }
      const b = await cached(`route:${n}`, 7 * 86400, () => rr(env, `/v1/trains/${encodeURIComponent(n)}/route?stops=true&format=geojson`));
      return fb(b, mode, () => demoRoute(n));
    }
    case 'train': {
      const n = clean(p[1]);
      if (!live) { const d = demoLive(n); return d ? ok({ train: d.train, route: d.route }, mode) : notFound('No train'); }
      const b = await cached(`train:${n}`, 86400, () => rr(env, `/v1/trains/${encodeURIComponent(n)}`));
      return { ...b, mode };
    }
    case 'pnr': {
      const pnr = String(p[1] || '').replace(/\D/g, '');
      if (!/^\d{10}$/.test(pnr)) return { success: false, error: { code: 'BAD_PNR', message: 'A PNR is exactly 10 digits.' } };
      if (!live) return ok(demoPnr(pnr), mode);
      const b = await cached(`pnr:${pnr}`, 180, () => rr(env, `/v1/pnr/${pnr}`));
      return { ...b, mode };
    }
    case 'seats':
    case 'fare': {
      const n = clean(p[1]);
      const from = clean(q.get('from')).toUpperCase(), to = clean(q.get('to')).toUpperCase();
      const date = /^\d{4}-\d{2}-\d{2}$/.test(q.get('date') || '') ? q.get('date') : '';
      const cls = clean(q.get('cls')).toUpperCase(), quota = (clean(q.get('quota')) || 'GN').toUpperCase();
      if (!from || !to || !date || !cls) return { success: false, error: { code: 'BAD_INPUT', message: 'Pick boarding, destination, date and class.' } };
      if (!live) { const d = p[0] === 'seats' ? demoSeats(n, from, to, date, cls, quota) : demoFare(n, from, to, cls, quota); return d ? ok(d, mode) : notFound('No such train in the demo network.'); }
      const qs = `source=${from}&destination=${to}&journeyDate=${date}&classCode=${encodeURIComponent(cls)}&quotaCode=${quota}`;
      const ttl = p[0] === 'seats' ? +(env.SEATS_TTL || 600) : 86400;
      const b = await cached(`${p[0]}:${n}:${qs}`, ttl, () => rr(env, `/v1/trains/${encodeURIComponent(n)}/${p[0]}?${qs}`));
      return { ...b, mode };
    }
    case 'station': {
      const c = clean(p[1]).toUpperCase();
      if (!live) { const d = demoStationLive(c); return d ? ok(d, mode) : notFound(`Station ${c} isn't in the demo network. Try NDLS, BCT or HWH.`); }
      const b = await cached(`station:${c}`, 120, () => rr(env, `/v1/stations/${encodeURIComponent(c)}/live?hoursAhead=6${lang}`));
      return fb(b, mode, () => demoStationLive(c));
    }
    case 'between': {
      const f = clean(p[1]).toUpperCase(), t = clean(p[2]).toUpperCase();
      if (!live) return ok(demoBetween(f, t), mode);
      const b = await cached(`between:${f}:${t}`, 6 * 3600, () => rr(env, `/v1/trains/between/${encodeURIComponent(f)}/${encodeURIComponent(t)}`));
      return fb(b, mode, () => demoBetween(f, t));
    }
    case 'search': {
      const kind = p[1] === 'stations' ? 'stations' : 'trains'; const term = clean(q.get('q')).slice(0, 40);
      if (!live) return ok(kind === 'stations' ? demoSearchStations(term) : demoSearchTrains(term), mode);
      if (term.length < 2) return ok([], mode);
      const b = await cached(`search:${kind}:${term.toLowerCase()}`, 86400, () => rr(env, `/v1/lookup/search/${kind}?q=${encodeURIComponent(term)}&query=${encodeURIComponent(term)}`));
      return fb(b, mode, () => (kind === 'stations' ? demoSearchStations(term) : demoSearchTrains(term)));
    }
    case 'all': {
      // Every running train in one RailRadar call (legacy live map), slimmed for phones.
      if (!live) return ok({ at: Date.now(), trains: [] }, mode);
      const ttl = +(env.ALLMAP_TTL || 300);
      const b = await cached('allmap:v1', ttl, async () => {
        const raw = await rr(env, '/v1/legacy/trains/live-map');
        if (!raw || raw.success === false) return raw;
        const list = Array.isArray(raw.data) ? raw.data : raw.data?.trains || [];
        const at = Date.parse(raw.meta?.timestamp || '') || Date.now();
        const n = (v) => (v == null || v === '' ? null : +v);
        const trains = [];
        for (const t of list) {
          const la1 = n(t.current_lat), ln1 = n(t.current_lng);
          if (la1 == null || ln1 == null || !isFinite(la1) || !isFinite(ln1) || (!la1 && !ln1)) continue;
          let la2 = n(t.next_lat), ln2 = n(t.next_lng); if (la2 == null || ln2 == null || !isFinite(la2) || (!la2 && !ln2)) { la2 = la1; ln2 = ln1; }
          const dep = n(t.departure_minutes), arr = n(t.next_arrival_minutes), el = n(t.mins_since_dep);
          let f0 = 0, rate = 0; // fraction along current->next at time "at", and fraction per minute
          if (dep != null && arr != null && el != null && arr > dep) { rate = 1 / (arr - dep); f0 = Math.max(0, Math.min(0.95, (el - dep) * rate)); }
          const r5 = (x) => Math.round(x * 1e5) / 1e5;
          trains.push([String(t.train_number || ''), t.train_name || '', t.type || '', t.current_station || '', t.current_station_name || '', r5(la1), r5(ln1), t.next_station || '', t.next_station_name || '', r5(la2), r5(ln2), Math.round(f0 * 1000) / 1000, Math.round(rate * 1e4) / 1e4]);
        }
        return { success: true, data: { at, count: trains.length, trains } };
      });
      if (q.get('raw') === '1') return { success: true, sample: (await rr(env, '/v1/legacy/trains/live-map')).data?.slice?.(0, 3) };
      return { ...b, mode };
    }
    case 'fleet': {
      if (!live) return ok({ updated: new Date().toISOString(), trains: demoFleet() }, mode);
      const ttl = +(env.FLEET_TTL || 1800);
      const list = (env.FLEET_TRAINS || DEFAULT_FLEET).split(',').map((s) => s.trim()).filter(Boolean).slice(0, 40);
      const trains = [];
      await Promise.all(list.map(async (n) => {
        const lb = await cached(`fleetlive:${n}`, ttl, () => rr(env, `/v1/trains/${n}/live?includeCoordinates=true`));
        if (!lb?.success || !lb.data) return;
        const st = String(lb.data.status || '').toLowerCase();
        if (/not.?started|cancel/.test(st)) return;
        trains.push(fleetItem(lb.data, null)); // live route already carries track coordinates
      }));
      if (!trains.length && quotaLow(env)) return { success: true, mode: 'demo', busy: true, data: { updated: new Date().toISOString(), trains: demoFleet() } };
      return ok({ updated: new Date().toISOString(), trains, note: `Live positions refresh every ${Math.round(ttl / 60)} min; in between, each train moves along its track by its timetable and latest delay.` }, mode);
    }
  }
  return notFound('Unknown endpoint');
}

function shareMeta(url) {
  const t = (url.searchParams.get('t') || '').replace(/\D/g, '').slice(0, 6);
  if (!t) return HTML;
  const title = `Track train ${t} live — RailTrack India`;
  return HTML.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace('<!--OG-->', `<meta property="og:title" content="${title}"><meta property="og:description" content="Tap to see where train ${t} is right now, its delay and arrival times."><meta name="twitter:card" content="summary">`);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
    if (url.pathname.startsWith('/api/')) {
      try {
        const body = await handleApi(url, { ...env, __ip: request.headers.get('cf-connecting-ip') || '' }, ctx);
        const status = body.success === false ? (body.status || (body.error?.code === 'NOT_FOUND' ? 404 : 400)) : 200;
        return json(body, status, { 'cache-control': 'no-store' });
      } catch (e) {
        return json({ success: false, error: { code: 'SERVER', message: String(e?.message || e) } }, 500);
      }
    }
    if (url.pathname === '/manifest.webmanifest') return new Response(MANIFEST, { headers: { 'content-type': 'application/manifest+json' } });
    if (url.pathname === '/sw.js') return new Response(SW, { headers: { 'content-type': 'text/javascript', 'cache-control': 'no-cache' } });
    if (PNG[url.pathname]) return new Response(Uint8Array.from(atob(PNG[url.pathname]), (c) => c.charCodeAt(0)), { headers: { 'content-type': 'image/png', 'cache-control': 'max-age=604800' } });
    if (url.pathname === '/icon.svg') return new Response(ICON_SVG, { headers: { 'content-type': 'image/svg+xml', 'cache-control': 'max-age=86400' } });
    return new Response(shareMeta(url), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
  },
};

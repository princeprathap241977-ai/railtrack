// Demo network: realistic simulated Indian trains, shaped like RailRadar API responses.
// Used when no RAILRADAR_KEY secret is set, so the app always works.

export const ST = {
  NDLS: ['New Delhi', 28.6430, 77.2194], NZM: ['Hazrat Nizamuddin', 28.5880, 77.2530],
  BCT: ['Mumbai Central', 18.9696, 72.8194], CSMT: ['Mumbai CSMT', 18.9402, 72.8356],
  HWH: ['Howrah Jn', 22.5839, 88.3424], MAS: ['Chennai Central', 13.0827, 80.2757],
  SBC: ['KSR Bengaluru', 12.9784, 77.5695], SC: ['Secunderabad Jn', 17.4337, 78.5016],
  BPL: ['Bhopal Jn', 23.2685, 77.4129], NGP: ['Nagpur Jn', 21.1520, 79.0888],
  JHS: ['VGL Jhansi Jn', 25.4484, 78.5685], AGC: ['Agra Cantt', 27.1590, 77.9886],
  GWL: ['Gwalior Jn', 26.2172, 78.1828], KOTA: ['Kota Jn', 25.2138, 75.8648],
  RTM: ['Ratlam Jn', 23.3315, 75.0367], BRC: ['Vadodara Jn', 22.3106, 73.1812],
  ST: ['Surat', 21.2058, 72.8406], ADI: ['Ahmedabad Jn', 23.0262, 72.6007],
  JP: ['Jaipur Jn', 26.9196, 75.7878], CNB: ['Kanpur Central', 26.4541, 80.3511],
  PRYJ: ['Prayagraj Jn', 25.4458, 81.8250], DDU: ['Pt DD Upadhyaya Jn', 25.2775, 83.1197],
  PNBE: ['Patna Jn', 25.6032, 85.1370], GAYA: ['Gaya Jn', 24.8030, 85.0123],
  DHN: ['Dhanbad Jn', 23.7920, 86.4290], ASN: ['Asansol Jn', 23.6833, 86.9833],
  LKO: ['Lucknow Charbagh', 26.8320, 80.9210], BSB: ['Varanasi Jn', 25.3270, 82.9870],
  UMB: ['Ambala Cantt', 30.3398, 76.8285], LDH: ['Ludhiana Jn', 30.9120, 75.8490],
  JAT: ['Jammu Tawi', 32.7059, 74.8750], SVDK: ['SMVD Katra', 32.9900, 74.9300],
  DDN: ['Dehradun', 30.3165, 78.0322], HW: ['Haridwar', 29.9500, 78.1600],
  TVC: ['Thiruvananthapuram Central', 8.4875, 76.9525], ERS: ['Ernakulam Jn', 9.9691, 76.2905],
  SA: ['Salem Jn', 11.6713, 78.1356], CBE: ['Coimbatore Jn', 11.0018, 76.9668],
  PUNE: ['Pune Jn', 18.5289, 73.8744], KYN: ['Kalyan Jn', 19.2350, 73.1300],
  NK: ['Nasik Road', 19.9472, 73.8418], BSL: ['Bhusaval Jn', 21.0470, 75.7870],
  ET: ['Itarsi Jn', 22.6080, 77.7600], BZA: ['Vijayawada Jn', 16.5180, 80.6190],
  VSKP: ['Visakhapatnam', 17.7215, 83.2896], BBS: ['Bhubaneswar', 20.2667, 85.8433],
  KGP: ['Kharagpur Jn', 22.3390, 87.3240], GHY: ['Guwahati', 26.1820, 91.7520],
  NJP: ['New Jalpaiguri', 26.6800, 88.4400], MAO: ['Madgaon Jn', 15.2700, 73.9600],
  RN: ['Ratnagiri', 16.9900, 73.3000], MAQ: ['Mangaluru Central', 12.8640, 74.8420],
  GTL: ['Guntakal Jn', 15.1570, 77.3790], WL: ['Warangal', 17.9690, 79.6000],
  BPQ: ['Balharshah', 19.8500, 79.3500], MYS: ['Mysuru Jn', 12.3160, 76.6450],
  AII: ['Ajmer Jn', 26.4570, 74.6450], MTJ: ['Mathura Jn', 27.4800, 77.6730],
  GKP: ['Gorakhpur Jn', 26.7600, 83.3800], TATA: ['Tatanagar Jn', 22.7700, 86.2030],
  R: ['Raipur Jn', 21.2500, 81.6300], BSP: ['Bilaspur Jn', 22.0700, 82.1500],
  MDU: ['Madurai Jn', 9.9190, 78.1100], TPJ: ['Tiruchchirappalli Jn', 10.7960, 78.6870],
  CAPE: ['Kanniyakumari', 8.0800, 77.5500], KPD: ['Katpadi Jn', 12.9690, 79.1380],
  JTJ: ['Jolarpettai Jn', 12.5700, 78.5800], INDB: ['Indore Jn', 22.7170, 75.8680],
  UJN: ['Ujjain Jn', 23.1820, 75.7770], SUR: ['Solapur', 17.6640, 75.8940],
  DD: ['Daund Jn', 18.4630, 74.5800], MMR: ['Manmad Jn', 20.2550, 74.4370],
  RNC: ['Ranchi', 23.3460, 85.3380], CTC: ['Cuttack', 20.4640, 85.8990],
};

// [number, name, type, startHHMM, avgKmh, stops]
const DEFS = [
  ['12951', 'Mumbai Central - New Delhi Rajdhani', 'Rajdhani', '17:00', 92, 'BCT ST BRC RTM KOTA NDLS'],
  ['12952', 'New Delhi - Mumbai Central Rajdhani', 'Rajdhani', '16:55', 92, 'NDLS KOTA RTM BRC ST BCT'],
  ['12301', 'Howrah - New Delhi Rajdhani', 'Rajdhani', '16:50', 86, 'HWH ASN DHN GAYA DDU PRYJ CNB NDLS'],
  ['12302', 'New Delhi - Howrah Rajdhani', 'Rajdhani', '16:55', 86, 'NDLS CNB PRYJ DDU GAYA DHN ASN HWH'],
  ['12002', 'New Delhi - Rani Kamlapati Shatabdi', 'Shatabdi', '06:00', 96, 'NDLS MTJ AGC GWL JHS BPL'],
  ['12627', 'Karnataka Express', 'Superfast', '19:20', 62, 'SBC GTL SUR DD MMR BSL ET BPL JHS GWL AGC NDLS'],
  ['12621', 'Tamil Nadu Express', 'Superfast', '22:00', 74, 'MAS BZA WL BPQ NGP ET BPL JHS GWL AGC NDLS'],
  ['12723', 'Telangana Express', 'Superfast', '06:00', 72, 'SC WL BPQ NGP ET BPL JHS AGC NDLS'],
  ['22691', 'KSR Bengaluru - Nizamuddin Rajdhani', 'Rajdhani', '20:00', 84, 'SBC GTL SC NGP BPL JHS AGC NZM'],
  ['12839', 'Howrah - Chennai Mail', 'Mail', '23:55', 62, 'HWH KGP CTC BBS VSKP BZA MAS'],
  ['12841', 'Coromandel Express', 'Superfast', '15:20', 76, 'HWH KGP BBS VSKP BZA MAS'],
  ['12423', 'Dibrugarh - New Delhi Rajdhani', 'Rajdhani', '08:15', 80, 'GHY NJP PNBE DDU PRYJ CNB NDLS'],
  ['12919', 'Malwa Express', 'Superfast', '12:00', 58, 'INDB UJN BPL JHS GWL AGC MTJ NDLS UMB LDH JAT SVDK'],
  ['12425', 'Jammu Tawi Rajdhani', 'Rajdhani', '20:40', 84, 'NDLS UMB LDH JAT'],
  ['12004', 'Lucknow Swarna Shatabdi', 'Shatabdi', '06:10', 94, 'NDLS CNB LKO'],
  ['22436', 'Varanasi Vande Bharat', 'Vande Bharat', '06:00', 108, 'NDLS CNB PRYJ BSB'],
  ['22439', 'Katra Vande Bharat', 'Vande Bharat', '06:00', 104, 'NDLS UMB LDH JAT SVDK'],
  ['12009', 'Mumbai - Ahmedabad Shatabdi', 'Shatabdi', '06:20', 88, 'BCT ST BRC ADI'],
  ['12957', 'Swarna Jayanti Rajdhani', 'Rajdhani', '17:40', 80, 'ADI AII JP NDLS'],
  ['12137', 'Punjab Mail', 'Mail', '19:35', 64, 'CSMT KYN NK BSL ET BPL JHS AGC NDLS'],
  ['12617', 'Mangala Lakshadweep Express', 'Superfast', '13:25', 60, 'ERS MAQ MAO RN KYN NK BSL ET BPL JHS AGC NZM'],
  ['16526', 'Island Express', 'Express', '20:00', 55, 'SBC SA ERS TVC CAPE'],
  ['12633', 'Kanniyakumari Express', 'Superfast', '17:20', 62, 'MAS TPJ MDU CAPE'],
  ['12007', 'Chennai - Mysuru Shatabdi', 'Shatabdi', '06:00', 84, 'MAS KPD JTJ SBC MYS'],
  ['12859', 'Gitanjali Express', 'Superfast', '06:00', 70, 'CSMT KYN BSL NGP R BSP TATA KGP HWH'],
  ['12809', 'Howrah - Mumbai Mail', 'Mail', '22:00', 64, 'HWH TATA BSP R NGP BSL NK KYN CSMT'],
  ['12309', 'Patna Rajdhani', 'Rajdhani', '19:10', 86, 'PNBE DDU CNB NDLS'],
  ['12555', 'Gorakhdham Express', 'Superfast', '16:30', 60, 'GKP LKO CNB NDLS'],
  ['12017', 'Dehradun Shatabdi', 'Shatabdi', '06:45', 72, 'NDLS HW DDN'],
  ['12015', 'Ajmer Shatabdi', 'Shatabdi', '06:10', 86, 'NDLS JP AII'],
  ['12453', 'Ranchi Rajdhani', 'Rajdhani', '15:50', 80, 'NDLS CNB DDU GAYA RNC'],
  ['12163', 'Chennai Express', 'Superfast', '20:35', 64, 'CSMT KYN PUNE DD SUR GTL KPD MAS'],
];

const toRad = (d) => (d * Math.PI) / 180;
export function hav(a, b) {
  const dLat = toRad(b[0] - a[0]), dLng = toRad(b[1] - a[1]);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(x));
}
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const pad = (n) => String(n).padStart(2, '0');
const hhmm = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };

const TRAINS = {};
for (const [number, name, type, start, kmh, stops] of DEFS) {
  const codes = stops.split(' ');
  const [h, m] = start.split(':').map(Number);
  const startMin = h * 60 + m;
  let km = 0, t = startMin;
  const route = codes.map((code, i) => {
    if (i > 0) {
      const seg = Math.round(hav(ST[codes[i - 1]].slice(1), ST[code].slice(1)) * 1.17);
      km += seg; t += (seg / kmh) * 60;
    }
    const halt = i === 0 || i === codes.length - 1 ? 0 : (type === 'Rajdhani' || type === 'Shatabdi' || type === 'Vande Bharat' ? 5 : 10);
    const arr = i === 0 ? null : t;
    const dep = i === codes.length - 1 ? null : t + halt;
    if (dep !== null) t = dep;
    return { code, name: ST[code][0], lat: ST[code][1], lng: ST[code][2], km, arr, dep, platform: String(1 + (hash(number + code) % 8)) };
  });
  TRAINS[number] = { number, name, type, kmh, startMin, route, total: km, endMin: t };
}

// --- time helpers (IST) ---
const IST = 330 * 60000;
const istNow = () => new Date(Date.now() + IST); // UTC fields = IST wall clock
const dateStr = (d) => d.toISOString().slice(0, 10);
const dayStartUtcMs = (ds) => Date.parse(ds + 'T00:00:00Z') - IST; // IST midnight in real UTC ms

function baseDelay(number, ds) { const h = hash(number + ds); return h % 10 < 5 ? h % 9 : h % 10 < 8 ? 10 + (h % 30) : 40 + (h % 80); }

// Where is a given run (start date ds) right now?
function simulate(tr, ds, nowMs = Date.now()) {
  const minsSinceMidnight = (nowMs - dayStartUtcMs(ds)) / 60000;
  const progressGuess = Math.min(1, Math.max(0, (minsSinceMidnight - tr.startMin) / (tr.endMin - tr.startMin)));
  const maxDelay = baseDelay(tr.number, ds);
  const delayAt = (frac) => Math.round(maxDelay * Math.min(1, 0.15 + frac));
  const cur = progressGuess; const delay = delayAt(cur);
  const eff = minsSinceMidnight - delay; // schedule clock the train is actually at
  const R = tr.route; const n = R.length;
  let state;
  if (minsSinceMidnight < tr.startMin - 1) state = { status: 'not-started', idx: 0, km: 0, speed: 0 };
  else if (eff >= R[n - 1].arr) state = { status: 'completed', idx: n - 1, km: tr.total, speed: 0 };
  else {
    for (let i = 0; i < n; i++) {
      const s = R[i];
      const arr = s.arr ?? s.dep, dep = s.dep ?? s.arr;
      if (eff < arr) { // between i-1 and i
        const p = R[i - 1];
        const f = (eff - p.dep) / (arr - p.dep);
        const segKm = s.km - p.km;
        const wob = 0.82 + 0.3 * Math.abs(Math.sin(nowMs / 97000 + hash(tr.number) % 7));
        state = { status: 'running', idx: i - 1, km: p.km + segKm * Math.max(0, Math.min(1, f)), speed: Math.round((segKm / ((arr - p.dep) / 60)) * wob) };
        break;
      }
      if (eff >= arr && eff < dep) { state = { status: i === 0 ? 'departing' : 'at-station', idx: i, km: s.km, speed: 0 }; break; }
    }
    if (!state) state = { status: i_end(tr), idx: n - 1, km: tr.total, speed: 0 };
  }
  return { ...state, delay, delayAt, maxDelay, eff, minsSinceMidnight };
}
const i_end = () => 'completed';

function pickRun(tr, wantDate) {
  if (wantDate) return wantDate;
  const now = istNow();
  for (let back = 0; back <= 3; back++) {
    const ds = dateStr(new Date(now.getTime() - back * 86400000));
    const s = simulate(tr, ds);
    if (s.status === 'not-started') continue;
    if (s.status !== 'completed') return ds;
    // finished: keep showing it for a few hours after arrival
    const doneAgo = s.eff - tr.route[tr.route.length - 1].arr;
    if (doneAgo < 180) return ds;
    return dateStr(now); // today's (upcoming) run
  }
  return dateStr(now);
}

const stationObj = (s) => ({ code: s.code, name: s.name, lat: s.lat, lng: s.lng });
const trainInfo = (tr) => ({
  number: tr.number, name: tr.name, type: tr.type, category: tr.type,
  source: stationObj(tr.route[0]), destination: stationObj(tr.route[tr.route.length - 1]),
  runDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], distance: tr.total,
  duration: Math.round(tr.endMin - tr.startMin), avgSpeed: tr.kmh, maxSpeed: Math.round(tr.kmh * 1.45), totalHalts: tr.route.length - 2,
});

export function demoLive(number, date) {
  const tr = TRAINS[number];
  if (!tr) return null;
  const ds = pickRun(tr, date);
  const sim = simulate(tr, ds);
  const R = tr.route, n = R.length;
  const route = R.map((s, i) => {
    const passed = sim.status === 'completed' || (sim.status !== 'not-started' && (i < sim.idx || (i === sim.idx && sim.status === 'running')));
    const here = i === sim.idx && (sim.status === 'at-station' || sim.status === 'departing');
    const frac = tr.total ? s.km / tr.total : 0;
    const d = sim.status === 'not-started' ? 0 : sim.delayAt(passed || here ? frac : sim.km / tr.total);
    const ad = (m) => (m == null ? null : hhmm(m + d));
    return {
      sequence: i + 1, stationCode: s.code, stationName: s.name, isHalt: true, lat: s.lat, lng: s.lng,
      status: passed ? 'departed' : here ? 'arrived' : 'upcoming',
      scheduledArrival: s.arr == null ? null : hhmm(s.arr), arrivalDay: s.arr == null ? null : Math.floor(s.arr / 1440) + 1,
      scheduledDeparture: s.dep == null ? null : hhmm(s.dep), departureDay: s.dep == null ? null : Math.floor(s.dep / 1440) + 1,
      actualArrival: ad(s.arr), actualDeparture: ad(s.dep), delayArrival: s.arr == null ? null : d, delayDeparture: s.dep == null ? null : d,
      platform: s.platform, distance: s.km, provenance: passed ? 'actual' : 'expected',
      speedToNextStationKmph: i < n - 1 ? tr.kmh : null,
    };
  });
  const last = R[Math.min(sim.idx, n - 1)], next = R[Math.min(sim.idx + (sim.status === 'running' ? 1 : 1), n - 1)];
  const halt = (s, i) => ({ stationCode: s.code, stationName: s.name, sequence: i + 1, distance: s.km });
  const prevIdx = sim.status === 'running' ? sim.idx : Math.max(0, sim.idx - 1);
  return {
    trainNumber: tr.number, trainName: tr.name, startDate: ds, lastUpdatedAt: new Date().toISOString(),
    status: sim.status, isLive: sim.status === 'running' || sim.status === 'at-station' || sim.status === 'departing',
    trackingMode: 'demo', delayMinutes: sim.status === 'not-started' ? 0 : sim.delay,
    previousHalt: halt(R[prevIdx], prevIdx), nextHalt: halt(next, R.indexOf(next)),
    currentLocation: {
      stationCode: last.code, stationName: last.name, sequence: sim.idx + 1, status: sim.status,
      isHalt: sim.status !== 'running', distanceFromOriginKm: Math.round(sim.km * 10) / 10,
      distanceFromLastStationKm: Math.round((sim.km - last.km) * 10) / 10, speedKmh: sim.speed, delayMinutes: sim.delay,
    },
    train: trainInfo(tr), route, exceptions: [],
  };
}

export function demoRoute(number) {
  const tr = TRAINS[number];
  if (!tr) return null;
  // gently curved track between stations so it looks like rail, not ruler lines
  const coords = [];
  tr.route.forEach((s, i) => {
    if (i === 0) { coords.push([s.lng, s.lat]); return; }
    const p = tr.route[i - 1];
    const steps = 12, bend = ((hash(p.code + s.code) % 100) / 100 - 0.5) * 0.18;
    for (let k = 1; k <= steps; k++) {
      const f = k / steps, b = Math.sin(f * Math.PI) * bend;
      const lat = p.lat + (s.lat - p.lat) * f - (s.lng - p.lng) * b;
      const lng = p.lng + (s.lng - p.lng) * f + (s.lat - p.lat) * b;
      coords.push([+lng.toFixed(5), +lat.toFixed(5)]);
    }
  });
  return {
    trainNumber: number, format: 'geojson',
    stops: tr.route.map((s, i) => ({ sequence: i + 1, code: s.code, name: s.name, lat: s.lat, lng: s.lng })),
    geojson: { type: 'Feature', properties: { trainNumber: number }, geometry: { type: 'LineString', coordinates: coords } },
  };
}

export function demoFleet() {
  const out = [];
  for (const tr of Object.values(TRAINS)) {
    const live = demoLive(tr.number);
    if (!live || live.status === 'not-started') continue;
    out.push(fleetItem(live, demoRoute(tr.number)));
  }
  return out;
}

// compact fleet entry used by both demo and live mode
const toMs = (v, ds, day) => {
  if (!v) return null;
  if (String(v).includes('T')) { const t = Date.parse(v); return isNaN(t) ? null : t; }
  const [h, m] = String(v).split(':').map(Number);
  return Date.parse(ds + 'T00:00:00Z') - IST + ((day || 1) - 1) * 86400000 + (h * 60 + m) * 60000;
};
export function fleetItem(live, routeData) {
  const t = live.train || {};
  const cl = live.currentLocation || {};
  const R = live.route || [];
  const sched = R.filter((r, i) => r.distance != null && (r.isHalt || i === 0 || i === R.length - 1))
    .map((r) => [r.distance, toMs(r.scheduledArrival, live.startDate, r.arrivalDay), toMs(r.scheduledDeparture, live.startDate, r.departureDay)]);
  return {
    number: live.trainNumber, name: live.trainName, type: t.type || t.category || '', startDate: live.startDate,
    status: live.status, delay: live.delayMinutes ?? cl.delayMinutes ?? 0, speed: Math.round(cl.speedKmh ?? 0),
    km: cl.distanceFromOriginKm ?? 0, cur: cl.stationName || cl.stationCode, next: live.nextHalt?.stationName,
    from: t.source?.name, to: t.destination?.name, updated: live.lastUpdatedAt,
    sched, stops: R.filter((r) => r.lat != null).map((r) => [+(+r.lat).toFixed(5), +(+r.lng).toFixed(5), r.distance]),
    geo: routeData?.geojson?.geometry?.coordinates?.map(([lng, lat]) => [lat, lng]) || null,
    stopIdx: routeData?.stops?.map((s) => [s.lat, s.lng]) || null,
  };
}

export function demoStationLive(code) {
  code = code.toUpperCase();
  if (!ST[code]) return null;
  const nowMs = Date.now(); const trains = [];
  for (const tr of Object.values(TRAINS)) {
    const i = tr.route.findIndex((s) => s.code === code);
    if (i < 0) continue;
    const s = tr.route[i];
    for (let back = 0; back <= 2; back++) {
      const ds = dateStr(new Date(istNow().getTime() - back * 86400000));
      const d = baseDelay(tr.number, ds);
      const when = dayStartUtcMs(ds) + ((s.arr ?? s.dep) + d) * 60000;
      const diffH = (when - nowMs) / 3600000;
      if (diffH < -1 || diffH > 6) continue;
      trains.push({
        train: { number: tr.number, name: tr.name, type: tr.type, source: tr.route[0].code, destination: tr.route[tr.route.length - 1].code },
        stop: { sequence: i + 1, arrival: s.arr == null ? null : hhmm(s.arr), departure: s.dep == null ? null : hhmm(s.dep), day: Math.floor((s.arr ?? s.dep) / 1440) + 1, distance: s.km },
        live: { type: diffH < 0 ? 'departed' : diffH < 0.1 ? 'at-station' : 'expected', expectedDepartureTime: new Date(when + IST).toISOString().replace('Z', '+05:30'), platform: s.platform, delayMinutes: d },
        startDate: ds,
      });
    }
  }
  trains.sort((a, b) => a.live.expectedDepartureTime.localeCompare(b.live.expectedDepartureTime));
  return { station: { code, name: ST[code][0], lat: ST[code][1], lng: ST[code][2] }, window: { hoursBack: 1, hoursAhead: 6 }, count: trains.length, trains };
}

export function demoSearchTrains(q) {
  q = String(q || '').toLowerCase().trim();
  return Object.values(TRAINS)
    .filter((t) => !q || t.number.includes(q) || t.name.toLowerCase().includes(q))
    .slice(0, 15).map((t) => ({ number: t.number, name: t.name, source: t.route[0].code, destination: t.route[t.route.length - 1].code }));
}
export function demoSearchStations(q) {
  q = String(q || '').toLowerCase().trim();
  return Object.entries(ST)
    .filter(([c, v]) => !q || c.toLowerCase().startsWith(q) || v[0].toLowerCase().includes(q))
    .slice(0, 15).map(([code, v]) => ({ code, name: v[0], lat: v[1], lng: v[2] }));
}
export function demoBetween(from, to) {
  from = from.toUpperCase(); to = to.toUpperCase();
  const out = [];
  for (const tr of Object.values(TRAINS)) {
    const a = tr.route.findIndex((s) => s.code === from), b = tr.route.findIndex((s) => s.code === to);
    if (a < 0 || b < 0 || a >= b) continue;
    const A = tr.route[a], B = tr.route[b];
    out.push({ trainNumber: tr.number, trainName: tr.name, type: tr.type, from: { code: A.code, name: A.name, departure: hhmm(A.dep) }, to: { code: B.code, name: B.name, arrival: hhmm(B.arr) }, durationMinutes: Math.round(B.arr - A.dep), distance: B.km - A.km, runDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] });
  }
  return out;
}

export function demoPnr(pnr) {
  if (!/^\d{10}$/.test(pnr)) return null;
  const nums = Object.keys(TRAINS);
  const tr = TRAINS[pnr === '1234567890' ? '12951' : nums[hash(pnr) % nums.length]];
  const ds = pickRun(tr);
  const h = hash(pnr);
  const bi = h % Math.max(1, tr.route.length - 2), ui = bi + 1 + ((h >> 4) % (tr.route.length - 1 - bi));
  const cls = ['3A', '2A', 'SL', '1A', 'CC', '3E'][h % 6];
  const coachL = { '3A': 'B', '2A': 'A', SL: 'S', '1A': 'H', CC: 'C', '3E': 'M' }[cls];
  const count = 1 + (h % 4);
  const passengers = Array.from({ length: count }, (_, k) => {
    const cnf = (h >> (k + 3)) % 5 !== 0;
    const coach = coachL + (1 + ((h >> 6) % 6));
    return {
      passengerNumber: k + 1, bookingStatus: cnf ? `CNF/${coach}/${10 + k * 3}` : `WL/${5 + k}/GN`,
      currentStatus: cnf ? 'CNF' : `RLWL/${2 + k}`, coach: cnf ? coach : null, berthNumber: cnf ? 10 + k * 3 + (h % 40) : null,
      berthCode: cnf ? ['LB', 'MB', 'UB', 'SL', 'SU'][(h + k) % 5] : null, coachPosition: cnf ? String(4 + ((h >> 6) % 6)) : null,
      isConfirmed: cnf, isRAC: false, isWaitlisted: !cnf, isCancelled: false,
    };
  });
  const B = tr.route[bi], U = tr.route[ui];
  return {
    pnrNumber: pnr,
    train: { number: tr.number, name: tr.name, source: stationObj(tr.route[0]), destination: stationObj(tr.route[tr.route.length - 1]), boardingPoint: { code: B.code, name: B.name }, reservationUpto: { code: U.code, name: U.name } },
    journey: { date: ds, class: cls, quota: 'GN', bookingFare: String(400 + (h % 3200)) },
    charting: { isPrepared: (h % 3) !== 0, status: (h % 3) !== 0 ? 'Chart Prepared' : 'Chart Not Prepared' },
    passengers,
  };
}

export const DEMO_FLEET_NUMBERS = Object.keys(TRAINS);

// ---- seats & fare (demo) ----
const BASE = { '1A': 4.2, '2A': 2.5, '3A': 1.8, '3E': 1.6, SL: 0.65, CC: 1.4, EC: 2.9, '2S': 0.35 };
export function demoFare(number, from, to, cls, quota) {
  const tr = TRAINS[number]; if (!tr) return null;
  const a = tr.route.find((s) => s.code === from), b = tr.route.find((s) => s.code === to);
  const km = a && b ? Math.max(50, b.km - a.km) : tr.total;
  const base = Math.round(km * (BASE[cls] || 1.5));
  const res = cls === 'SL' || cls === '2S' ? 20 : 40, sf = 45, tq = quota === 'TQ' ? Math.round(base * 0.3) : 0;
  const gst = cls === 'SL' || cls === '2S' ? 0 : Math.round((base + res + sf + tq) * 0.05);
  const total = base + res + sf + tq + gst;
  return { trainNumber: number, trainName: tr.name, distance: String(km), generatedAt: new Date().toISOString(),
    breakdown: { baseFare: String(base), reservationCharge: String(res), superfastCharge: String(sf), otherCharge: '0', tatkalFare: String(tq), goodsServiceTax: String(gst), cateringCharge: '0', dynamicFare: '0', totalFare: String(total) } };
}
export function demoSeats(number, from, to, date, cls, quota) {
  const tr = TRAINS[number]; if (!tr) return null;
  const start = Date.parse((date || new Date(Date.now() + IST).toISOString().slice(0, 10)) + 'T00:00:00Z');
  const calendar = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(start + i * 86400000).toISOString().slice(0, 10);
    const h = hash(number + cls + quota + d) % 100;
    const ds = d.split('-').reverse().join('-');
    if (h < 45) { const n = 3 + (h * 7) % 180; return { date: d, rawDate: ds, status: `AVAILABLE-${String(n).padStart(4, '0')}`, statusCode: 'AVL', isAvailable: true, availableSeats: n }; }
    if (h < 60) { const n = 1 + h % 30; return { date: d, rawDate: ds, status: `RAC ${n}`, statusCode: 'RAC', isAvailable: false, waitlistNumber: n, waitlistType: 'RAC' }; }
    if (h < 92) { const n = 5 + (h * 3) % 140; return { date: d, rawDate: ds, status: `GNWL${n}/WL${n}`, statusCode: 'WL', isAvailable: false, waitlistNumber: n, waitlistType: 'GNWL' }; }
    return { date: d, rawDate: ds, status: 'REGRET/WL', statusCode: 'REGRET', isAvailable: false };
  });
  return { trainNumber: number, trainName: tr.name, classCode: cls, quotaCode: quota, generatedAt: new Date().toISOString(), calendar };
}

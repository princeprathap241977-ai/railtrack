// src/demo.js
var ST = {
  NDLS: ["New Delhi", 28.643, 77.2194],
  NZM: ["Hazrat Nizamuddin", 28.588, 77.253],
  BCT: ["Mumbai Central", 18.9696, 72.8194],
  CSMT: ["Mumbai CSMT", 18.9402, 72.8356],
  HWH: ["Howrah Jn", 22.5839, 88.3424],
  MAS: ["Chennai Central", 13.0827, 80.2757],
  SBC: ["KSR Bengaluru", 12.9784, 77.5695],
  SC: ["Secunderabad Jn", 17.4337, 78.5016],
  BPL: ["Bhopal Jn", 23.2685, 77.4129],
  NGP: ["Nagpur Jn", 21.152, 79.0888],
  JHS: ["VGL Jhansi Jn", 25.4484, 78.5685],
  AGC: ["Agra Cantt", 27.159, 77.9886],
  GWL: ["Gwalior Jn", 26.2172, 78.1828],
  KOTA: ["Kota Jn", 25.2138, 75.8648],
  RTM: ["Ratlam Jn", 23.3315, 75.0367],
  BRC: ["Vadodara Jn", 22.3106, 73.1812],
  ST: ["Surat", 21.2058, 72.8406],
  ADI: ["Ahmedabad Jn", 23.0262, 72.6007],
  JP: ["Jaipur Jn", 26.9196, 75.7878],
  CNB: ["Kanpur Central", 26.4541, 80.3511],
  PRYJ: ["Prayagraj Jn", 25.4458, 81.825],
  DDU: ["Pt DD Upadhyaya Jn", 25.2775, 83.1197],
  PNBE: ["Patna Jn", 25.6032, 85.137],
  GAYA: ["Gaya Jn", 24.803, 85.0123],
  DHN: ["Dhanbad Jn", 23.792, 86.429],
  ASN: ["Asansol Jn", 23.6833, 86.9833],
  LKO: ["Lucknow Charbagh", 26.832, 80.921],
  BSB: ["Varanasi Jn", 25.327, 82.987],
  UMB: ["Ambala Cantt", 30.3398, 76.8285],
  LDH: ["Ludhiana Jn", 30.912, 75.849],
  JAT: ["Jammu Tawi", 32.7059, 74.875],
  SVDK: ["SMVD Katra", 32.99, 74.93],
  DDN: ["Dehradun", 30.3165, 78.0322],
  HW: ["Haridwar", 29.95, 78.16],
  TVC: ["Thiruvananthapuram Central", 8.4875, 76.9525],
  ERS: ["Ernakulam Jn", 9.9691, 76.2905],
  SA: ["Salem Jn", 11.6713, 78.1356],
  CBE: ["Coimbatore Jn", 11.0018, 76.9668],
  PUNE: ["Pune Jn", 18.5289, 73.8744],
  KYN: ["Kalyan Jn", 19.235, 73.13],
  NK: ["Nasik Road", 19.9472, 73.8418],
  BSL: ["Bhusaval Jn", 21.047, 75.787],
  ET: ["Itarsi Jn", 22.608, 77.76],
  BZA: ["Vijayawada Jn", 16.518, 80.619],
  VSKP: ["Visakhapatnam", 17.7215, 83.2896],
  BBS: ["Bhubaneswar", 20.2667, 85.8433],
  KGP: ["Kharagpur Jn", 22.339, 87.324],
  GHY: ["Guwahati", 26.182, 91.752],
  NJP: ["New Jalpaiguri", 26.68, 88.44],
  MAO: ["Madgaon Jn", 15.27, 73.96],
  RN: ["Ratnagiri", 16.99, 73.3],
  MAQ: ["Mangaluru Central", 12.864, 74.842],
  GTL: ["Guntakal Jn", 15.157, 77.379],
  WL: ["Warangal", 17.969, 79.6],
  BPQ: ["Balharshah", 19.85, 79.35],
  MYS: ["Mysuru Jn", 12.316, 76.645],
  AII: ["Ajmer Jn", 26.457, 74.645],
  MTJ: ["Mathura Jn", 27.48, 77.673],
  GKP: ["Gorakhpur Jn", 26.76, 83.38],
  TATA: ["Tatanagar Jn", 22.77, 86.203],
  R: ["Raipur Jn", 21.25, 81.63],
  BSP: ["Bilaspur Jn", 22.07, 82.15],
  MDU: ["Madurai Jn", 9.919, 78.11],
  TPJ: ["Tiruchchirappalli Jn", 10.796, 78.687],
  CAPE: ["Kanniyakumari", 8.08, 77.55],
  KPD: ["Katpadi Jn", 12.969, 79.138],
  JTJ: ["Jolarpettai Jn", 12.57, 78.58],
  INDB: ["Indore Jn", 22.717, 75.868],
  UJN: ["Ujjain Jn", 23.182, 75.777],
  SUR: ["Solapur", 17.664, 75.894],
  DD: ["Daund Jn", 18.463, 74.58],
  MMR: ["Manmad Jn", 20.255, 74.437],
  RNC: ["Ranchi", 23.346, 85.338],
  CTC: ["Cuttack", 20.464, 85.899]
};
var DEFS = [
  ["12951", "Mumbai Central - New Delhi Rajdhani", "Rajdhani", "17:00", 92, "BCT ST BRC RTM KOTA NDLS"],
  ["12952", "New Delhi - Mumbai Central Rajdhani", "Rajdhani", "16:55", 92, "NDLS KOTA RTM BRC ST BCT"],
  ["12301", "Howrah - New Delhi Rajdhani", "Rajdhani", "16:50", 86, "HWH ASN DHN GAYA DDU PRYJ CNB NDLS"],
  ["12302", "New Delhi - Howrah Rajdhani", "Rajdhani", "16:55", 86, "NDLS CNB PRYJ DDU GAYA DHN ASN HWH"],
  ["12002", "New Delhi - Rani Kamlapati Shatabdi", "Shatabdi", "06:00", 96, "NDLS MTJ AGC GWL JHS BPL"],
  ["12627", "Karnataka Express", "Superfast", "19:20", 62, "SBC GTL SUR DD MMR BSL ET BPL JHS GWL AGC NDLS"],
  ["12621", "Tamil Nadu Express", "Superfast", "22:00", 74, "MAS BZA WL BPQ NGP ET BPL JHS GWL AGC NDLS"],
  ["12723", "Telangana Express", "Superfast", "06:00", 72, "SC WL BPQ NGP ET BPL JHS AGC NDLS"],
  ["22691", "KSR Bengaluru - Nizamuddin Rajdhani", "Rajdhani", "20:00", 84, "SBC GTL SC NGP BPL JHS AGC NZM"],
  ["12839", "Howrah - Chennai Mail", "Mail", "23:55", 62, "HWH KGP CTC BBS VSKP BZA MAS"],
  ["12841", "Coromandel Express", "Superfast", "15:20", 76, "HWH KGP BBS VSKP BZA MAS"],
  ["12423", "Dibrugarh - New Delhi Rajdhani", "Rajdhani", "08:15", 80, "GHY NJP PNBE DDU PRYJ CNB NDLS"],
  ["12919", "Malwa Express", "Superfast", "12:00", 58, "INDB UJN BPL JHS GWL AGC MTJ NDLS UMB LDH JAT SVDK"],
  ["12425", "Jammu Tawi Rajdhani", "Rajdhani", "20:40", 84, "NDLS UMB LDH JAT"],
  ["12004", "Lucknow Swarna Shatabdi", "Shatabdi", "06:10", 94, "NDLS CNB LKO"],
  ["22436", "Varanasi Vande Bharat", "Vande Bharat", "06:00", 108, "NDLS CNB PRYJ BSB"],
  ["22439", "Katra Vande Bharat", "Vande Bharat", "06:00", 104, "NDLS UMB LDH JAT SVDK"],
  ["12009", "Mumbai - Ahmedabad Shatabdi", "Shatabdi", "06:20", 88, "BCT ST BRC ADI"],
  ["12957", "Swarna Jayanti Rajdhani", "Rajdhani", "17:40", 80, "ADI AII JP NDLS"],
  ["12137", "Punjab Mail", "Mail", "19:35", 64, "CSMT KYN NK BSL ET BPL JHS AGC NDLS"],
  ["12617", "Mangala Lakshadweep Express", "Superfast", "13:25", 60, "ERS MAQ MAO RN KYN NK BSL ET BPL JHS AGC NZM"],
  ["16526", "Island Express", "Express", "20:00", 55, "SBC SA ERS TVC CAPE"],
  ["12633", "Kanniyakumari Express", "Superfast", "17:20", 62, "MAS TPJ MDU CAPE"],
  ["12007", "Chennai - Mysuru Shatabdi", "Shatabdi", "06:00", 84, "MAS KPD JTJ SBC MYS"],
  ["12859", "Gitanjali Express", "Superfast", "06:00", 70, "CSMT KYN BSL NGP R BSP TATA KGP HWH"],
  ["12809", "Howrah - Mumbai Mail", "Mail", "22:00", 64, "HWH TATA BSP R NGP BSL NK KYN CSMT"],
  ["12309", "Patna Rajdhani", "Rajdhani", "19:10", 86, "PNBE DDU CNB NDLS"],
  ["12555", "Gorakhdham Express", "Superfast", "16:30", 60, "GKP LKO CNB NDLS"],
  ["12017", "Dehradun Shatabdi", "Shatabdi", "06:45", 72, "NDLS HW DDN"],
  ["12015", "Ajmer Shatabdi", "Shatabdi", "06:10", 86, "NDLS JP AII"],
  ["12453", "Ranchi Rajdhani", "Rajdhani", "15:50", 80, "NDLS CNB DDU GAYA RNC"],
  ["12163", "Chennai Express", "Superfast", "20:35", 64, "CSMT KYN PUNE DD SUR GTL KPD MAS"]
];
var toRad = (d) => d * Math.PI / 180;
function hav(a, b) {
  const dLat = toRad(b[0] - a[0]), dLng = toRad(b[1] - a[1]);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(x));
}
function hash(s) {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
var pad = (n) => String(n).padStart(2, "0");
var hhmm = (m) => {
  m = (Math.round(m) % 1440 + 1440) % 1440;
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
};
var TRAINS = {};
for (const [number, name, type, start, kmh, stops] of DEFS) {
  const codes = stops.split(" ");
  const [h, m] = start.split(":").map(Number);
  const startMin = h * 60 + m;
  let km = 0, t = startMin;
  const route = codes.map((code, i) => {
    if (i > 0) {
      const seg = Math.round(hav(ST[codes[i - 1]].slice(1), ST[code].slice(1)) * 1.17);
      km += seg;
      t += seg / kmh * 60;
    }
    const halt = i === 0 || i === codes.length - 1 ? 0 : type === "Rajdhani" || type === "Shatabdi" || type === "Vande Bharat" ? 5 : 10;
    const arr = i === 0 ? null : t;
    const dep = i === codes.length - 1 ? null : t + halt;
    if (dep !== null) t = dep;
    return { code, name: ST[code][0], lat: ST[code][1], lng: ST[code][2], km, arr, dep, platform: String(1 + hash(number + code) % 8) };
  });
  TRAINS[number] = { number, name, type, kmh, startMin, route, total: km, endMin: t };
}
var IST = 330 * 6e4;
var istNow = () => new Date(Date.now() + IST);
var dateStr = (d) => d.toISOString().slice(0, 10);
var dayStartUtcMs = (ds) => Date.parse(ds + "T00:00:00Z") - IST;
function baseDelay(number, ds) {
  const h = hash(number + ds);
  return h % 10 < 5 ? h % 9 : h % 10 < 8 ? 10 + h % 30 : 40 + h % 80;
}
function simulate(tr, ds, nowMs = Date.now()) {
  const minsSinceMidnight = (nowMs - dayStartUtcMs(ds)) / 6e4;
  const progressGuess = Math.min(1, Math.max(0, (minsSinceMidnight - tr.startMin) / (tr.endMin - tr.startMin)));
  const maxDelay = baseDelay(tr.number, ds);
  const delayAt = (frac) => Math.round(maxDelay * Math.min(1, 0.15 + frac));
  const cur = progressGuess;
  const delay = delayAt(cur);
  const eff = minsSinceMidnight - delay;
  const R = tr.route;
  const n = R.length;
  let state;
  if (minsSinceMidnight < tr.startMin - 1) state = { status: "not-started", idx: 0, km: 0, speed: 0 };
  else if (eff >= R[n - 1].arr) state = { status: "completed", idx: n - 1, km: tr.total, speed: 0 };
  else {
    for (let i = 0; i < n; i++) {
      const s = R[i];
      const arr = s.arr ?? s.dep, dep = s.dep ?? s.arr;
      if (eff < arr) {
        const p = R[i - 1];
        const f = (eff - p.dep) / (arr - p.dep);
        const segKm = s.km - p.km;
        const wob = 0.82 + 0.3 * Math.abs(Math.sin(nowMs / 97e3 + hash(tr.number) % 7));
        state = { status: "running", idx: i - 1, km: p.km + segKm * Math.max(0, Math.min(1, f)), speed: Math.round(segKm / ((arr - p.dep) / 60) * wob) };
        break;
      }
      if (eff >= arr && eff < dep) {
        state = { status: i === 0 ? "departing" : "at-station", idx: i, km: s.km, speed: 0 };
        break;
      }
    }
    if (!state) state = { status: i_end(tr), idx: n - 1, km: tr.total, speed: 0 };
  }
  return { ...state, delay, delayAt, maxDelay, eff, minsSinceMidnight };
}
var i_end = () => "completed";
function pickRun(tr, wantDate) {
  if (wantDate) return wantDate;
  const now = istNow();
  for (let back = 0; back <= 3; back++) {
    const ds = dateStr(new Date(now.getTime() - back * 864e5));
    const s = simulate(tr, ds);
    if (s.status === "not-started") continue;
    if (s.status !== "completed") return ds;
    const doneAgo = s.eff - tr.route[tr.route.length - 1].arr;
    if (doneAgo < 180) return ds;
    return dateStr(now);
  }
  return dateStr(now);
}
var stationObj = (s) => ({ code: s.code, name: s.name, lat: s.lat, lng: s.lng });
var trainInfo = (tr) => ({
  number: tr.number,
  name: tr.name,
  type: tr.type,
  category: tr.type,
  source: stationObj(tr.route[0]),
  destination: stationObj(tr.route[tr.route.length - 1]),
  runDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  distance: tr.total,
  duration: Math.round(tr.endMin - tr.startMin),
  avgSpeed: tr.kmh,
  maxSpeed: Math.round(tr.kmh * 1.45),
  totalHalts: tr.route.length - 2
});
function demoLive(number, date) {
  const tr = TRAINS[number];
  if (!tr) return null;
  const ds = pickRun(tr, date);
  const sim = simulate(tr, ds);
  const R = tr.route, n = R.length;
  const route = R.map((s, i) => {
    const passed = sim.status === "completed" || sim.status !== "not-started" && (i < sim.idx || i === sim.idx && sim.status === "running");
    const here = i === sim.idx && (sim.status === "at-station" || sim.status === "departing");
    const frac = tr.total ? s.km / tr.total : 0;
    const d = sim.status === "not-started" ? 0 : sim.delayAt(passed || here ? frac : sim.km / tr.total);
    const ad = (m) => m == null ? null : hhmm(m + d);
    return {
      sequence: i + 1,
      stationCode: s.code,
      stationName: s.name,
      isHalt: true,
      lat: s.lat,
      lng: s.lng,
      status: passed ? "departed" : here ? "arrived" : "upcoming",
      scheduledArrival: s.arr == null ? null : hhmm(s.arr),
      arrivalDay: s.arr == null ? null : Math.floor(s.arr / 1440) + 1,
      scheduledDeparture: s.dep == null ? null : hhmm(s.dep),
      departureDay: s.dep == null ? null : Math.floor(s.dep / 1440) + 1,
      actualArrival: ad(s.arr),
      actualDeparture: ad(s.dep),
      delayArrival: s.arr == null ? null : d,
      delayDeparture: s.dep == null ? null : d,
      platform: s.platform,
      distance: s.km,
      provenance: passed ? "actual" : "expected",
      speedToNextStationKmph: i < n - 1 ? tr.kmh : null
    };
  });
  const last = R[Math.min(sim.idx, n - 1)], next = R[Math.min(sim.idx + (sim.status === "running" ? 1 : 1), n - 1)];
  const halt = (s, i) => ({ stationCode: s.code, stationName: s.name, sequence: i + 1, distance: s.km });
  const prevIdx = sim.status === "running" ? sim.idx : Math.max(0, sim.idx - 1);
  return {
    trainNumber: tr.number,
    trainName: tr.name,
    startDate: ds,
    lastUpdatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    status: sim.status,
    isLive: sim.status === "running" || sim.status === "at-station" || sim.status === "departing",
    trackingMode: "demo",
    delayMinutes: sim.status === "not-started" ? 0 : sim.delay,
    previousHalt: halt(R[prevIdx], prevIdx),
    nextHalt: halt(next, R.indexOf(next)),
    currentLocation: {
      stationCode: last.code,
      stationName: last.name,
      sequence: sim.idx + 1,
      status: sim.status,
      isHalt: sim.status !== "running",
      distanceFromOriginKm: Math.round(sim.km * 10) / 10,
      distanceFromLastStationKm: Math.round((sim.km - last.km) * 10) / 10,
      speedKmh: sim.speed,
      delayMinutes: sim.delay
    },
    train: trainInfo(tr),
    route,
    exceptions: []
  };
}
function demoRoute(number) {
  const tr = TRAINS[number];
  if (!tr) return null;
  const coords = [];
  tr.route.forEach((s, i) => {
    if (i === 0) {
      coords.push([s.lng, s.lat]);
      return;
    }
    const p = tr.route[i - 1];
    const steps = 12, bend = (hash(p.code + s.code) % 100 / 100 - 0.5) * 0.18;
    for (let k = 1; k <= steps; k++) {
      const f = k / steps, b = Math.sin(f * Math.PI) * bend;
      const lat = p.lat + (s.lat - p.lat) * f - (s.lng - p.lng) * b;
      const lng = p.lng + (s.lng - p.lng) * f + (s.lat - p.lat) * b;
      coords.push([+lng.toFixed(5), +lat.toFixed(5)]);
    }
  });
  return {
    trainNumber: number,
    format: "geojson",
    stops: tr.route.map((s, i) => ({ sequence: i + 1, code: s.code, name: s.name, lat: s.lat, lng: s.lng })),
    geojson: { type: "Feature", properties: { trainNumber: number }, geometry: { type: "LineString", coordinates: coords } }
  };
}
function demoFleet() {
  const out = [];
  for (const tr of Object.values(TRAINS)) {
    const live = demoLive(tr.number);
    if (!live || live.status === "not-started") continue;
    out.push(fleetItem(live, demoRoute(tr.number)));
  }
  return out;
}
var toMs = (v, ds, day) => {
  if (!v) return null;
  if (String(v).includes("T")) {
    const t = Date.parse(v);
    return isNaN(t) ? null : t;
  }
  const [h, m] = String(v).split(":").map(Number);
  return Date.parse(ds + "T00:00:00Z") - IST + ((day || 1) - 1) * 864e5 + (h * 60 + m) * 6e4;
};
function fleetItem(live, routeData) {
  const t = live.train || {};
  const cl = live.currentLocation || {};
  const R = live.route || [];
  const sched = R.filter((r, i) => r.distance != null && (r.isHalt || i === 0 || i === R.length - 1)).map((r) => [r.distance, toMs(r.scheduledArrival, live.startDate, r.arrivalDay), toMs(r.scheduledDeparture, live.startDate, r.departureDay)]);
  return {
    number: live.trainNumber,
    name: live.trainName,
    type: t.type || t.category || "",
    startDate: live.startDate,
    status: live.status,
    delay: live.delayMinutes ?? cl.delayMinutes ?? 0,
    speed: Math.round(cl.speedKmh ?? 0),
    km: cl.distanceFromOriginKm ?? 0,
    cur: cl.stationName || cl.stationCode,
    next: live.nextHalt?.stationName,
    from: t.source?.name,
    to: t.destination?.name,
    updated: live.lastUpdatedAt,
    sched,
    stops: R.filter((r) => r.lat != null).map((r) => [+(+r.lat).toFixed(5), +(+r.lng).toFixed(5), r.distance]),
    geo: routeData?.geojson?.geometry?.coordinates?.map(([lng, lat]) => [lat, lng]) || null,
    stopIdx: routeData?.stops?.map((s) => [s.lat, s.lng]) || null
  };
}
function demoStationLive(code) {
  code = code.toUpperCase();
  if (!ST[code]) return null;
  const nowMs = Date.now();
  const trains = [];
  for (const tr of Object.values(TRAINS)) {
    const i = tr.route.findIndex((s2) => s2.code === code);
    if (i < 0) continue;
    const s = tr.route[i];
    for (let back = 0; back <= 2; back++) {
      const ds = dateStr(new Date(istNow().getTime() - back * 864e5));
      const d = baseDelay(tr.number, ds);
      const when = dayStartUtcMs(ds) + ((s.arr ?? s.dep) + d) * 6e4;
      const diffH = (when - nowMs) / 36e5;
      if (diffH < -1 || diffH > 6) continue;
      trains.push({
        train: { number: tr.number, name: tr.name, type: tr.type, source: tr.route[0].code, destination: tr.route[tr.route.length - 1].code },
        stop: { sequence: i + 1, arrival: s.arr == null ? null : hhmm(s.arr), departure: s.dep == null ? null : hhmm(s.dep), day: Math.floor((s.arr ?? s.dep) / 1440) + 1, distance: s.km },
        live: { type: diffH < 0 ? "departed" : diffH < 0.1 ? "at-station" : "expected", expectedDepartureTime: new Date(when + IST).toISOString().replace("Z", "+05:30"), platform: s.platform, delayMinutes: d },
        startDate: ds
      });
    }
  }
  trains.sort((a, b) => a.live.expectedDepartureTime.localeCompare(b.live.expectedDepartureTime));
  return { station: { code, name: ST[code][0], lat: ST[code][1], lng: ST[code][2] }, window: { hoursBack: 1, hoursAhead: 6 }, count: trains.length, trains };
}
function demoSearchTrains(q) {
  q = String(q || "").toLowerCase().trim();
  return Object.values(TRAINS).filter((t) => !q || t.number.includes(q) || t.name.toLowerCase().includes(q)).slice(0, 15).map((t) => ({ number: t.number, name: t.name, source: t.route[0].code, destination: t.route[t.route.length - 1].code }));
}
function demoSearchStations(q) {
  q = String(q || "").toLowerCase().trim();
  return Object.entries(ST).filter(([c, v]) => !q || c.toLowerCase().startsWith(q) || v[0].toLowerCase().includes(q)).slice(0, 15).map(([code, v]) => ({ code, name: v[0], lat: v[1], lng: v[2] }));
}
function demoBetween(from, to) {
  from = from.toUpperCase();
  to = to.toUpperCase();
  const out = [];
  for (const tr of Object.values(TRAINS)) {
    const a = tr.route.findIndex((s) => s.code === from), b = tr.route.findIndex((s) => s.code === to);
    if (a < 0 || b < 0 || a >= b) continue;
    const A = tr.route[a], B = tr.route[b];
    out.push({ trainNumber: tr.number, trainName: tr.name, type: tr.type, from: { code: A.code, name: A.name, departure: hhmm(A.dep) }, to: { code: B.code, name: B.name, arrival: hhmm(B.arr) }, durationMinutes: Math.round(B.arr - A.dep), distance: B.km - A.km, runDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] });
  }
  return out;
}
function demoPnr(pnr) {
  if (!/^\d{10}$/.test(pnr)) return null;
  const nums = Object.keys(TRAINS);
  const tr = TRAINS[pnr === "1234567890" ? "12951" : nums[hash(pnr) % nums.length]];
  const ds = pickRun(tr);
  const h = hash(pnr);
  const bi = h % Math.max(1, tr.route.length - 2), ui = bi + 1 + (h >> 4) % (tr.route.length - 1 - bi);
  const cls = ["3A", "2A", "SL", "1A", "CC", "3E"][h % 6];
  const coachL = { "3A": "B", "2A": "A", SL: "S", "1A": "H", CC: "C", "3E": "M" }[cls];
  const count = 1 + h % 4;
  const passengers = Array.from({ length: count }, (_, k) => {
    const cnf = (h >> k + 3) % 5 !== 0;
    const coach = coachL + (1 + (h >> 6) % 6);
    return {
      passengerNumber: k + 1,
      bookingStatus: cnf ? `CNF/${coach}/${10 + k * 3}` : `WL/${5 + k}/GN`,
      currentStatus: cnf ? "CNF" : `RLWL/${2 + k}`,
      coach: cnf ? coach : null,
      berthNumber: cnf ? 10 + k * 3 + h % 40 : null,
      berthCode: cnf ? ["LB", "MB", "UB", "SL", "SU"][(h + k) % 5] : null,
      coachPosition: cnf ? String(4 + (h >> 6) % 6) : null,
      isConfirmed: cnf,
      isRAC: false,
      isWaitlisted: !cnf,
      isCancelled: false
    };
  });
  const B = tr.route[bi], U = tr.route[ui];
  return {
    pnrNumber: pnr,
    train: { number: tr.number, name: tr.name, source: stationObj(tr.route[0]), destination: stationObj(tr.route[tr.route.length - 1]), boardingPoint: { code: B.code, name: B.name }, reservationUpto: { code: U.code, name: U.name } },
    journey: { date: ds, class: cls, quota: "GN", bookingFare: String(400 + h % 3200) },
    charting: { isPrepared: h % 3 !== 0, status: h % 3 !== 0 ? "Chart Prepared" : "Chart Not Prepared" },
    passengers
  };
}
var DEMO_FLEET_NUMBERS = Object.keys(TRAINS);
var BASE = { "1A": 4.2, "2A": 2.5, "3A": 1.8, "3E": 1.6, SL: 0.65, CC: 1.4, EC: 2.9, "2S": 0.35 };
function demoFare(number, from, to, cls, quota) {
  const tr = TRAINS[number];
  if (!tr) return null;
  const a = tr.route.find((s) => s.code === from), b = tr.route.find((s) => s.code === to);
  const km = a && b ? Math.max(50, b.km - a.km) : tr.total;
  const base = Math.round(km * (BASE[cls] || 1.5));
  const res = cls === "SL" || cls === "2S" ? 20 : 40, sf = 45, tq = quota === "TQ" ? Math.round(base * 0.3) : 0;
  const gst = cls === "SL" || cls === "2S" ? 0 : Math.round((base + res + sf + tq) * 0.05);
  const total = base + res + sf + tq + gst;
  return {
    trainNumber: number,
    trainName: tr.name,
    distance: String(km),
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    breakdown: { baseFare: String(base), reservationCharge: String(res), superfastCharge: String(sf), otherCharge: "0", tatkalFare: String(tq), goodsServiceTax: String(gst), cateringCharge: "0", dynamicFare: "0", totalFare: String(total) }
  };
}
function demoSeats(number, from, to, date, cls, quota) {
  const tr = TRAINS[number];
  if (!tr) return null;
  const start = Date.parse((date || new Date(Date.now() + IST).toISOString().slice(0, 10)) + "T00:00:00Z");
  const calendar = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(start + i * 864e5).toISOString().slice(0, 10);
    const h = hash(number + cls + quota + d) % 100;
    const ds = d.split("-").reverse().join("-");
    if (h < 45) {
      const n = 3 + h * 7 % 180;
      return { date: d, rawDate: ds, status: `AVAILABLE-${String(n).padStart(4, "0")}`, statusCode: "AVL", isAvailable: true, availableSeats: n };
    }
    if (h < 60) {
      const n = 1 + h % 30;
      return { date: d, rawDate: ds, status: `RAC ${n}`, statusCode: "RAC", isAvailable: false, waitlistNumber: n, waitlistType: "RAC" };
    }
    if (h < 92) {
      const n = 5 + h * 3 % 140;
      return { date: d, rawDate: ds, status: `GNWL${n}/WL${n}`, statusCode: "WL", isAvailable: false, waitlistNumber: n, waitlistType: "GNWL" };
    }
    return { date: d, rawDate: ds, status: "REGRET/WL", statusCode: "REGRET", isAvailable: false };
  });
  return { trainNumber: number, trainName: tr.name, classCode: cls, quotaCode: quota, generatedAt: (/* @__PURE__ */ new Date()).toISOString(), calendar };
}

// src/app.html
var app_default = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1">
<title>RailTrack India \u2014 live train tracker</title>
<meta name="description" content="Watch every Indian train move live on the map. Track by train number or PNR and share a live link.">
<meta name="theme-color" content="#0b1020">
<!--OG-->
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<style>
:root{--bg:#0b1020;--panel:rgba(14,20,40,.92);--panel2:#141c36;--line:rgba(255,255,255,.08);--text:#e8ecf8;--mut:#8b95b5;--acc:#ff7a1a;--acc2:#ffb347;--ok:#22d39a;--warn:#ffc53d;--bad:#ff4d6a;--blue:#4da3ff;--r:16px}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:var(--bg);color:var(--text);font:14px/1.4 Inter,system-ui,sans-serif;overflow:hidden}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer}
#map{position:fixed;inset:0;background:#0a0f1e}
.leaflet-container{background:#0a0f1e;font-family:Inter,sans-serif}
.leaflet-control-attribution{background:rgba(10,15,30,.7)!important;color:#7d87a8!important;font-size:10px}
.leaflet-control-attribution a{color:#9fb0e0!important}
.leaflet-control-zoom{display:none}
/* top bar */
#top{position:fixed;top:calc(10px + env(safe-area-inset-top));left:10px;right:10px;z-index:1000;display:flex;gap:8px;align-items:center;pointer-events:none}
#top>*{pointer-events:auto}
.brand{display:flex;align-items:center;gap:8px;background:var(--panel);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:14px;padding:8px 12px;font-weight:800;letter-spacing:-.2px;white-space:nowrap}
.brand svg{width:22px;height:22px}
.hide-sm{}@media (max-width:600px){.hide-sm{display:none}.brand{padding:8px}}
.brand small{font-weight:600;color:var(--mut)}
#sbox{flex:1;position:relative;max-width:520px}
#q{width:100%;background:var(--panel);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:14px;padding:11px 14px 11px 40px;outline:none;font-size:15px}
#q:focus{border-color:rgba(255,122,26,.6);box-shadow:0 0 0 3px rgba(255,122,26,.15)}
#sbox>svg{z-index:2;position:absolute;left:13px;top:50%;transform:translateY(-50%);width:17px;height:17px;opacity:.6}
#sugg{position:absolute;top:calc(100% + 6px);left:0;right:0;background:var(--panel);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:none;max-height:60vh;overflow-y:auto}
#sugg .it{padding:10px 14px;display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line);cursor:pointer}
#sugg .it:hover,#sugg .it.on{background:rgba(255,122,26,.1)}
#sugg .tag{font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px;background:rgba(77,163,255,.15);color:var(--blue);text-transform:uppercase}
#sugg .tag.t{background:rgba(255,122,26,.15);color:var(--acc)}
#sugg .tag.p{background:rgba(34,211,154,.15);color:var(--ok)}
.mono{font-family:'JetBrains Mono',monospace}
#top .seatsbtn{pointer-events:auto;cursor:pointer;color:#fff;background:linear-gradient(135deg,#ff7a1a,#ff4d4d);border-color:transparent;font-size:12px;letter-spacing:.3px}
.pill{border:1px solid var(--line);background:var(--panel);backdrop-filter:blur(14px);border-radius:12px;padding:8px 10px;font-size:11px;font-weight:800;letter-spacing:.6px;display:flex;align-items:center;gap:6px;white-space:nowrap}
.pill .dot{width:8px;height:8px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 0 rgba(34,211,154,.7);animation:pulse 2s infinite}
.pill.demo .dot{background:var(--warn);animation:none}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(34,211,154,.6)}70%{box-shadow:0 0 0 9px rgba(34,211,154,0)}100%{box-shadow:0 0 0 0 rgba(34,211,154,0)}}
/* map controls */
#ctl{position:fixed;right:10px;top:calc(68px + env(safe-area-inset-top));z-index:900;display:flex;flex-direction:column;gap:8px}
.cb{width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:var(--panel);backdrop-filter:blur(14px);display:grid;place-items:center}
.cb svg{width:19px;height:19px}
.cb.on{border-color:var(--acc);color:var(--acc)}
#stats{position:fixed;left:10px;top:calc(68px + env(safe-area-inset-top));z-index:900;display:flex;gap:6px;flex-wrap:wrap;max-width:60vw}
.chip{background:var(--panel);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:10px;padding:6px 9px;font-size:12px;font-weight:600;display:flex;gap:6px;align-items:center}
.chip b{font-size:14px}
/* panel */
#panel{position:fixed;z-index:950;background:var(--panel);backdrop-filter:blur(18px);border:1px solid var(--line);display:flex;flex-direction:column;transition:height .32s cubic-bezier(.2,.8,.2,1)}
#panel.drag{transition:none}
@media (min-width:900px){#panel{left:10px;top:118px;bottom:10px;width:410px;border-radius:var(--r)}#grab{display:none}}
@media (max-width:899px){#panel{left:0;right:0;bottom:0;height:46vh;border-radius:22px 22px 0 0;padding-bottom:env(safe-area-inset-bottom)}#panel.min{height:calc(30px + env(safe-area-inset-bottom))}#panel.min #tabs,#panel.min #body{visibility:hidden}#panel.max{height:88vh}#stats{top:calc(64px + env(safe-area-inset-top))}}
#grab{padding:10px 0 8px;display:grid;place-items:center;cursor:grab;touch-action:none}
#grab i{width:42px;height:5px;border-radius:3px;background:rgba(255,255,255,.25)}
#tabs{touch-action:pan-x;display:flex;gap:4px;padding:8px 10px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
#tabs button{flex:1;border:0;background:transparent;color:var(--mut);padding:8px 6px;border-radius:10px;font-weight:600;font-size:12.5px;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:58px}
#tabs button svg{width:18px;height:18px}
#tabs button.on{background:rgba(255,122,26,.12);color:var(--acc)}
#body{flex:1;overflow-y:auto;padding:12px;scroll-behavior:smooth}
#body::-webkit-scrollbar{width:6px}#body::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:3px}
.sec{display:none}.sec.on{display:block;animation:fade .25s}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1}}
h3{margin:4px 0 10px;font-size:13px;color:var(--mut);text-transform:uppercase;letter-spacing:.8px}
.card{background:var(--panel2);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:10px}
.row{display:flex;align-items:center;gap:10px}
.grow{flex:1;min-width:0}
.ell{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mut{color:var(--mut)}
.sm{font-size:12px}
.badge{font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;white-space:nowrap}
.b-ok{background:rgba(34,211,154,.14);color:var(--ok)}.b-warn{background:rgba(255,197,61,.14);color:var(--warn)}.b-bad{background:rgba(255,77,106,.15);color:var(--bad)}.b-mut{background:rgba(255,255,255,.07);color:var(--mut)}.b-blue{background:rgba(77,163,255,.15);color:var(--blue)}
.btn{border:1px solid var(--line);background:rgba(255,255,255,.05);border-radius:11px;padding:9px 12px;font-weight:600;display:inline-flex;align-items:center;gap:7px;justify-content:center}
.btn:hover{background:rgba(255,255,255,.09)}
.btn.pri{background:linear-gradient(135deg,var(--acc),#ff5e3a);border:0;color:#fff}
.btn.on{border-color:var(--acc);color:var(--acc)}
.btn svg{width:16px;height:16px}
.btns{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
.btns .btn{flex-direction:column;font-size:11px;padding:8px 4px;gap:4px}
input.f{width:100%;background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:11px;padding:11px 12px;outline:none}
input.f:focus{border-color:rgba(255,122,26,.6)}
.fleet-it{display:flex;gap:10px;align-items:center;padding:10px;border-radius:12px;cursor:pointer;border:1px solid transparent}
.fleet-it:hover{background:rgba(255,255,255,.04);border-color:var(--line)}
.num{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:12px;background:rgba(255,122,26,.14);color:var(--acc);padding:4px 7px;border-radius:8px}
.filters{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px;scrollbar-width:none}
.filters button{border:1px solid var(--line);background:transparent;border-radius:999px;padding:6px 11px;font-size:12px;font-weight:600;color:var(--mut);white-space:nowrap}
.filters button.on{background:var(--text);color:var(--bg);border-color:var(--text)}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.kpi{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px}
.kpi b{display:block;font-size:20px;font-weight:800;letter-spacing:-.5px}
.kpi span{font-size:11px;color:var(--mut)}
/* train detail */
.th h2{margin:0;font-size:18px;letter-spacing:-.3px;line-height:1.2}
.big{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.big div{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px}
.big b{display:block;font-size:19px;font-weight:800;letter-spacing:-.4px}
.big span{font-size:11px;color:var(--mut)}
.prog{position:relative;height:30px;margin:6px 4px 2px}
.prog .bar{position:absolute;left:0;right:0;top:13px;height:4px;border-radius:2px;background:rgba(255,255,255,.1)}
.prog .fill{position:absolute;left:0;top:13px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--acc2),var(--acc));transition:width 1s}
.prog .eng{position:absolute;top:2px;width:26px;height:26px;margin-left:-13px;transition:left 1s;filter:drop-shadow(0 0 6px rgba(255,122,26,.8))}
.now-box{background:linear-gradient(135deg,rgba(255,122,26,.14),rgba(255,122,26,.03));border:1px solid rgba(255,122,26,.3);border-radius:14px;padding:12px;margin-bottom:10px}
.tl{position:relative;margin:6px 0 0 6px}
.st{position:relative;display:grid;grid-template-columns:22px 1fr auto;gap:8px;padding:7px 0;cursor:pointer}
.st .rail{position:absolute;left:10px;top:0;bottom:0;width:2px;background:rgba(255,255,255,.12)}
.st.done .rail{background:var(--acc)}
.st:first-child .rail{top:50%}.st:last-child .rail{bottom:50%}
.st .dt{position:relative;z-index:1;width:12px;height:12px;border-radius:50%;margin:4px 0 0 5px;background:var(--panel2);border:2px solid rgba(255,255,255,.3)}
.st.done .dt{background:var(--acc);border-color:var(--acc)}
.st.here .dt{background:#fff;border-color:var(--acc);box-shadow:0 0 0 5px rgba(255,122,26,.25)}
.st.mine .dt{border-color:var(--ok)}
.st .tm{text-align:right;font-family:'JetBrains Mono',monospace;font-size:12px}
.st .tm s{color:var(--mut);text-decoration:none;font-size:11px;display:block}
.st .nm{font-weight:600}
.st.done .nm{color:var(--mut)}
.mover{position:relative;display:grid;grid-template-columns:22px 1fr;gap:8px;padding:6px 0}
.mover .rail{position:absolute;left:10px;top:0;bottom:0;width:2px;background:linear-gradient(var(--acc),rgba(255,255,255,.12))}
.mover .ic{z-index:1;width:22px;height:22px;border-radius:50%;background:var(--acc);display:grid;place-items:center;box-shadow:0 0 14px rgba(255,122,26,.7);animation:bob 1.4s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(3px)}}
.mover .ic svg{width:13px;height:13px}
.mover .tx{font-size:12px;color:var(--acc2);font-weight:600;padding-top:3px}
/* markers */
.tm-wrap{position:relative}
.tmk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}
.tmk .ring{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:currentColor;opacity:.25;animation:ring 2.2s infinite}
@keyframes ring{0%{transform:scale(.6);opacity:.45}100%{transform:scale(1.9);opacity:0}}
.tmk .arr{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;transition:transform .3s linear}
.tmk .lbl{position:absolute;left:16px;top:-9px;font:700 10px 'JetBrains Mono',monospace;background:rgba(10,15,30,.85);border:1px solid rgba(255,255,255,.12);border-radius:6px;padding:2px 5px;white-space:nowrap;color:#fff;pointer-events:none}
.hide-lbl .tmk .lbl{display:none}
.tmk.sel .arr{width:34px;height:34px;margin:-17px 0 0 -17px;filter:drop-shadow(0 0 8px currentColor)}
.tmk.sel .ring{width:44px;height:44px;margin:-22px 0 0 -22px}
.tmk.sel .lbl{display:block!important;font-size:12px;left:24px;top:-11px;border-color:currentColor}
.c-ok{color:var(--ok)}.c-warn{color:var(--warn)}.c-bad{color:var(--bad)}.c-mut{color:#9aa4c4}
.stn-lbl{font:600 11px Inter;color:#dfe6ff;background:rgba(10,15,30,.75);padding:2px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.1);white-space:nowrap}
.leaflet-tooltip.stn-tt{background:rgba(10,15,30,.85);border:1px solid rgba(255,255,255,.12);color:#fff;font:600 11px Inter;border-radius:7px;box-shadow:none;padding:3px 7px}
.leaflet-tooltip.stn-tt:before{display:none}
/* pnr */
.pass{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}
.coaches{display:flex;gap:3px;margin:8px 0;overflow-x:auto;padding:4px 0}
.coaches i{flex:0 0 auto;width:22px;height:14px;border-radius:3px;background:rgba(255,255,255,.1);font-style:normal;font-size:8px;display:grid;place-items:center;color:var(--mut)}
.coaches i.eng{background:var(--blue);width:28px;color:#fff}
.coaches i.me{background:var(--ok);color:#06281c;font-weight:800;box-shadow:0 0 10px rgba(34,211,154,.6)}
/* seats */
.cls{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}
.cls button{border:1px solid var(--line);background:rgba(255,255,255,.04);border-radius:10px;padding:7px 11px;font-weight:700;font-size:13px;color:var(--mut)}
.cls button.on{background:var(--acc);border-color:var(--acc);color:#fff}
.cal{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:10px 0}
.cal div{border-radius:10px;padding:8px 9px;border:1px solid var(--line);cursor:pointer}
.cal div.on{outline:2px solid var(--acc)}
.cal b{display:block;font-size:12px;color:var(--mut);font-weight:600}
.cal span{font-weight:800;font-size:13px}
.cal .av{background:rgba(34,211,154,.10)}.cal .av span{color:var(--ok)}
.cal .rac{background:rgba(255,197,61,.10)}.cal .rac span{color:var(--warn)}
.cal .wl{background:rgba(255,77,106,.10)}.cal .wl span{color:var(--bad)}
.cal .no{background:rgba(255,255,255,.04)}.cal .no span{color:var(--mut)}
.fare{display:flex;justify-content:space-between;align-items:center;background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px}
.fare b{font-size:22px}
.lbl2{font-size:12px;color:var(--mut);margin-top:8px;display:block}
/* modal & toast */
#modal{position:fixed;inset:0;z-index:2000;background:rgba(3,6,15,.6);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:16px}
#modal.on{display:flex}
#modal .box{background:#121a33;border:1px solid var(--line);border-radius:18px;padding:18px;width:100%;max-width:400px;max-height:88vh;overflow:auto;animation:pop .25s}
@keyframes pop{from{transform:scale(.95);opacity:0}}
#qr{background:#fff;padding:10px;border-radius:12px;width:max-content;margin:12px auto}
#toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translate(-50%,40px);opacity:0;z-index:3000;background:#1c2648;border:1px solid var(--line);padding:10px 16px;border-radius:12px;font-weight:600;transition:.3s;pointer-events:none;max-width:90vw}
#toast.on{transform:translate(-50%,0);opacity:1}
@media (max-width:899px){#toast{bottom:calc(var(--ph,46vh) + 12px)}}
.empty{text-align:center;color:var(--mut);padding:24px 10px}
.empty svg{width:42px;height:42px;opacity:.5;margin-bottom:6px}
.skel{height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(255,255,255,.05),rgba(255,255,255,.12),rgba(255,255,255,.05));background-size:200% 100%;animation:sk 1.2s infinite;margin:8px 0}
@keyframes sk{to{background-position:-200% 0}}
#splash{position:fixed;inset:0;z-index:5000;background:radial-gradient(circle at 50% 40%,#1b2550,#0b1020 70%);display:grid;place-items:center;transition:opacity .6s}
#splash.out{opacity:0;pointer-events:none}
#splash svg{width:min(320px,70vw)}
#splash .trk{stroke-dasharray:600;stroke-dashoffset:600;animation:draw 1.3s .1s cubic-bezier(.6,.1,.2,1) forwards}
#splash .tr{offset-path:path('M20 120 C 80 40, 160 160, 300 70');animation:ride 1.3s .1s cubic-bezier(.6,.1,.2,1) forwards;offset-distance:0%}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes ride{to{offset-distance:100%}}
#splash h1{text-align:center;margin:6px 0 0;font-size:26px;letter-spacing:-.6px;opacity:0;animation:fade .5s .9s forwards}
#splash p{text-align:center;color:var(--mut);margin:4px 0;opacity:0;animation:fade .5s 1.1s forwards}
.switch{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-top:1px solid var(--line)}
select.f{width:100%;background:#0f1630;border:1px solid var(--line);border-radius:11px;padding:10px}
.replay-bar{position:fixed;left:50%;transform:translateX(-50%);top:calc(70px + env(safe-area-inset-top));z-index:1200;background:var(--panel);border:1px solid rgba(255,122,26,.4);border-radius:14px;padding:8px 14px;display:none;gap:12px;align-items:center;font-weight:700}
.replay-bar.on{display:flex}.replay-bar span{white-space:nowrap}
</style>
</head>
<body>
<div id="splash"><div>
  <svg viewBox="0 0 320 180"><path class="trk" d="M20 120 C 80 40, 160 160, 300 70" fill="none" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round"/>
  <path d="M20 120 C 80 40, 160 160, 300 70" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14" stroke-linecap="round"/>
  <g class="tr"><circle r="11" fill="#fff"/><circle r="17" fill="none" stroke="#ff7a1a" stroke-width="3" opacity=".6"/></g></svg>
  <h1>RailTrack <span style="color:var(--acc)">India</span></h1><p>Every train, live on the map</p></div></div>

<div id="map"></div>

<div id="top">
  <div class="brand"><svg viewBox="0 0 24 24" fill="none"><rect x="5" y="2" width="14" height="15" rx="4" fill="#ff7a1a"/><rect x="7.5" y="5" width="9" height="5" rx="1.5" fill="#0b1020"/><circle cx="9" cy="13.5" r="1.3" fill="#fff"/><circle cx="15" cy="13.5" r="1.3" fill="#fff"/><path d="M8 20l-2 2M16 20l2 2" stroke="#ff7a1a" stroke-width="2" stroke-linecap="round"/></svg><span class="hide-sm">RailTrack</span></div>
  <div id="sbox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    <input id="q" placeholder="Train, station or PNR" autocomplete="off" inputmode="search">
    <div id="sugg"></div></div>
  <button id="bSeats" class="pill seatsbtn" title="Check seat availability and book on IRCTC">\u{1F3AB} <span>Seats</span></button>
  <div id="mode" class="pill demo" title=""><span class="dot"></span><span id="modeTxt">\u2026</span></div>
</div>

<div id="stats"></div>

<div id="ctl">
  <button class="cb" id="bLayers" title="Map style"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg></button>
  <button class="cb" id="bRail" title="Show railway lines"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3L6 21M16 3l2 18M7 8h10M6.5 13h11M6 18h12"/></svg></button>
  <button class="cb" id="bFollow" title="Follow selected train"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button>
  <button class="cb" id="bMe" title="My location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l7 19-7-4-7 4 7-19z"/></svg></button>
  <button class="cb" id="bIndia" title="Show all of India"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
</div>
<div class="replay-bar" id="replayBar"><span>\u25B6 Replaying journey</span><span class="mono" id="replayClock"></span><button class="btn" id="replayStop">Stop</button></div>

<div id="panel">
  <div id="grab"><i></i></div>
  <div id="tabs">
    <button data-t="live" class="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>Live map</button>
    <button data-t="train"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M8 20l-2 2M16 20l2 2M5 10h14"/></svg>Train</button>
    <button data-t="pnr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7a2 2 0 012-2h14a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 000-4V7z"/><path d="M14 5v14" stroke-dasharray="2 2"/></svg>PNR</button>
    <button data-t="station"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/></svg>Station</button>
    <button data-t="saved"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 17l-5.5 3 1-6.2L3 9.4l6.2-.9L12 3l2.8 5.5 6.2.9-4.5 4.4 1 6.2z"/></svg>Saved</button>
  </div>
  <div id="body">
    <section class="sec on" id="s-live"></section>
    <section class="sec" id="s-train"><div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M8 20l-2 2M16 20l2 2M5 10h14"/></svg><div>Search a train number, tap a train on the map, or look up your PNR.</div></div></section>
    <section class="sec" id="s-seats">
      <h3>Check seats &amp; book on IRCTC</h3>
      <div class="row"><input class="f mono" id="seTrain" inputmode="search" autocomplete="off" placeholder="Train number or name, e.g. 12951"><button class="btn pri" id="seLoad">Next</button></div>
      <div id="seSugg"></div>
      <div class="sm mut" style="margin:8px 2px 12px">Pick the train, then your stations, date and class. You book and pay on the official IRCTC site.</div>
      <div id="seForm"></div>
    </section>
    <section class="sec" id="s-pnr">
      <h3>Find your train from your ticket</h3>
      <div class="row"><input class="f mono" id="pnrIn" maxlength="10" inputmode="numeric" placeholder="10-digit PNR"><button class="btn pri" id="pnrGo">Check</button></div>
      <div class="sm mut" style="margin:8px 2px 12px">Your PNR stays on this phone. Shared links never include it.</div>
      <div id="pnrOut"></div>
    </section>
    <section class="sec" id="s-station">
      <h3>Live station board</h3>
      <div class="row"><input class="f" id="stIn" placeholder="Station code or name (e.g. NDLS)"><button class="btn pri" id="stGo">Show</button></div>
      <div id="stOut" style="margin-top:12px"></div>
      <h3 style="margin-top:18px">Trains between stations</h3>
      <div class="row"><input class="f" id="btFrom" placeholder="From (BCT)"><input class="f" id="btTo" placeholder="To (NDLS)"><button class="btn" id="btGo">Find</button></div>
      <div id="btOut" style="margin-top:12px"></div>
    </section>
    <section class="sec" id="s-saved"></section>
  </div>
</div>

<div id="modal"><div class="box" id="mbox"></div></div>
<div id="toast"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"><\/script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>
<script>
'use strict';
/* ============ utilities ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('rt_' + k)) ?? d; } catch (_) { return d; } }, set: (k, v) => { try { localStorage.setItem('rt_' + k, JSON.stringify(v)); } catch (_) {} } };
const toRad = (d) => d * Math.PI / 180, toDeg = (r) => r * 180 / Math.PI;
function hav(a, b) { const dLat = toRad(b[0] - a[0]), dLng = toRad(b[1] - a[1]); const x = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); }
function bearing(a, b) { const y = Math.sin(toRad(b[1] - a[1])) * Math.cos(toRad(b[0])); const x = Math.cos(toRad(a[0])) * Math.sin(toRad(b[0])) - Math.sin(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.cos(toRad(b[1] - a[1])); return (toDeg(Math.atan2(y, x)) + 360) % 360; }
const delayCls = (d) => d == null ? 'mut' : d <= 5 ? 'ok' : d <= 30 ? 'warn' : 'bad';
const delayTxt = (d) => d == null ? '\u2014' : d <= 0 ? 'On time' : d < 60 ? \`\${d} min late\` : \`\${Math.floor(d / 60)}h \${d % 60}m late\`;
const fmtMin = (m) => m == null || !isFinite(m) ? '\u2014' : m < 1 ? 'now' : m < 60 ? \`\${Math.round(m)} min\` : \`\${Math.floor(m / 60)}h \${Math.round(m % 60)}m\`;
let toastT; function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }
const IST_OFF = 330 * 60000;
const istHM = (d = new Date()) => new Date(d.getTime() + IST_OFF).toISOString().slice(11, 16);
// absolute time from start date + "HH:MM" + day number (1-based), in IST
function toDate(v, startDate, day) { if (!v) return null; if (String(v).includes('T')) { const d = new Date(v); return isNaN(d) ? null : d; } return istAt(startDate, v, day); }
const hmOf = (v) => !v ? '' : String(v).includes('T') ? istHM(new Date(v)) : String(v).slice(0, 5);
function schedKm(sched, t) { // railway km where the timetable says the train is at time t (ms)
  if (!sched?.length) return null;
  if (t <= (sched[0][2] ?? sched[0][1])) return sched[0][0];
  for (let i = 0; i < sched.length; i++) {
    const [km, a, d] = sched[i];
    if (a != null && d != null && t >= a && t <= d) return km;
    const n = sched[i + 1]; if (!n) break;
    const t0 = d ?? a, t1 = n[1] ?? n[2];
    if (t0 != null && t1 != null && t >= t0 && t <= t1) return km + (n[0] - km) * ((t - t0) / ((t1 - t0) || 1));
  }
  return sched.at(-1)[0];
}
function istAt(startDate, hm, day) { if (!hm || !startDate) return null; const [h, m] = hm.split(':').map(Number); return new Date(Date.parse(startDate + 'T00:00:00Z') - IST_OFF + ((day || 1) - 1) * 864e5 + (h * 60 + m) * 6e4); }
const ago = (t) => { const s = Math.round((Date.now() - t) / 1000); return s < 60 ? \`\${s}s ago\` : \`\${Math.round(s / 60)} min ago\`; };
const ICON = {
  train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M8 20l-2 2M16 20l2 2M5 10h14"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 17l-5.5 3 1-6.2L3 9.4l6.2-.9L12 3l2.8 5.5 6.2.9-4.5 4.4 1 6.2z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
  arrow: (c) => \`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="\${c}" opacity=".18"/><path d="M12 3.5l6 14-6-3.6-6 3.6z" fill="\${c}" stroke="#0b1020" stroke-width="1.2" stroke-linejoin="round"/></svg>\`,
};
const COLORS = { ok: '#22d39a', warn: '#ffc53d', bad: '#ff4d6a', mut: '#9aa4c4' };

/* ============ API ============ */
let MODE = 'demo';
async function api(path) {
  const r = await fetch('/api/' + path, { cache: 'no-store' });
  let j; try { j = await r.json(); } catch (_) { throw new Error('Network problem \u2014 check your connection.'); }
  if (j.mode && j.mode !== MODE) setMode(j.mode);
  if (j.busy && Date.now() - (api.busyAt || 0) > 120000) { api.busyAt = Date.now(); toast(j.success ? (j.mode === 'demo' ? 'Very busy right now \u2014 showing simulated positions for a few minutes.' : 'Very busy right now \u2014 showing the last saved update.') : 'Very busy right now \u2014 please try again in a few minutes.', 5000); }
  if (!j.success) { const m = j.error?.message || 'Something went wrong'; const e = new Error(r.status === 429 ? 'Live data limit reached for now (RailRadar quota). Try again later.' : m); e.status = r.status; throw e; }
  return j.data;
}
function setMode(m) {
  MODE = m; const p = $('#mode'); p.classList.toggle('demo', m !== 'live');
  $('#modeTxt').textContent = m === 'live' ? 'LIVE' : 'DEMO';
  p.title = m === 'live' ? 'Live data from RailRadar' : 'Demo mode: simulated trains. Add the RAILRADAR_KEY secret for live data.';
}
$('#mode').onclick = () => toast(MODE === 'live' ? 'Live: positions come from RailRadar (GPS shared by passengers + NTES).' : 'Demo mode: realistic simulated trains. Live data switches on once the RailRadar key is added.', 4200);

/* normalizers: tolerate small differences in RailRadar shapes */
const num = (v) => v == null || v === '' ? null : +v;
function normLive(d) {
  const t = d.train || {}; const cl = d.currentLocation || d.liveData?.currentLocation || {};
  const route = (d.route || d.liveData?.route || []).map((r, i) => ({
    seq: r.sequence ?? i + 1, code: r.stationCode || r.code, name: r.stationName || r.name || r.stationCode,
    isHalt: r.isHalt !== false, status: (r.status || '').toLowerCase(),
    arr: r.scheduledArrival ?? r.arrival ?? null, dep: r.scheduledDeparture ?? r.departure ?? null,
    arrDay: r.arrivalDay ?? r.day ?? null, depDay: r.departureDay ?? r.day ?? null,
    aArr: r.actualArrival ?? r.expectedArrival ?? null, aDep: r.actualDeparture ?? r.expectedDeparture ?? null,
    delay: num(r.delayArrival ?? r.delayDeparture ?? r.delayMinutes), platform: r.platform ?? null,
    km: num(r.distance ?? r.distanceFromOriginKm), lat: num(r.lat ?? r.latitude), lng: num(r.lng ?? r.lon ?? r.longitude),
  }));
  return {
    number: String(d.trainNumber || t.number || ''), name: d.trainName || t.name || '', type: t.type || t.category || '',
    startDate: d.startDate || d.journeyDate || d.liveData?.journeyDate || null, updated: d.lastUpdatedAt || d.liveData?.lastUpdatedAt || null,
    status: String(d.status || cl.status || '').toLowerCase(), isLive: !!d.isLive,
    delay: num(d.delayMinutes ?? d.overallDelayMinutes ?? cl.delayMinutes) ?? 0,
    cur: { code: cl.stationCode, name: cl.stationName || cl.stationCode, seq: cl.sequence, status: String(cl.status || '').toLowerCase(), km: num(cl.distanceFromOriginKm), fromLast: num(cl.distanceFromLastStationKm), speed: Math.round(num(cl.speedKmh) ?? 0), progress: num(cl.segmentProgress), bearing: num(cl.bearingDegrees), lat: num(cl.coordinates?.lat ?? cl.lat), lng: num(cl.coordinates?.lng ?? cl.lng) },
    next: d.nextHalt || null, prev: d.previousHalt || null,
    src: t.source, dst: t.destination, distance: num(t.distance) ?? route.at(-1)?.km, avgSpeed: t.avgSpeed, maxSpeed: t.maxSpeed,
    route, exceptions: d.exceptions || [], tracking: d.trackingMode, coaches: t.coachPosition || (d.route || [])[0]?.coachPosition || '',
  };
}
function liveSched(lv) {
  return lv.route.filter((r, i) => r.km != null && (r.isHalt || i === 0 || i === lv.route.length - 1))
    .map((r) => [r.km, toDate(r.arr, lv.startDate, r.arrDay)?.getTime() ?? null, toDate(r.dep, lv.startDate, r.depDay)?.getTime() ?? null]);
}
function normRoute(d) {
  let line = null;
  const g = d?.geojson?.geometry || d?.geometry || d?.geojson;
  if (g?.coordinates?.length) line = (g.type === 'MultiLineString' ? g.coordinates.flat() : g.coordinates).map(([lng, lat]) => [lat, lng]);
  else if (Array.isArray(d?.coordinates)) line = d.coordinates;
  const stops = (d?.stops || []).map((s) => ({ code: s.code || s.stationCode, name: s.name || s.stationName, lat: num(s.lat), lng: num(s.lng) })).filter((s) => s.lat != null);
  return { line, stops };
}

/* ============ Track: distance-along-route -> map point ============ */
class Track {
  constructor(line, stops) { // line [[lat,lng]], stops [{km, lat, lng}]
    this.pts = line && line.length > 1 ? line : stops.map((s) => [s.lat, s.lng]);
    this.cum = [0];
    for (let i = 1; i < this.pts.length; i++) this.cum.push(this.cum[i - 1] + hav(this.pts[i - 1], this.pts[i]));
    this.len = this.cum.at(-1) || 1;
    // anchor each stop's railway km to a geometry position so motion matches real distances
    this.anch = [];
    let from = 0;
    for (const s of stops) {
      if (s.km == null || s.lat == null) continue;
      let best = from, bd = Infinity;
      for (let i = from; i < this.pts.length; i++) { const dd = Math.abs(this.pts[i][0] - s.lat) + Math.abs(this.pts[i][1] - s.lng); if (dd < bd) { bd = dd; best = i; } if (dd > bd + 3) break; }
      this.anch.push([s.km, this.cum[best]]); from = best;
    }
    this.total = this.anch.length ? this.anch.at(-1)[0] : this.len;
  }
  g(km) { // railway km -> geometry km
    const a = this.anch;
    if (a.length < 2) return km / (this.total || 1) * this.len;
    if (km <= a[0][0]) return a[0][1];
    for (let i = 1; i < a.length; i++) if (km <= a[i][0]) { const f = (km - a[i - 1][0]) / ((a[i][0] - a[i - 1][0]) || 1); return a[i - 1][1] + f * (a[i][1] - a[i - 1][1]); }
    return a.at(-1)[1];
  }
  at(km) {
    const gk = Math.max(0, Math.min(this.len, this.g(km)));
    let lo = 0, hi = this.cum.length - 1;
    while (lo < hi - 1) { const m = (lo + hi) >> 1; if (this.cum[m] <= gk) lo = m; else hi = m; }
    const a = this.pts[lo], b = this.pts[hi] || a, seg = (this.cum[hi] - this.cum[lo]) || 1, f = (gk - this.cum[lo]) / seg;
    return { ll: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], brg: bearing(a, b), idx: lo, gk };
  }
  slice(km) { const p = this.at(km); return [...this.pts.slice(0, p.idx + 1), p.ll]; }
}

/* ============ map ============ */
const map = L.map('map', { zoomControl: false, worldCopyJump: false, preferCanvas: false, attributionControl: true }).setView([22.6, 79.4], 5);
const LAYERS = [
  ['Dark', L.layerGroup([L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, maxNativeZoom: 16, attribution: 'Map &copy; Esri' }), L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, maxNativeZoom: 16, opacity: .9 })])],
  ['Light', L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Map &copy; Esri' })],
  ['Satellite', L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 18, attribution: 'Imagery &copy; Esri' })],
];
let layerI = LS.get('layer', 0) % LAYERS.length; LAYERS[layerI][1].addTo(map);
const railLayer = L.tileLayer('https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png', { subdomains: 'abc', maxZoom: 19, opacity: .55, attribution: 'Rail &copy; OpenRailwayMap' });
if (LS.get('rail', false)) { railLayer.addTo(map); $('#bRail').classList.add('on'); }
$('#bLayers').onclick = () => { map.removeLayer(LAYERS[layerI][1]); layerI = (layerI + 1) % LAYERS.length; LAYERS[layerI][1].addTo(map); railLayer.bringToFront(); LS.set('layer', layerI); toast(LAYERS[layerI][0] + ' map'); };
$('#bRail').onclick = () => { const on = !map.hasLayer(railLayer); on ? railLayer.addTo(map) : map.removeLayer(railLayer); $('#bRail').classList.toggle('on', on); LS.set('rail', on); toast(on ? 'Railway lines on' : 'Railway lines off'); };
$('#bIndia').onclick = () => { follow = false; $('#bFollow').classList.remove('on'); map.flyTo([22.6, 79.4], 5, { duration: 1.2 }); };
$('#bMe').onclick = () => {
  if (!navigator.geolocation) return toast('Location not available on this device');
  navigator.geolocation.getCurrentPosition((p) => {
    const ll = [p.coords.latitude, p.coords.longitude];
    if (!window._me) window._me = L.circleMarker(ll, { radius: 8, color: '#fff', weight: 3, fillColor: '#4da3ff', fillOpacity: 1 }).addTo(map); else window._me.setLatLng(ll);
    map.flyTo(ll, 11);
    nearestTrains(ll);
  }, () => toast('Location permission was not given'), { enableHighAccuracy: true, timeout: 10000 });
};
let follow = false;
$('#bFollow').onclick = () => { follow = !follow; $('#bFollow').classList.toggle('on', follow); if (follow && sel) map.flyTo(sel.disp, Math.max(map.getZoom(), 9)); toast(follow ? 'Following the train' : 'Free map'); };
map.on('dragstart', () => { if (follow) { follow = false; $('#bFollow').classList.remove('on'); } });
map.on('zoomend', () => document.body.classList.toggle('hide-lbl', map.getZoom() < 6));
document.body.classList.toggle('hide-lbl', true);

/* ============ animated trains ============ */
const fleet = new Map(); // number -> T
let fleetData = [], fleetFilter = 'all', fleetAt = 0;
function makeIcon(t, selected) {
  const c = delayCls(t.delay);
  return L.divIcon({ className: 'tm-wrap', iconSize: [0, 0], html: \`<div class="tmk c-\${c}\${selected ? ' sel' : ''}"><div class="ring"></div><div class="arr">\${ICON.arrow(COLORS[c])}</div><span class="lbl">\${esc(t.number)}</span></div>\` });
}
class T {
  constructor(o) { Object.assign(this, o); this.disp = null; this.shown = o.km; this.fixAt = performance.now(); this.brg = 0; }
  update(o) { const jump = Math.abs((o.km ?? 0) - this.targetKm()) > 60; Object.assign(this, o); this.fixAt = performance.now(); if (jump) this.shown = o.km; if (this.marker) this.marker.setIcon(makeIcon(this, this === sel)); }
  targetKm(now = performance.now()) {
    const age = (now - this.fixAt) / 1000;
    if (this.sched && age > 90 && !/complet|not.?start|cancel/.test(this.status || '')) {
      const k = schedKm(this.sched, Date.now() - (this.delay || 0) * 6e4);
      if (k != null) return Math.min(this.track.total, Math.max(this.km, k));
    }
    if (!/run|depart/.test(this.status || '') || !this.speed) return this.km;
    const dt = Math.min(20 * 60, (now - this.fixAt) / 1000); // dead-reckon up to 20 min
    let k = this.km + this.speed * dt / 3600;
    if (this.nextKm != null) k = Math.min(k, this.nextKm);
    return Math.min(k, this.track.total);
  }
  frame(now, dt) {
    const tgt = this.replayKm != null ? this.replayKm : this.targetKm(now);
    this.shown += (tgt - this.shown) * Math.min(1, dt * (this.replayKm != null ? 12 : 2.2));
    const p = this.track.at(this.shown); this.disp = p.ll;
    let d = p.brg - this.brg; d = ((d + 540) % 360) - 180; this.brg = (this.brg + d * Math.min(1, dt * 4) + 360) % 360;
    if (this.marker) { this.marker.setLatLng(p.ll); const a = this.marker.getElement()?.querySelector('.arr'); if (a) a.style.transform = \`rotate(\${this.brg}deg)\`; }
  }
}
function upsertFleetTrain(f) {
  const stops = (f.stops || []).map(([lat, lng, km]) => ({ lat, lng, km }));
  if (!stops.length && !f.geo) return;
  let t = fleet.get(f.number);
  const nextKm = stops.find((s) => s.km != null && s.km > (f.km ?? 0) + 0.2)?.km;
  const o = { number: f.number, name: f.name, type: f.type, delay: f.delay, speed: f.speed, km: f.km ?? 0, status: f.status, cur: f.cur, next: f.next, from: f.from, to: f.to, startDate: f.startDate, nextKm, sched: f.sched || null };
  if (!t) {
    t = new T({ ...o, track: new Track(f.geo, stops) });
    t.marker = L.marker(t.track.at(t.km).ll, { icon: makeIcon(t), zIndexOffset: 100 }).addTo(map).on('click', () => openTrain(t.number, t.startDate));
    fleet.set(f.number, t);
  } else t.update(o);
}
/* ============ every train in India (canvas) ============ */
let allTrains = [], allAt = 0, allMode = false;
function typeCls(t) { const s = (t[1] + ' ' + t[2]).toLowerCase(); return /rajdhani|shatabdi|vande|duronto|tejas|humsafar|garib/.test(s) ? 'p' : /memu|demu|emu|pass|local|suburban/.test(s) ? 'l' : /cargo|parcel|goods|freight/.test(s) ? 'g' : 'e'; }
const ALLCOL = { p: '#ff7a1a', e: '#4da3ff', l: '#9aa6b8', g: '#b48cff' };
function allPos(t, now = Date.now()) {
  const f = Math.min(0.97, t[11] + Math.max(0, (now - allAt) / 6e4) * t[12]);
  return [t[5] + (t[9] - t[5]) * f, t[6] + (t[10] - t[6]) * f];
}
const AllLayer = L.Layer.extend({
  onAdd(m) { this._c = L.DomUtil.create('canvas', 'all-trains'); this._c.style.pointerEvents = 'none'; m.getPane('overlayPane').appendChild(this._c); m.on('move resize viewreset zoomend', this._reset, this); m.on('zoomstart', this._hide, this); this._reset(); },
  onRemove(m) { this._c.remove(); m.off('move resize viewreset zoomend', this._reset, this); m.off('zoomstart', this._hide, this); },
  _hide() { this._c.style.visibility = 'hidden'; },
  _reset() { const m = this._map, sz = m.getSize(), r = window.devicePixelRatio || 1; L.DomUtil.setPosition(this._c, m.containerPointToLayerPoint([0, 0])); if (this._c.width !== sz.x * r || this._c.height !== sz.y * r) { this._c.width = sz.x * r; this._c.height = sz.y * r; this._c.style.width = sz.x + 'px'; this._c.style.height = sz.y + 'px'; } this._c.style.visibility = ''; this.draw(); },
  draw() {
    if (!this._map || !this._c) return;
    const m = this._map, c = this._c.getContext('2d'), r = window.devicePixelRatio || 1, sz = m.getSize(), z = m.getZoom(), now = Date.now();
    c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, sz.x, sz.y);
    const rad = z < 5 ? 1.8 : z < 7 ? 2.6 : z < 9 ? 4 : 5.5, arrow = z >= 7, lbl = z >= 10, hide = new Set(fleet.keys()); let cs = null; try { cs = sel; } catch (_) {} if (cs) hide.add(cs.number);
    const pts = []; c.lineWidth = 1;
    for (const t of allTrains) {
      if (hide.has(t[0]) || (allFilter !== 'all' && !allMatch(t))) continue;
      const ll = allPos(t, now), p = m.latLngToContainerPoint(ll);
      if (p.x < -10 || p.y < -10 || p.x > sz.x + 10 || p.y > sz.y + 10) continue;
      pts.push([p.x, p.y, t]); c.fillStyle = ALLCOL[typeCls(t)];
      if (arrow && (t[5] !== t[9] || t[6] !== t[10])) {
        const a = Math.atan2(t[9] - t[5], (t[10] - t[6]) * Math.cos(t[5] * Math.PI / 180));
        c.save(); c.translate(p.x, p.y); c.rotate(-a); c.beginPath(); c.moveTo(rad * 1.6, 0); c.lineTo(-rad, rad); c.lineTo(-rad * .5, 0); c.lineTo(-rad, -rad); c.closePath(); c.fill(); c.restore();
      } else { c.beginPath(); c.arc(p.x, p.y, rad, 0, 6.2832); c.fill(); }
      if (lbl) { c.font = '600 10px Inter,system-ui'; c.fillStyle = '#e8eefc'; c.fillText(t[0], p.x + rad + 3, p.y + 3); }
    }
    this.pts = pts;
  },
  hit(cp) { let best = null, bd = 196; for (const [x, y, t] of this.pts || []) { const d = (x - cp.x) ** 2 + (y - cp.y) ** 2; if (d < bd) { bd = d; best = t; } } return best; },
});
const allLayer = new AllLayer().addTo(map);
setInterval(() => { if (!document.hidden && allTrains.length) allLayer.draw(); }, 1000);
map.on('click', (e) => { const t = allLayer.hit(e.containerPoint); if (t) openTrain(t[0]); });
let allFilter = 'all', allQuery = '';
function allMatch(t) { const s = (t[1] + ' ' + t[2]).toLowerCase(); return allFilter === 'Express' ? typeCls(t) === 'e' : allFilter === 'Local' ? typeCls(t) === 'l' : s.includes(allFilter.toLowerCase()); }
async function loadAll() {
  const d = await api('all');
  if (MODE !== 'live' || !d.trains?.length) return false;
  allTrains = d.trains; allAt = d.at; fleetAt = Date.now(); allMode = true;
  for (const [n, t] of fleet) if (t !== sel) { map.removeLayer(t.marker); fleet.delete(n); }
  fleetData = []; allLayer.draw(); renderAll(); return true;
}
function renderAll() {
  const total = allTrains.length;
  $('#stats').innerHTML = \`<div class="chip"><span class="pill-dot" style="width:7px;height:7px;border-radius:50%;background:var(--ok)"></span><b>\${total.toLocaleString('en-IN')}</b> trains running</div>\`;
  const types = ['all', 'Rajdhani', 'Shatabdi', 'Vande Bharat', 'Express', 'Local'];
  const q = allQuery.trim().toLowerCase();
  const list = allTrains.filter((t) => (allFilter === 'all' || allMatch(t)) && (!q || t[0].includes(q) || t[1].toLowerCase().includes(q) || t[4].toLowerCase().includes(q) || t[8].toLowerCase().includes(q)));
  $('#s-live').innerHTML = \`
    <div class="kpis"><div class="kpi"><b>\${total.toLocaleString('en-IN')}</b><span>trains running now</span></div><div class="kpi"><b>\${allTrains.filter((t) => typeCls(t) === 'p').length}</b><span>premium</span></div><div class="kpi"><b>\${allTrains.filter((t) => typeCls(t) === 'e').length}</b><span>express</span></div></div>
    <input class="f" id="allQ" placeholder="Filter: train, number or station" value="\${esc(allQuery)}" style="margin-bottom:8px">
    <div class="filters">\${types.map((t) => \`<button data-f="\${t}" class="\${allFilter === t ? 'on' : ''}">\${t === 'all' ? 'All' : t}</button>\`).join('')}</div>
    <div class="sm mut" style="margin:6px 4px">Colours: <b style="color:\${ALLCOL.p}">\u25CF</b> Rajdhani/Shatabdi/Vande Bharat \xB7 <b style="color:\${ALLCOL.e}">\u25CF</b> Express \xB7 <b style="color:\${ALLCOL.l}">\u25CF</b> Local/passenger \xB7 <b style="color:\${ALLCOL.g}">\u25CF</b> Parcel. Tap any train on the map.</div>
    \${list.slice(0, 120).map((t) => \`<div class="fleet-it" data-n="\${esc(t[0])}"><span class="num">\${esc(t[0])}</span><div class="grow"><div class="ell" style="font-weight:600">\${esc(t[1])}</div><div class="sm mut ell">\${esc(t[4] || t[3])}\${t[7] && t[7] !== t[3] ? ' \u2192 ' + esc(t[8] || t[7]) : ''}</div></div><span class="badge" style="color:\${ALLCOL[typeCls(t)]}">\${esc(t[2] || '')}</span></div>\`).join('') || '<div class="empty">No trains match.</div>'}
    \${list.length > 120 ? \`<div class="sm mut" style="margin:8px 4px">Showing 120 of \${list.length.toLocaleString('en-IN')} \u2014 type to narrow down.</div>\` : ''}
    <div class="sm mut" style="margin:12px 4px">Positions from RailRadar, refreshed every 5 min; trains glide between stations in between. Tap a train for exact live GPS.\${allAt ? ' \xB7 data ' + ago(allAt) : ''}</div>\`;
  $('#allQ').oninput = (e) => { allQuery = e.target.value; const pos = e.target.selectionStart; renderAll(); const i = $('#allQ'); i.focus(); i.setSelectionRange(pos, pos); };
  $$('#s-live .filters button').forEach((b) => b.onclick = () => { allFilter = b.dataset.f; renderAll(); allLayer.draw(); });
  $$('#s-live .fleet-it').forEach((el) => el.onclick = () => openTrain(el.dataset.n));
}
async function loadFleet() {
  try { if (MODE !== 'demo' || !allAt) { if (await loadAll().catch(() => false)) return; } } catch (_) {}
  try {
    const d = await api('fleet');
    fleetData = d.trains; fleetAt = Date.now();
    const seen = new Set();
    for (const f of d.trains) { upsertFleetTrain(f); seen.add(f.number); }
    for (const [n, t] of fleet) if (!seen.has(n) && t !== sel) { map.removeLayer(t.marker); fleet.delete(n); }
    renderLive(d.note);
  } catch (e) { renderLive(null, e.message); }
}
let last = performance.now(), lastSlow = 0;
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  for (const t of fleet.values()) t.frame(now, dt);
  if (sel && !fleet.has(sel.number)) sel.frame(now, dt);
  if (sel && sel.disp) {
    if (follow && map._loaded && !map._animatingZoom) map.panTo(sel.disp, { animate: false });
    if (now - lastSlow > 400) { lastSlow = now; drawTraveled(); }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ============ live tab ============ */
function renderLive(note, err) {
  const ts = fleetData;
  const running = ts.filter((t) => /run|depart|station|arriv/.test(t.status));
  const onTime = ts.filter((t) => (t.delay ?? 0) <= 5).length;
  const avg = ts.length ? Math.round(ts.reduce((a, t) => a + (t.delay || 0), 0) / ts.length) : 0;
  const fastest = ts.reduce((m, t) => (t.speed || 0) > (m?.speed || 0) ? t : m, null);
  $('#stats').innerHTML = \`<div class="chip"><span class="pill-dot" style="width:7px;height:7px;border-radius:50%;background:var(--ok)"></span><b>\${running.length}</b> trains moving</div><div class="chip"><b>\${ts.length ? Math.round(onTime / ts.length * 100) : 0}%</b> on time</div>\`;
  const types = ['all', 'Rajdhani', 'Shatabdi', 'Vande Bharat', 'late'];
  const list = ts.filter((t) => fleetFilter === 'all' ? true : fleetFilter === 'late' ? t.delay > 30 : (t.type || '').toLowerCase().includes(fleetFilter.toLowerCase()))
    .sort((a, b) => (b.speed || 0) - (a.speed || 0));
  $('#s-live').innerHTML = \`
    \${err ? \`<div class="card b-bad">\${esc(err)}</div>\` : ''}
    <div class="kpis"><div class="kpi"><b>\${ts.length}</b><span>trains tracked</span></div><div class="kpi"><b class="c-\${delayCls(avg)}">\${avg}m</b><span>avg delay</span></div><div class="kpi"><b>\${fastest ? fastest.speed : 0}</b><span>top km/h\${fastest ? ' \xB7 ' + esc(fastest.number) : ''}</span></div></div>
    <div class="filters">\${types.map((t) => \`<button data-f="\${t}" class="\${fleetFilter === t ? 'on' : ''}">\${t === 'all' ? 'All' : t === 'late' ? 'Late 30m+' : t}</button>\`).join('')}</div>
    \${list.map((t) => \`<div class="fleet-it" data-n="\${esc(t.number)}" data-d="\${esc(t.startDate || '')}"><span class="num">\${esc(t.number)}</span><div class="grow"><div class="ell" style="font-weight:600">\${esc(t.name)}</div><div class="sm mut ell">\${/station|arriv/.test(t.status) ? 'At' : 'Near'} \${esc(t.cur || '')}\${t.next ? ' \u2192 ' + esc(t.next) : ''}</div></div><div style="text-align:right"><span class="badge b-\${delayCls(t.delay)}">\${esc(delayTxt(t.delay))}</span><div class="sm mut mono" style="margin-top:3px">\${t.speed || 0} km/h</div></div></div>\`).join('') || '<div class="empty">No trains match.</div>'}
    <div class="sm mut" style="margin:12px 4px">\${esc(note || (MODE === 'demo' ? 'Demo network: simulated trains on real routes. Live RailRadar data turns on once the API key is added.' : ''))}\${fleetAt ? ' \xB7 updated ' + ago(fleetAt) : ''}</div>\`;
  $$('#s-live .filters button').forEach((b) => b.onclick = () => { fleetFilter = b.dataset.f; renderLive(note, err); });
  $$('#s-live .fleet-it').forEach((el) => el.onclick = () => openTrain(el.dataset.n, el.dataset.d || null));
}
function nearestTrains(ll) {
  const pool = allMode ? allTrains.map((x) => ({ number: x[0], name: x[1], disp: allPos(x) })) : [...fleet.values()];
  const near = pool.filter((t) => t.disp).map((t) => ({ t, d: hav(ll, t.disp) })).sort((a, b) => a.d - b.d).slice(0, 5);
  if (!near.length) return toast('No tracked trains nearby');
  openModal(\`<h3>Trains near you</h3>\${near.map(({ t, d }) => \`<div class="fleet-it" data-n="\${esc(t.number)}"><span class="num">\${esc(t.number)}</span><div class="grow ell">\${esc(t.name)}</div><span class="mut sm">\${Math.round(d)} km</span></div>\`).join('')}<button class="btn" style="width:100%;margin-top:10px" onclick="closeModal()">Close</button>\`);
  $$('#mbox .fleet-it').forEach((el) => el.onclick = () => { closeModal(); openTrain(el.dataset.n); });
}

/* ============ selected train ============ */
let sel = null, selLive = null, selRoute = null, selLayers = [], selTimer = null, selMine = null, selFetchedAt = 0;
function clearSel() {
  selLayers.forEach((l) => map.removeLayer(l)); selLayers = [];
  if (sel && !fleet.has(sel.number) && sel.marker) map.removeLayer(sel.marker);
  if (sel?.marker && fleet.has(sel.number)) sel.marker.setIcon(makeIcon(sel, false));
  clearInterval(selTimer); sel = null; traveledLine = null;
}
let traveledLine = null, glowLine = null;
function drawTraveled() {
  if (!sel || !traveledLine) return;
  const pts = sel.track.slice(sel.shown);
  traveledLine.setLatLngs(pts); glowLine.setLatLngs(pts);
}
async function openTrain(number, date, mine) {
  number = String(number).trim();
  showTab('train'); expandPanel();
  $('#s-train').innerHTML = \`<div class="skel" style="width:60%;height:22px"></div><div class="skel"></div><div class="skel" style="width:80%"></div><div class="skel" style="height:80px"></div>\`;
  try {
    const ld = await api(\`live/\${encodeURIComponent(number)}\${date ? '?date=' + date : ''}\`);
    const lv = normLive(ld);
    const coordCount = lv.route.filter((r) => r.lat != null).length;
    const rd = coordCount >= 10 && MODE === 'live' ? null : await api(\`route/\${encodeURIComponent(number)}\`).catch(() => null);
    const rt = rd ? normRoute(rd) : { line: null, stops: [] };
    // merge coordinates from route stops into live stops
    const byCode = Object.fromEntries(rt.stops.map((s) => [s.code, s]));
    lv.route.forEach((r) => { if (r.lat == null && byCode[r.code]) { r.lat = byCode[r.code].lat; r.lng = byCode[r.code].lng; } });
    if (!lv.route.some((r) => r.lat != null) && !rt.line) throw new Error('No map coordinates for this train yet.');
    clearSel(); renderTrain.all = false;
    selLive = lv; selRoute = rt; selMine = mine || selMine?.number === number ? (mine || selMine) : null; selFetchedAt = Date.now();
    const stops = lv.route.filter((r) => r.lat != null).map((r) => ({ lat: r.lat, lng: r.lng, km: r.km }));
    const track = new Track(rt.line, stops);
    const km = lv.cur.km ?? (lv.status.includes('complet') ? track.total : 0);
    const nextKm = lv.route.find((r) => r.km != null && r.km > km + 0.2)?.km;
    let t = fleet.get(lv.number);
    const o = { number: lv.number, name: lv.name, type: lv.type, delay: lv.delay, speed: lv.cur.speed, km, status: lv.status || lv.cur.status, startDate: lv.startDate, nextKm, track, sched: liveSched(lv) };
    if (t) { t.update(o); t.track = track; } else { t = new T(o); t.marker = L.marker(track.at(km).ll, { icon: makeIcon(t, true), zIndexOffset: 1000 }).addTo(map); }
    sel = t; t.marker.setIcon(makeIcon(t, true)); t.marker.setZIndexOffset(1000);
    // route drawing
    const full = track.pts;
    selLayers.push(L.polyline(full, { color: '#ffffff', weight: 7, opacity: .07 }).addTo(map));
    selLayers.push(L.polyline(full, { color: '#9fb0e0', weight: 3, opacity: .55, dashArray: '6 8' }).addTo(map));
    glowLine = L.polyline([], { color: '#ff7a1a', weight: 10, opacity: .18 }).addTo(map);
    traveledLine = L.polyline([], { color: '#ff8c2e', weight: 4.5, opacity: 1 }).addTo(map);
    selLayers.push(glowLine, traveledLine);
    const mineCodes = selMine ? [selMine.from, selMine.to] : [];
    lv.route.forEach((r, i) => {
      if (r.lat == null) return;
      const end = i === 0 || i === lv.route.length - 1, mineSt = mineCodes.includes(r.code);
      if (!r.isHalt && !end && !mineSt) return;
      const passed = r.km != null && r.km <= km;
      const m = L.circleMarker([r.lat, r.lng], { radius: end || mineSt ? 7 : 4.5, color: mineSt ? '#22d39a' : passed ? '#ff8c2e' : '#c9d3f5', weight: 2, fillColor: end || mineSt ? (mineSt ? '#22d39a' : '#fff') : '#0b1020', fillOpacity: 1 }).addTo(map);
      m.bindTooltip(\`\${esc(r.name)} <span style="opacity:.6">\${esc(r.code)}</span>\`, { className: 'stn-tt', direction: 'top', offset: [0, -6], permanent: end || mineSt });
      m.on('click', () => scrollToStop(r.code));
      selLayers.push(m);
    });
    t.shown = km; drawTraveled();
    renderTrain(); updateUrl();
    const bounds = L.latLngBounds(full);
    if (mobile()) map.flyToBounds(bounds, { paddingTopLeft: [20, 90], paddingBottomRight: [20, innerHeight * .48], duration: 1 });
    else map.flyToBounds(bounds, { paddingTopLeft: [440, 120], paddingBottomRight: [70, 40], duration: 1 });
    pushRecent(lv);
    selTimer = setInterval(refreshSel, MODE === 'live' ? 60000 : 20000);
  } catch (e) {
    $('#s-train').innerHTML = \`<div class="empty">\${ICON.train}<div style="margin-bottom:10px">\${esc(e.message)}</div><button class="btn" onclick="showTab('live')">Back to live map</button></div>\`;
  }
}
async function refreshSel() {
  if (!sel || document.hidden) return;
  try {
    const ld = await api(\`live/\${sel.number}?date=\${selLive.startDate || ''}\`);
    const lv = normLive(ld);
    lv.route.forEach((r, i) => { const o = selLive.route.find((x) => x.code === r.code); if (o && r.lat == null) { r.lat = o.lat; r.lng = o.lng; } });
    selLive = lv; selFetchedAt = Date.now();
    const km = lv.cur.km ?? sel.km;
    sel.update({ delay: lv.delay, speed: lv.cur.speed, km, status: lv.status || lv.cur.status, nextKm: lv.route.find((r) => r.km != null && r.km > km + 0.2)?.km, sched: liveSched(lv) });
    renderTrain(); checkAlerts();
  } catch (_) {}
}
const mobile = () => innerWidth < 900;
function stopTime(r, which) { // expected Date for arrival/departure at stop
  const lv = selLive; const act = which === 'arr' ? r.aArr : r.aDep; const sch = which === 'arr' ? r.arr : r.dep; const day = which === 'arr' ? r.arrDay : r.depDay;
  if (act) return toDate(act, lv.startDate, day);
  const d = toDate(sch, lv.startDate, day); if (!d) return null;
  const late = r.delay ?? lv.delay ?? 0;
  return new Date(d.getTime() + late * 6e4);
}
function renderTrain() {
  const lv = selLive, t = sel; if (!lv) return;
  const km = lv.cur.km ?? 0, total = lv.distance || t.track.total;
  const pct = Math.max(0, Math.min(100, km / (total || 1) * 100));
  const halts = lv.route.filter((r, i) => r.isHalt || i === 0 || i === lv.route.length - 1);
  const showAll = renderTrain.all || halts.length === lv.route.length;
  const list = showAll ? lv.route : halts;
  const nextR = halts.find((r) => r.km != null && r.km > km + 0.2);
  const lastR = [...halts].reverse().find((r) => r.km != null && r.km <= km + 0.2);
  const nextEta = nextR ? stopTime(nextR, 'arr') : null;
  const running = /run|depart/.test(lv.status || lv.cur.status);
  const atSt = /station|arriv/.test(lv.status || lv.cur.status) && !/complet/.test(lv.status);
  const statusTxt = /not.?started/.test(lv.status) ? 'Not started yet' : /complet|reached|terminat/.test(lv.status) ? 'Reached destination' : /cancel/.test(lv.status) ? 'Cancelled' : atSt ? \`At \${lastR?.name || lv.cur.name}\` : running ? 'Running' : (lv.status || 'Unknown');
  const fav = LS.get('favs', []).some((f) => f.number === lv.number);
  const mine = selMine;
  const mineTo = mine ? lv.route.find((r) => r.code === mine.to) : null;
  const mineEta = mineTo ? stopTime(mineTo, 'arr') : null;
  const fromLast = lastR && km != null ? Math.round(km - lastR.km) : null;
  let moverDone = false;
  const rows = list.map((r, i) => {
    const done = r.km != null && r.km <= km - 0.2 || (/complet/.test(lv.status));
    const here = !done && r.km != null && Math.abs(r.km - km) <= 0.2;
    const isMine = mine && (r.code === mine.from || r.code === mine.to);
    const arrT = stopTime(r, 'arr'), depT = stopTime(r, 'dep');
    const exp = arrT || depT; const sch = r.arr || r.dep;
    const late = r.delay ?? (done || here ? null : lv.delay);
    let mv = '';
    if (!moverDone && !done && !here && running && i > 0 && !/not.?started/.test(lv.status)) {
      moverDone = true;
      mv = \`<div class="mover"><div class="rail"></div><div class="ic">\${ICON.train.replace('currentColor', '#fff')}</div><div class="tx">\${t.speed ? t.speed + ' km/h \xB7 ' : ''}\${fromLast != null ? fromLast + ' km past ' + esc(lastR?.name || '') : 'On the way'}</div></div>\`;
    }
    return mv + \`<div class="st \${done ? 'done' : ''} \${here ? 'here' : ''} \${isMine ? 'mine' : ''}" data-code="\${esc(r.code)}"><div class="rail"></div><div class="dt"></div>
      <div class="grow"><div class="nm ell">\${esc(r.name)} \${isMine ? \`<span class="badge b-ok">\${r.code === mine.from ? 'Boarding' : 'Get off'}</span>\` : ''}</div>
      <div class="sm mut">\${esc(r.code)}\${r.km != null ? ' \xB7 ' + Math.round(r.km) + ' km' : ''}\${r.platform ? ' \xB7 PF ' + esc(r.platform) : ''}</div></div>
      <div class="tm"><span class="c-\${delayCls(late)}">\${exp ? istHM(exp) : '\u2014'}</span><s>\${sch ? 'sch ' + esc(hmOf(sch)) : ''}</s></div></div>\`;
  }).join('');
  $('#s-train').innerHTML = \`
    <div class="th row"><span class="num" style="font-size:14px">\${esc(lv.number)}</span><div class="grow"><h2 class="ell">\${esc(lv.name)}</h2><div class="sm mut">\${esc(lv.src?.name || lv.route[0]?.name || '')} \u2192 \${esc(lv.dst?.name || lv.route.at(-1)?.name || '')}\${lv.startDate ? ' \xB7 started ' + esc(lv.startDate) : ''}</div></div></div>
    <div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap"><span class="badge \${running ? 'b-blue' : 'b-mut'}">\${esc(statusTxt)}</span><span class="badge b-\${delayCls(lv.delay)}">\${esc(delayTxt(lv.delay))}</span>\${lv.type ? \`<span class="badge b-mut">\${esc(lv.type)}</span>\` : ''}\${MODE === 'demo' ? '<span class="badge b-warn">Demo</span>' : ''}</div>
    <div class="prog"><div class="bar"></div><div class="fill" style="width:\${pct}%"></div><div class="eng" style="left:\${pct}%">\${ICON.arrow('#ff7a1a').replace('<svg', '<svg style="transform:rotate(90deg)"')}</div></div>
    <div class="row sm mut" style="justify-content:space-between"><span>\${Math.round(km)} km done</span><span>\${Math.max(0, Math.round(total - km))} km to go</span></div>
    <div class="big"><div><b>\${t.speed || 0}<small style="font-size:11px"> km/h</small></b><span>speed now</span></div><div><b class="ell">\${nextR ? esc(nextR.code) : '\u2014'}</b><span>next \xB7 \${nextEta ? fmtMin((nextEta - Date.now()) / 6e4) : '\u2014'}</span></div><div><b>\${nextEta ? istHM(nextEta) : '\u2014'}</b><span>expected (IST)</span></div></div>
    \${mine && mineEta ? \`<div class="now-box"><div class="sm" style="color:var(--acc2);font-weight:700">\${mine.shared ? 'Shared journey' : 'Your journey'}</div><div style="font-weight:700;font-size:15px;margin-top:2px">Reaching \${esc(mineTo.name)} at \${istHM(mineEta)} IST</div><div class="sm mut">\${mineEta > Date.now() ? 'in ' + fmtMin((mineEta - Date.now()) / 6e4) : 'arrived'}\${mine.coach ? ' \xB7 Coach ' + esc(mine.coach) + (mine.berth ? ' / ' + esc(mine.berth) : '') : ''}</div></div>\` : ''}
    <div class="btns">
      <button class="btn" id="tShare">\${ICON.share}Share</button>
      <button class="btn \${fav ? 'on' : ''}" id="tFav">\${ICON.star}\${fav ? 'Saved' : 'Save'}</button>
      <button class="btn" id="tAlert">\${ICON.bell}Alert</button>
      <button class="btn" id="tReplay">\${ICON.play}Replay</button>
    </div>
    <button class="btn pri" id="tSeats" style="width:100%;margin:0 0 10px;padding:12px">\u{1F3AB} Check seats &amp; book on IRCTC</button>
    <div class="row sm mut" style="margin:2px 2px 8px;justify-content:space-between"><span>Updated <span id="tUpd">\${ago(selFetchedAt)}</span>\${lv.tracking && lv.tracking !== 'demo' ? ' \xB7 ' + esc(lv.tracking) : ''}</span><a href="#" id="tRefresh" style="color:var(--acc)">Refresh</a></div>
    \${lv.exceptions?.length ? \`<div class="card b-warn sm">\${lv.exceptions.map((x) => esc(x.message || x.type || JSON.stringify(x))).join('<br>')}</div>\` : ''}
    <div class="row" style="justify-content:space-between"><h3>Route \xB7 \${halts.length} stops\${showAll && halts.length !== lv.route.length ? ' + ' + (lv.route.length - halts.length) + ' points' : ''}</h3><a href="#" id="tJump" class="sm" style="color:var(--acc)">Where is it now \u2193</a></div>
    <div class="tl">\${rows}</div>
    \${halts.length !== lv.route.length ? \`<button class="btn" id="tAll" style="width:100%;margin-top:8px">\${showAll ? 'Show stops only' : 'Show all ' + lv.route.length + ' stations & points'}</button>\` : ''}
    <div class="sm mut" style="margin:14px 2px">Times in IST. Coloured times are expected; "sch" is the timetable.</div>\`;
  $('#tShare').onclick = () => shareTrain();
  $('#tSeats').onclick = () => openSeats(selLive);
  const ta = $('#tAll'); if (ta) ta.onclick = () => { renderTrain.all = !renderTrain.all; renderTrain(); };
  $('#tFav').onclick = () => toggleFav(lv);
  $('#tAlert').onclick = () => alertDialog();
  $('#tReplay').onclick = () => replay();
  $('#tRefresh').onclick = (e) => { e.preventDefault(); refreshSel(); toast('Refreshing\u2026'); };
  $$('#s-train .st').forEach((el) => el.onclick = () => { const r = lv.route.find((x) => x.code === el.dataset.code); if (r?.lat != null) { follow = false; $('#bFollow').classList.remove('on'); map.flyTo([r.lat, r.lng], 12, { duration: .8 }); } });
  const jn = $('#tJump'); if (jn) jn.onclick = (e) => { e.preventDefault(); const h = $('#s-train .mover') || $('#s-train .st.here'); if (h) h.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
}
setInterval(() => { const u = $('#tUpd'); if (u) u.textContent = ago(selFetchedAt); }, 5000);
function scrollToStop(code) { showTab('train'); const el = $(\`#s-train .st[data-code="\${CSS.escape(code)}"]\`); if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.style.background = 'rgba(255,122,26,.12)'; setTimeout(() => el.style.background = '', 1500); } }

/* replay: animate the whole journey so far in ~9 seconds */
function replay() {
  if (!sel) return;
  const t = sel, to = t.targetKm(), dur = 9000, t0 = performance.now(), lv = selLive;
  const startT = istAt(lv.startDate, lv.route[0]?.dep, 1), nowT = Date.now();
  follow = true; $('#bFollow').classList.add('on');
  map.flyTo(t.track.at(0).ll, 9, { duration: .8 });
  $('#replayBar').classList.add('on'); if (mobile()) collapsePanel();
  t.shown = 0; t.replayKm = 0;
  const step = (now) => {
    if (t.replayKm == null) return;
    const f = Math.min(1, (now - t0 - 700) / dur), e = f < 0 ? 0 : f < .5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
    t.replayKm = to * e;
    if (startT) $('#replayClock').textContent = istHM(new Date(startT.getTime() + (nowT - startT) * e));
    if (f < 1) requestAnimationFrame(step); else stopReplay();
  };
  requestAnimationFrame(step);
}
function stopReplay() { if (sel) sel.replayKm = null; $('#replayBar').classList.remove('on'); }
$('#replayStop').onclick = stopReplay;

/* ============ share ============ */
function shareUrl(extra = {}) {
  const u = new URL(location.origin + '/');
  u.searchParams.set('t', selLive.number); if (selLive.startDate) u.searchParams.set('d', selLive.startDate);
  if (extra.from && extra.to) u.searchParams.set('j', \`\${extra.from}-\${extra.to}\`);
  if (extra.coach) u.searchParams.set('c', extra.coach);
  return u.toString();
}
function shareTrain() {
  if (!selLive) return;
  const mine = selMine;
  const opts = selLive.route.filter((r, i) => r.isHalt || i === 0 || i === selLive.route.length - 1).map((r) => \`<option value="\${esc(r.code)}">\${esc(r.name)} (\${esc(r.code)})</option>\`).join('');
  openModal(\`<h3>Share live tracking</h3>
    <div style="font-weight:700;font-size:16px">\${esc(selLive.number)} \xB7 \${esc(selLive.name)}</div>
    <div class="sm mut" style="margin:4px 0 12px">Anyone with the link sees the train move live, no app or login needed.</div>
    <label class="sm mut">Add your journey (optional)</label>
    <div class="row" style="margin:6px 0 4px"><select class="f" id="shFrom"><option value="">Boarding\u2026</option>\${opts}</select><select class="f" id="shTo"><option value="">Getting off\u2026</option>\${opts}</select></div>
    <div id="qr"></div>
    <input class="f mono sm" id="shUrl" readonly>
    <div class="btns" style="grid-template-columns:repeat(3,1fr)"><button class="btn pri" id="shWa">WhatsApp</button><button class="btn" id="shNative">\${ICON.share}More</button><button class="btn" id="shCopy">Copy link</button></div>
    <button class="btn" style="width:100%" onclick="closeModal()">Done</button>\`);
  if (mine) { $('#shFrom').value = mine.from || ''; $('#shTo').value = mine.to || ''; }
  const upd = () => {
    const url = shareUrl({ from: $('#shFrom').value, to: $('#shTo').value, coach: mine?.coach });
    $('#shUrl').value = url; $('#qr').innerHTML = '';
    try { new QRCode($('#qr'), { text: url, width: 160, height: 160, correctLevel: QRCode.CorrectLevel.M }); } catch (_) { $('#qr').style.display = 'none'; }
    return url;
  };
  $('#shFrom').onchange = $('#shTo').onchange = upd; upd();
  const msg = () => { const to = selLive.route.find((r) => r.code === $('#shTo').value); return \`Track train \${selLive.number} \${selLive.name} live\${to ? \` \u2014 I'm getting off at \${to.name}\` : ''}: \${$('#shUrl').value}\`; };
  $('#shWa').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(msg()), '_blank');
  $('#shCopy').onclick = async () => { try { await navigator.clipboard.writeText($('#shUrl').value); toast('Link copied'); } catch (_) { $('#shUrl').select(); document.execCommand('copy'); toast('Link copied'); } };
  $('#shNative').onclick = () => navigator.share ? navigator.share({ title: \`Train \${selLive.number} live\`, text: msg(), url: $('#shUrl').value }).catch(() => {}) : $('#shCopy').click();
}

/* ============ seats, fare & IRCTC ============ */
const CLASS_NAMES = { '1A': 'AC First', '2A': 'AC 2 Tier', '3A': 'AC 3 Tier', '3E': 'AC 3 Economy', SL: 'Sleeper', CC: 'AC Chair Car', EC: 'Exec Chair', '2S': 'Second Sitting', EA: 'Anubhuti' };
function trainClasses(lv) {
  const map = { H: '1A', A: '2A', B: '3A', M: '3E', S: 'SL', C: 'CC', E: 'EC', D: '2S', K: 'EA' }, found = new Set();
  String(lv.coaches || '').split('-').forEach((c) => { const m = c.match(/^([A-Z]{1,2})\\d/); if (!m) return; const k = m[1] === 'BE' ? 'B' : m[1] === 'GS' || m[1] === 'UR' ? null : m[1][0]; if (k && map[k]) found.add(map[k]); });
  const order = ['1A', '2A', '3A', '3E', 'EA', 'EC', 'CC', 'SL', '2S'];
  const list = order.filter((c) => found.has(c));
  if (list.length) return list;
  const t = (lv.type || '').toLowerCase();
  return /shatabdi|vande|chair/.test(t) ? ['EC', 'CC'] : /rajdhani|duronto/.test(t) ? ['1A', '2A', '3A'] : ['2A', '3A', 'SL'];
}
const istToday = () => new Date(Date.now() + IST_OFF).toISOString().slice(0, 10);
const seatState = { cls: null, quota: 'GN', pick: null, cal: null };
function seatsDialog(lv) {
  if (!lv) return; seatState.lv = lv;
  const halts = lv.route.filter((r, i) => r.isHalt || i === 0 || i === lv.route.length - 1);
  const opt = (sel) => halts.map((r) => \`<option value="\${esc(r.code)}" \${r.code === sel ? 'selected' : ''}>\${esc(r.name)} (\${esc(r.code)})</option>\`).join('');
  const classes = trainClasses(lv); seatState.cls = seatState.cls && classes.includes(seatState.cls) ? seatState.cls : classes[0];
  const mine = selMine?.number === lv.number ? selMine : null;
  const from = mine?.from || halts[0]?.code, to = mine?.to || halts.at(-1)?.code;
  const minDate = istToday(), date = lv.startDate && lv.startDate > minDate ? lv.startDate : minDate;
  $('#seForm').innerHTML = (\`<div class="card"><div class="sm mut">SEATS &amp; FARE \xB7 \${esc(lv.number)}</div><div style="font-weight:700">\${esc(lv.name)}</div>
    <span class="lbl2">From</span><select class="f" id="seFrom">\${opt(from)}</select>
    <span class="lbl2">To</span><select class="f" id="seTo">\${opt(to)}</select>
    <span class="lbl2">Journey date (from boarding station)</span><input class="f" type="date" id="seDate" min="\${minDate}" value="\${date}">
    <span class="lbl2">Class</span><div class="cls" id="seCls">\${classes.map((c) => \`<button data-c="\${c}" class="\${c === seatState.cls ? 'on' : ''}" title="\${esc(CLASS_NAMES[c] || c)}">\${c}</button>\`).join('')}</div>
    <div class="cls" id="seQuota"><button data-q="GN" class="\${seatState.quota === 'GN' ? 'on' : ''}">General</button><button data-q="TQ" class="\${seatState.quota === 'TQ' ? 'on' : ''}">Tatkal</button><button data-q="LD" class="\${seatState.quota === 'LD' ? 'on' : ''}">Ladies</button><button data-q="SS" class="\${seatState.quota === 'SS' ? 'on' : ''}">Senior</button></div>
    <button class="btn pri" id="seGo" style="width:100%">Check availability</button>
    <div id="seOut"></div></div>\`);
  $$('#seCls button').forEach((b) => b.onclick = () => { seatState.cls = b.dataset.c; $$('#seCls button').forEach((x) => x.classList.toggle('on', x === b)); });
  $$('#seQuota button').forEach((b) => b.onclick = () => { seatState.quota = b.dataset.q; $$('#seQuota button').forEach((x) => x.classList.toggle('on', x === b)); });
  $('#seGo').onclick = checkSeats;
}
function seatClass(c) { const st = String(c.status || '').toUpperCase(); return c.isAvailable || /^AVL|AVAILABLE/.test(st) ? 'av' : /RAC/.test(st) ? 'rac' : /REGRET|NOT ?AVAIL|CANCEL|DEPART|CHART/.test(st) ? 'no' : /WL/.test(st) ? 'wl' : 'no'; }
function seatText(c) {
  const k = seatClass(c), st = String(c.status || '');
  if (k === 'av') return c.availableSeats != null ? \`\${c.availableSeats} seats\` : st.replace(/^AVAILABLE-?0*/i, '') + ' seats';
  if (k === 'rac') return c.waitlistNumber != null ? \`RAC \${c.waitlistNumber}\` : st;
  if (k === 'wl') return c.waitlistNumber != null ? \`WL \${c.waitlistNumber}\` : st;
  return st.replace('/WL', '') || 'Not available';
}
async function checkSeats() {
  const lv = seatState.lv, from = $('#seFrom').value, to = $('#seTo').value, date = $('#seDate').value;
  const fi = lv.route.findIndex((r) => r.code === from), ti = lv.route.findIndex((r) => r.code === to);
  if (fi >= ti) return $('#seOut').innerHTML = '<div class="card b-bad sm" style="margin-top:10px">\u201CTo\u201D must come after \u201CFrom\u201D on this train\u2019s route.</div>';
  if (!date) return toast('Pick a date');
  const qs = \`from=\${from}&to=\${to}&date=\${date}&cls=\${seatState.cls}&quota=\${seatState.quota}\`;
  $('#seOut').innerHTML = '<div class="skel" style="height:120px;margin-top:10px"></div>';
  const [seats, fare] = await Promise.all([api(\`seats/\${lv.number}?\${qs}\`).catch((e) => ({ error: e.message })), api(\`fare/\${lv.number}?\${qs}\`).catch(() => null)]);
  if (seats.error) return $('#seOut').innerHTML = \`<div class="card b-bad sm" style="margin-top:10px">\${esc(seats.error)}</div>\`;
  const cal = (seats.calendar || seats.availability || []).slice(0, 14);
  seatState.cal = cal; seatState.pick = cal.find((c) => c.date === date) || cal[0] || null;
  const total = fare?.breakdown?.totalFare ?? fare?.totalFare;
  const fb = fare?.breakdown || {};
  const fmtD = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
  $('#seOut').innerHTML = \`
    \${total ? \`<div class="fare"><div><div class="sm mut">\${esc(seatState.cls)} \xB7 \${esc({ GN: 'General', TQ: 'Tatkal', LD: 'Ladies', SS: 'Senior' }[seatState.quota] || seatState.quota)} fare per person</div><div class="sm mut">\${fb.baseFare ? 'Base \u20B9' + esc(fb.baseFare) : ''}\${+fb.reservationCharge ? ' \xB7 Resv \u20B9' + esc(fb.reservationCharge) : ''}\${+fb.superfastCharge ? ' \xB7 SF \u20B9' + esc(fb.superfastCharge) : ''}\${+fb.tatkalFare ? ' \xB7 Tatkal \u20B9' + esc(fb.tatkalFare) : ''}\${+fb.goodsServiceTax ? ' \xB7 GST \u20B9' + esc(fb.goodsServiceTax) : ''}\${+fb.cateringCharge ? ' \xB7 Food \u20B9' + esc(fb.cateringCharge) : ''}</div></div><b>\u20B9\${esc(Math.round(+total))}</b></div>\` : ''}
    \${cal.length ? \`<div class="cal">\${cal.map((c, i) => \`<div class="\${seatClass(c)} \${c === seatState.pick ? 'on' : ''}" data-i="\${i}"><b>\${esc(fmtD(c.date))}</b><span>\${esc(seatText(c))}</span></div>\`).join('')}</div>\` : '<div class="empty">No availability returned for this class.</div>'}
    <div class="sm mut">Tap a date to choose it. \${MODE === 'demo' ? 'Demo data.' : 'Forecast from third-party sources \u2014 IRCTC shows the final status.'}</div>
    <button class="btn pri" id="seBook" style="width:100%;margin-top:10px;padding:12px">Book on IRCTC \u2192</button>
    <div class="sm mut" style="margin-top:6px">Opens the official IRCTC site. The journey details are copied so you can paste or type them there.</div>\`;
  $$('#seOut .cal div').forEach((el) => el.onclick = () => { seatState.pick = cal[+el.dataset.i]; $$('#seOut .cal div').forEach((x) => x.classList.toggle('on', x === el)); });
  $('#seBook').onclick = () => bookOnIrctc(from, to);
}
function openSeats(lv) {
  showTab('seats'); expandPanel(); history.replaceState(null, '', '?seats' + (lv ? '=' + lv.number : ''));
  if (lv) { $('#seTrain').value = lv.number + ' \xB7 ' + lv.name; seatsDialog(lv); $('#seForm').scrollIntoView({ block: 'start' }); }
  else if (!seatState.lv) setTimeout(() => $('#seTrain').focus(), 300);
}
async function loadSeatTrain(n) {
  n = String(n || '').match(/\\d{5}/)?.[0];
  if (!n) { const q = $('#seTrain').value.trim(); if (q.length < 2) return toast('Type a train number'); const r = await api('search/trains?q=' + encodeURIComponent(q)).catch(() => []); n = (Array.isArray(r) ? r : r?.trains || [])[0]?.number; if (!n) return toast('No train found'); }
  $('#seSugg').innerHTML = ''; $('#seForm').innerHTML = '<div class="skel" style="height:160px"></div>';
  try { const lv = normLive(await api('live/' + n)); $('#seTrain').value = lv.number + ' \xB7 ' + lv.name; history.replaceState(null, '', '?seats=' + lv.number); seatsDialog(lv); }
  catch (e) { $('#seForm').innerHTML = \`<div class="card b-bad sm">\${esc(e.message)}</div>\`; }
}
$('#bSeats').onclick = () => openSeats(null);
$('#seLoad').onclick = () => loadSeatTrain($('#seTrain').value);
$('#seTrain').onkeydown = (e) => { if (e.key === 'Enter') loadSeatTrain($('#seTrain').value); };
let seT; $('#seTrain').oninput = () => { clearTimeout(seT); const q = $('#seTrain').value.trim(); if (q.length < 2 || /^\\d{5}$/.test(q)) return $('#seSugg').innerHTML = ''; seT = setTimeout(async () => {
  const r = await api('search/trains?q=' + encodeURIComponent(q)).catch(() => []); const list = (Array.isArray(r) ? r : r?.trains || []).slice(0, 6);
  $('#seSugg').innerHTML = list.map((t) => \`<div class="card sm" style="cursor:pointer;padding:8px 10px;margin:6px 0" data-n="\${esc(t.number)}"><b class="mono">\${esc(t.number)}</b> \${esc(t.name || '')}</div>\`).join('');
  $$('#seSugg [data-n]').forEach((el) => el.onclick = () => loadSeatTrain(el.dataset.n)); }, 300); };
async function bookOnIrctc(from, to) {
  const lv = seatState.lv, f = lv.route.find((r) => r.code === from), t = lv.route.find((r) => r.code === to);
  const d = seatState.pick?.date || $('#seDate').value; const dd = d.split('-').reverse().join('/');
  const text = \`Train \${lv.number} \${lv.name}\\nFrom: \${f?.name} (\${from})\\nTo: \${t?.name} (\${to})\\nDate: \${dd}\\nClass: \${seatState.cls} \xB7 Quota: \${{ GN: 'GENERAL', TQ: 'TATKAL', LD: 'LADIES', SS: 'SENIOR CITIZEN' }[seatState.quota] || seatState.quota}\`;
  try { await navigator.clipboard.writeText(text); } catch (_) {}
  window.open('https://www.irctc.co.in/nget/train-search', '_blank', 'noopener');
  openModal(\`<h3>Booking on IRCTC</h3><div class="sm mut" style="margin-bottom:8px">IRCTC opened in a new tab. Log in there and search with these details (already copied):</div>
    <div class="card mono sm" style="white-space:pre-line">\${esc(text)}</div>
    <div class="sm mut">Pay only on irctc.co.in or the IRCTC Rail Connect app. RailTrack never asks for your IRCTC password or payment.</div>
    <div class="row" style="gap:6px;margin-top:10px"><a class="btn pri" style="flex:1;text-decoration:none" href="https://www.irctc.co.in/nget/train-search" target="_blank" rel="noopener">Open IRCTC again</a><button class="btn" style="flex:1" onclick="closeModal()">Done</button></div>\`);
}

/* ============ saved / recents ============ */
function toggleFav(lv) {
  let f = LS.get('favs', []);
  if (f.some((x) => x.number === lv.number)) { f = f.filter((x) => x.number !== lv.number); toast('Removed from saved'); }
  else { f.unshift({ number: lv.number, name: lv.name }); toast('Saved \u2014 find it in the Saved tab'); }
  LS.set('favs', f.slice(0, 50)); renderTrain(); renderSaved();
}
function pushRecent(lv) { const r = LS.get('recent', []).filter((x) => x.number !== lv.number); r.unshift({ number: lv.number, name: lv.name }); LS.set('recent', r.slice(0, 12)); renderSaved(); }
function renderSaved() {
  const favs = LS.get('favs', []), recent = LS.get('recent', []), trips = LS.get('trips', []), alerts = LS.get('alerts', []);
  const item = (x, extra = '') => \`<div class="fleet-it" data-n="\${esc(x.number)}" data-d="\${esc(x.date || '')}"><span class="num">\${esc(x.number)}</span><div class="grow"><div class="ell" style="font-weight:600">\${esc(x.name || '')}</div>\${extra}</div></div>\`;
  $('#s-saved').innerHTML = \`
    <h3>My trips</h3>\${trips.length ? trips.map((x) => item(x, \`<div class="sm mut">\${esc(x.date)} \xB7 \${esc(x.from)} \u2192 \${esc(x.to)}\${x.coach ? ' \xB7 ' + esc(x.coach) : ''}</div>\`)).join('') : '<div class="sm mut card">Look up a PNR and tap "Save trip" to keep it here.</div>'}
    <h3 style="margin-top:14px">Saved trains</h3>\${favs.length ? favs.map((x) => item(x)).join('') : '<div class="sm mut card">Tap the star on any train.</div>'}
    <h3 style="margin-top:14px">Arrival alerts</h3>\${alerts.length ? alerts.map((a, i) => \`<div class="card row"><div class="grow"><b>\${esc(a.number)}</b> \xB7 \${esc(a.stationName)}<div class="sm mut">\${a.mins} min before arrival\${a.fired ? ' \xB7 done' : ''}</div></div><button class="btn" data-del="\${i}">Remove</button></div>\`).join('') : '<div class="sm mut card">Open a train and tap "Alert" to get a notification before your station.</div>'}
    <h3 style="margin-top:14px">Recent</h3>\${recent.map((x) => item(x)).join('') || '<div class="sm mut">Nothing yet.</div>'}
    <div class="card sm" style="margin-top:14px"><b>Install on your phone</b><div class="mut" style="margin-top:4px">Android Chrome: menu \u22EE \u2192 <b>Install app</b>. iPhone Safari: Share \u2192 <b>Add to Home Screen</b>.</div>\${deferredInstall ? '<button class="btn pri" id="instBtn" style="margin-top:8px;width:100%">Install RailTrack</button>' : ''}</div>\`;
  $$('#s-saved .fleet-it').forEach((el) => el.onclick = () => { const trip = trips.find((x) => x.number === el.dataset.n && x.date === el.dataset.d); openTrain(el.dataset.n, el.dataset.d || null, trip ? { number: trip.number, from: trip.from, to: trip.to, coach: trip.coach, berth: trip.berth } : null); });
  $$('#s-saved [data-del]').forEach((b) => b.onclick = () => { const a = LS.get('alerts', []); a.splice(+b.dataset.del, 1); LS.set('alerts', a); renderSaved(); });
  const ib = $('#instBtn'); if (ib) ib.onclick = () => { deferredInstall.prompt(); deferredInstall = null; renderSaved(); };
}
let deferredInstall = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; renderSaved(); });

/* ============ alerts ============ */
function alertDialog() {
  const lv = selLive; const km = lv.cur.km ?? 0;
  const ahead = lv.route.filter((r, i) => (r.isHalt || i === lv.route.length - 1) && (r.km == null || r.km > km));
  if (!ahead.length) return toast('This train has no stations left');
  openModal(\`<h3>Alert me before arrival</h3><div class="sm mut" style="margin-bottom:10px">Works while RailTrack is open (on screen or in the background tab). Keep the app open on the day of travel.</div>
    <label class="sm mut">Station</label><select class="f" id="alSt" style="margin:6px 0 10px">\${ahead.map((r) => \`<option value="\${esc(r.code)}" \${selMine?.to === r.code ? 'selected' : ''}>\${esc(r.name)} (\${esc(r.code)})</option>\`).join('')}</select>
    <label class="sm mut">When</label><select class="f" id="alMin" style="margin:6px 0 14px"><option value="10">10 minutes before</option><option value="30" selected>30 minutes before</option><option value="60">1 hour before</option><option value="120">2 hours before</option></select>
    <div class="row"><button class="btn" style="flex:1" onclick="closeModal()">Cancel</button><button class="btn pri" style="flex:1" id="alOk">Set alert</button></div>\`);
  $('#alOk').onclick = async () => {
    if ('Notification' in window && Notification.permission === 'default') { try { Notification.requestPermission(); } catch (_) {} }
    const code = $('#alSt').value, r = lv.route.find((x) => x.code === code);
    const a = LS.get('alerts', []).filter((x) => !(x.number === lv.number && x.code === code));
    a.push({ number: lv.number, name: lv.name, date: lv.startDate, code, stationName: r.name, mins: +$('#alMin').value, fired: false });
    LS.set('alerts', a); closeModal(); renderSaved(); toast(\`Alert set for \${r.name}\`); checkAlerts();
  };
}
async function checkAlerts() {
  const alerts = LS.get('alerts', []); let changed = false;
  for (const a of alerts) {
    if (a.fired) continue;
    let lv = selLive && selLive.number === a.number ? selLive : null;
    if (!lv) { try { lv = normLive(await api(\`live/\${a.number}\${a.date ? '?date=' + a.date : ''}\`)); } catch (_) { continue; } }
    const r = lv.route.find((x) => x.code === a.code); if (!r) continue;
    const save = selLive; selLive = lv; const eta = stopTime(r, 'arr') || stopTime(r, 'dep'); selLive = save || lv;
    if (!eta) continue;
    const mins = (eta - Date.now()) / 6e4;
    if (mins <= a.mins && mins > -30) {
      a.fired = true; changed = true;
      const txt = \`Train \${a.number} reaches \${a.stationName} in about \${Math.max(0, Math.round(mins))} min (\${istHM(eta)} IST).\`;
      toast('\u{1F514} ' + txt, 8000); beep(); if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
      try { const reg = await navigator.serviceWorker?.getRegistration(); if (Notification.permission === 'granted') (reg ? reg.showNotification('RailTrack alert', { body: txt, icon: '/icon-192.png', tag: a.number + a.code }) : new Notification('RailTrack alert', { body: txt })); } catch (_) {}
    }
  }
  if (changed) { LS.set('alerts', alerts); renderSaved(); }
}
function beep() { try { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; o.connect(g); g.connect(c.destination); g.gain.setValueAtTime(.2, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .8); o.start(); o.stop(c.currentTime + .8); } catch (_) {} }
setInterval(checkAlerts, 60000);

/* ============ PNR ============ */
async function lookupPnr(pnr) {
  pnr = String(pnr).replace(/\\D/g, '');
  showTab('pnr'); $('#pnrIn').value = pnr; expandPanel();
  if (pnr.length !== 10) return $('#pnrOut').innerHTML = '<div class="card b-bad">A PNR is exactly 10 digits.</div>';
  $('#pnrOut').innerHTML = '<div class="skel" style="height:90px"></div>';
  try {
    const d = await api('pnr/' + pnr);
    const tr = d.train || {}, j = d.journey || {}, ch = d.charting || {};
    const ps = d.passengers || [];
    const first = ps.find((p) => p.coach) || {};
    const pos = +first.coachPosition || 0;
    const trip = { number: tr.number, name: tr.name, date: j.date, from: tr.boardingPoint?.code || tr.source?.code, to: tr.reservationUpto?.code || tr.destination?.code, coach: first.coach, berth: first.berthNumber ? \`\${first.berthNumber} \${first.berthCode || ''}\`.trim() : null };
    window._pnrTrip = trip;
    $('#pnrOut').innerHTML = \`<div class="card">
      <div class="row"><span class="num">\${esc(tr.number)}</span><div class="grow"><b class="ell" style="display:block">\${esc(tr.name)}</b><div class="sm mut">\${esc(j.date || '')} \xB7 \${esc(j.class || '')} \xB7 \${esc(j.quota || '')}</div></div></div>
      <div class="row" style="margin:12px 0;justify-content:space-between"><div><div class="sm mut">Boarding</div><b>\${esc(tr.boardingPoint?.name || '')}</b><div class="sm mut mono">\${esc(tr.boardingPoint?.code || '')}</div></div><div class="mut">\u2192</div><div style="text-align:right"><div class="sm mut">Getting off</div><b>\${esc(tr.reservationUpto?.name || '')}</b><div class="sm mut mono">\${esc(tr.reservationUpto?.code || '')}</div></div></div>
      <span class="badge \${ch.isPrepared ? 'b-ok' : 'b-mut'}">\${esc(ch.status || (ch.isPrepared ? 'Chart prepared' : 'Chart not prepared'))}</span>
      \${ps.map((p) => \`<div class="pass"><span class="mut sm">P\${esc(p.passengerNumber)}</span><div><b class="\${p.isConfirmed ? 'c-ok' : p.isRAC ? 'c-warn' : p.isCancelled ? 'c-bad' : 'c-warn'}">\${esc(p.currentStatus)}</b><div class="sm mut">booked \${esc(p.bookingStatus)}</div></div><div class="mono" style="text-align:right">\${p.coach ? esc(p.coach) + ' / ' + esc(p.berthNumber) + ' ' + esc(p.berthCode || '') : '\u2014'}</div></div>\`).join('')}
      \${pos ? \`<div class="sm mut" style="margin-top:10px">Where coach \${esc(first.coach)} stops on the platform (from the engine):</div><div class="coaches"><i class="eng">ENG</i>\${Array.from({ length: Math.max(pos + 4, 22) }, (_, i) => \`<i class="\${i + 1 === pos ? 'me' : ''}">\${i + 1 === pos ? esc(first.coach) : i + 1}</i>\`).join('')}</div>\` : ''}
      <div class="row" style="gap:6px;margin-top:10px"><button class="btn pri" style="flex:1" id="pTrack">\${ICON.target}Track train</button><button class="btn" id="pSave">\${ICON.star}Save trip</button></div>
    </div>\${MODE === 'demo' ? '<div class="sm mut">Demo mode: this is a sample ticket. Real PNRs work once live data is on.</div>' : '<div class="sm mut">PNR data is from third-party sources; confirm critical details on IRCTC.</div>'}\`;
    $('#pTrack').onclick = () => openTrain(tr.number, j.date, trip);
    $('#pSave').onclick = () => { const t = LS.get('trips', []).filter((x) => !(x.number === trip.number && x.date === trip.date)); t.unshift(trip); LS.set('trips', t.slice(0, 30)); renderSaved(); toast('Trip saved'); };
  } catch (e) { $('#pnrOut').innerHTML = \`<div class="card b-bad">\${esc(e.message)}</div>\`; }
}
$('#pnrGo').onclick = () => lookupPnr($('#pnrIn').value);
$('#pnrIn').onkeydown = (e) => { if (e.key === 'Enter') lookupPnr($('#pnrIn').value); };

/* ============ station ============ */
async function loadStation(code) {
  code = String(code).trim().toUpperCase(); if (!code) return;
  showTab('station'); expandPanel(); $('#stIn').value = code;
  $('#stOut').innerHTML = '<div class="skel" style="height:70px"></div>';
  try {
    const d = await api('station/' + encodeURIComponent(code));
    const st = d.station || {};
    if (st.lat && st.lng) { selLayers.push(L.circleMarker([st.lat, st.lng], { radius: 9, color: '#4da3ff', weight: 3, fillColor: '#0b1020', fillOpacity: 1 }).addTo(map).bindTooltip(esc(st.name), { permanent: true, className: 'stn-tt', direction: 'top' })); map.flyTo([st.lat, st.lng], 9); }
    const trains = d.trains || [];
    $('#stOut').innerHTML = \`<div class="row" style="margin-bottom:8px"><b class="grow">\${esc(st.name || code)}</b><span class="badge b-blue">\${trains.length} trains</span></div>\` + (trains.map((x) => {
      const t = x.train || {}, s = x.stop || {}, l = x.live || {};
      const exp = l.expectedDepartureTime ? new Date(l.expectedDepartureTime) : null;
      return \`<div class="fleet-it" data-n="\${esc(t.number)}" data-d="\${esc(x.startDate || l.startDate || '')}"><span class="num">\${esc(t.number)}</span><div class="grow"><div class="ell" style="font-weight:600">\${esc(t.name)}</div><div class="sm mut">\${esc(t.source?.code || t.source || '')} \u2192 \${esc(t.destination?.code || t.destination || '')}\${l.platform ? ' \xB7 PF ' + esc(l.platform) : ''}</div></div><div style="text-align:right"><div class="mono c-\${delayCls(l.delayMinutes)}">\${exp && !isNaN(exp) ? istHM(exp) : esc(s.arrival || s.departure || '\u2014')}</div><div class="sm mut">\${esc(delayTxt(l.delayMinutes))}</div></div></div>\`;
    }).join('') || '<div class="empty">No trains in the next few hours.</div>');
    $$('#stOut .fleet-it').forEach((el) => el.onclick = () => openTrain(el.dataset.n, el.dataset.d || null));
  } catch (e) { $('#stOut').innerHTML = \`<div class="card b-bad">\${esc(e.message)}</div>\`; }
}
$('#stGo').onclick = () => loadStation($('#stIn').value);
$('#stIn').onkeydown = (e) => { if (e.key === 'Enter') loadStation($('#stIn').value); };
$('#btGo').onclick = async () => {
  const f = $('#btFrom').value.trim().toUpperCase(), t = $('#btTo').value.trim().toUpperCase();
  if (!f || !t) return toast('Enter both station codes');
  $('#btOut').innerHTML = '<div class="skel" style="height:60px"></div>';
  try {
    const d = await api(\`between/\${encodeURIComponent(f)}/\${encodeURIComponent(t)}\`);
    const arr = Array.isArray(d) ? d : d.trains || [];
    $('#btOut').innerHTML = arr.map((x) => {
      const n = x.trainNumber || x.train?.number || x.number, nm = x.trainName || x.train?.name || x.name;
      const dep = x.from?.departure || x.departure || x.fromStation?.departure || '', arrT = x.to?.arrival || x.arrival || x.toStation?.arrival || '';
      const dur = x.durationMinutes ?? x.duration;
      return \`<div class="fleet-it" data-n="\${esc(n)}"><span class="num">\${esc(n)}</span><div class="grow"><div class="ell" style="font-weight:600">\${esc(nm)}</div><div class="sm mut mono">\${esc(dep)} \u2192 \${esc(arrT)}\${dur ? ' \xB7 ' + fmtMin(+dur) : ''}</div></div></div>\`;
    }).join('') || '<div class="empty">No direct trains found.</div>';
    $$('#btOut .fleet-it').forEach((el) => el.onclick = () => openTrain(el.dataset.n));
  } catch (e) { $('#btOut').innerHTML = \`<div class="card b-bad">\${esc(e.message)}</div>\`; }
};

/* ============ search ============ */
let sT, sIdx = -1;
$('#q').addEventListener('input', () => { clearTimeout(sT); sT = setTimeout(suggest, 220); });
$('#q').addEventListener('keydown', (e) => {
  const its = $$('#sugg .it');
  if (e.key === 'ArrowDown') { sIdx = Math.min(its.length - 1, sIdx + 1); } else if (e.key === 'ArrowUp') { sIdx = Math.max(0, sIdx - 1); }
  else if (e.key === 'Enter') { (its[sIdx] || its[0])?.click(); return; } else if (e.key === 'Escape') { $('#sugg').style.display = 'none'; return; } else return;
  its.forEach((x, i) => x.classList.toggle('on', i === sIdx)); e.preventDefault();
});
document.addEventListener('click', (e) => { if (!e.target.closest('#sbox')) $('#sugg').style.display = 'none'; });
async function suggest() {
  const v = $('#q').value.trim(); const box = $('#sugg'); sIdx = -1;
  if (!v) { box.style.display = 'none'; return; }
  const items = [];
  if (/^\\d{10}$/.test(v)) items.push({ k: 'p', html: \`<span class="tag p">PNR</span><span class="mono">\${esc(v)}</span><span class="mut sm">check ticket & track</span>\`, go: () => lookupPnr(v) });
  else if (/^\\d{4,5}$/.test(v)) items.push({ k: 't', html: \`<span class="tag t">Train</span><span class="mono">\${esc(v)}</span><span class="mut sm">track live</span>\`, go: () => openTrain(v) });
  try {
    const [tr, st] = await Promise.all([api('search/trains?q=' + encodeURIComponent(v)).catch(() => []), /^\\d+$/.test(v) ? [] : api('search/stations?q=' + encodeURIComponent(v)).catch(() => [])]);
    (Array.isArray(tr) ? tr : tr.trains || []).slice(0, 7).forEach((t) => { const n = t.number || t.trainNumber; if (items.some((i) => i.n === n)) return; items.push({ n, html: \`<span class="tag t">Train</span><span class="num">\${esc(n)}</span><span class="ell grow">\${esc(t.name || t.trainName)}</span>\`, go: () => openTrain(n) }); });
    (Array.isArray(st) ? st : st.stations || []).slice(0, 5).forEach((s) => { const c = s.code || s.stationCode; items.push({ html: \`<span class="tag">Station</span><b class="mono">\${esc(c)}</b><span class="ell grow">\${esc(s.name || s.stationName)}</span>\`, go: () => loadStation(c) }); });
  } catch (_) {}
  if (v !== $('#q').value.trim()) return;
  box.innerHTML = items.map((it, i) => \`<div class="it" data-i="\${i}">\${it.html}</div>\`).join('') || '<div class="it mut">No matches</div>';
  box.style.display = 'block';
  $$('#sugg .it[data-i]').forEach((el) => el.onclick = () => { box.style.display = 'none'; $('#q').blur(); $('#q').value = ''; items[+el.dataset.i].go(); });
}

/* ============ panel / tabs / modal ============ */
function showTab(t) { $$('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.t === t)); $$('.sec').forEach((s) => s.classList.toggle('on', s.id === 's-' + t)); if (t === 'saved') renderSaved(); }
$$('#tabs button').forEach((b) => b.onclick = () => { showTab(b.dataset.t); expandPanel(); });
const panel = $('#panel');
function expandPanel() { if (mobile() && panel.classList.contains('min')) { panel.classList.remove('min'); setTimeout(sheetSnap, 350); } }
function collapsePanel() { panel.classList.add('min'); panel.classList.remove('max'); setTimeout(sheetSnap, 350); }
// drag the sheet: it follows the finger, then snaps to closed (handle only), half or full
let drag = null, noClickUntil = 0;
function sheetSnap() { const h = panel.getBoundingClientRect().height; document.documentElement.style.setProperty('--ph', h + 'px'); }
function startDrag(e) { if (!mobile()) return; drag = { y: e.clientY, h: panel.getBoundingClientRect().height, moved: false, id: e.pointerId, el: e.currentTarget }; }
function moveDrag(e) {
  if (!drag) return; const dy = e.clientY - drag.y;
  if (!drag.moved && Math.abs(dy) < 8) return;
  if (!drag.moved) { drag.moved = true; panel.classList.add('drag'); panel.classList.remove('min', 'max'); }
  panel.style.height = Math.max(30, Math.min(innerHeight * .9, drag.h - dy)) + 'px';
}
function endDrag(e) {
  if (!drag) return; const d = drag; drag = null;
  if (!d.moved) { if (d.el.id === 'grab') { panel.classList.contains('min') ? panel.classList.remove('min') : panel.classList.contains('max') ? panel.classList.remove('max') : panel.classList.add('min'); setTimeout(sheetSnap, 350); } return; }
  const h = panel.getBoundingClientRect().height, v = e.clientY - d.y;
  panel.classList.remove('drag'); panel.style.height = ''; panel.dataset.justDragged = '1'; noClickUntil = Date.now() + 700; setTimeout(() => delete panel.dataset.justDragged, 700);
  const vh = innerHeight; let target = h < vh * .25 ? 'min' : h < vh * .67 ? 'mid' : 'max';
  if (Math.abs(v) > 120 && h < vh * .5 && v > 0) target = 'min';
  panel.classList.toggle('min', target === 'min'); panel.classList.toggle('max', target === 'max');
  setTimeout(sheetSnap, 350);
  e.preventDefault();
}
['#grab', '#tabs'].forEach((s) => $(s).addEventListener('pointerdown', startDrag));
addEventListener('pointermove', moveDrag); addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
addEventListener('click', (e) => { if (Date.now() < noClickUntil || (drag && drag.moved) || panel.classList.contains('min') && e.target.closest?.('#tabs')) { e.stopPropagation(); e.preventDefault(); } }, true);
addEventListener('resize', sheetSnap);
function openModal(h) { $('#mbox').innerHTML = h; $('#modal').classList.add('on'); }
function closeModal() { $('#modal').classList.remove('on'); }
$('#modal').onclick = (e) => { if (e.target.id === 'modal') closeModal(); };
function updateUrl() { if (!selLive) return; const u = new URL(location.href); u.searchParams.set('t', selLive.number); if (selLive.startDate) u.searchParams.set('d', selLive.startDate); history.replaceState(null, '', u); }

/* ============ start ============ */
(async function start() {
  try { const s = await api('status'); setMode(s.mode); } catch (_) { setMode('demo'); }
  await loadFleet();
  setInterval(() => { if (!document.hidden) loadFleet(); }, MODE === 'live' ? 300000 : 30000);
  const P = new URLSearchParams(location.search);
  if (P.get('t')) {
    const j = (P.get('j') || '').split('-');
    openTrain(P.get('t'), P.get('d'), j.length === 2 && j[0] ? { number: P.get('t'), from: j[0], to: j[1], coach: P.get('c'), shared: true } : null);
  } else if (P.get('pnr')) lookupPnr(P.get('pnr'));
  else if (P.get('station')) loadStation(P.get('station'));
  else if (P.has('seats')) { openSeats(null); if (P.get('seats')) loadSeatTrain(P.get('seats')); }
  renderSaved();
  setTimeout(() => $('#splash').classList.add('out'), 900);
  setTimeout(() => $('#splash').remove(), 1600);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
  checkAlerts();
})();
document.addEventListener('visibilitychange', () => { if (!document.hidden) { loadFleet(); refreshSel(); } });
<\/script>
</body>
</html>
`;

// src/assets.js
var MANIFEST = '{"name":"RailTrack India \u2014 Live Train Tracker","short_name":"RailTrack","start_url":"/","scope":"/","display":"standalone","background_color":"#0b1020","theme_color":"#0b1020","orientation":"portrait","description":"Watch Indian trains move live, track by PNR and share live links.","icons":[{"src":"/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png"},{"src":"/icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}';
var SW = "const C='railtrack-v1';\nself.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/icon-192.png','/manifest.webmanifest'])))});\nself.addEventListener('activate',e=>e.waitUntil(clients.claim()));\nself.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;\n if(u.pathname.startsWith('/api/'))return;\n if(u.origin===location.origin&&(e.request.mode==='navigate'||u.pathname==='/')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('/',cp));return r}).catch(()=>caches.match('/')));return}\n if(/cdnjs|fonts|basemaps|arcgisonline|openrailwaymap/.test(u.host)||u.origin===location.origin){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})))}});\nself.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('/')))});";
var ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#0b1020"/><rect x="6" y="3" width="12" height="13" rx="3.5" fill="#ff7a1a"/><rect x="8" y="5.5" width="8" height="4" rx="1.2" fill="#0b1020"/><circle cx="9.3" cy="13" r="1.1" fill="#fff"/><circle cx="14.7" cy="13" r="1.1" fill="#fff"/><path d="M9 17l-2 3M15 17l2 3" stroke="#ff7a1a" stroke-width="1.8" stroke-linecap="round"/></svg>';
var PNG = { "/icon-192.png": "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", "/icon-512.png": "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", "/icon-maskable.png": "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" };

// src/worker.js
var API = "https://api.railradar.in";
var mem = /* @__PURE__ */ new Map();
var stats = { calls: 0, since: (/* @__PURE__ */ new Date()).toISOString(), lastError: null };
var DEFAULT_FLEET = "12951,12952,12301,12302,22691,12423,12425,22436,22439,12627";
var json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", ...extra } });
var staleReq = (key) => new Request("https://cache.railtrack/stale/" + encodeURIComponent(key));
var stale = /* @__PURE__ */ new Map();
async function cached(key, ttlSec, fn) {
  const hit = mem.get(key);
  if (hit && hit.exp > Date.now()) return hit.body;
  const cacheReq = new Request("https://cache.railtrack/" + encodeURIComponent(key));
  try {
    const c = await caches.default.match(cacheReq);
    if (c) {
      const body2 = await c.json();
      mem.set(key, { exp: Date.now() + ttlSec * 1e3, body: body2 });
      return body2;
    }
  } catch (_) {
  }
  const body = await fn();
  if (body && body.success !== false) {
    mem.set(key, { exp: Date.now() + ttlSec * 1e3, body });
    if (mem.size > 800) mem.delete(mem.keys().next().value);
    stale.set(key, body);
    if (stale.size > 800) stale.delete(stale.keys().next().value);
    try {
      await caches.default.put(cacheReq, new Response(JSON.stringify(body), { headers: { "cache-control": `max-age=${ttlSec}` } }));
      await caches.default.put(staleReq(key), new Response(JSON.stringify(body), { headers: { "cache-control": "max-age=604800" } }));
    } catch (_) {
    }
    return body;
  }
  if (body && (body.busy || body.status === 429 || body.status >= 500)) {
    let old = stale.get(key);
    if (!old) {
      try {
        const c = await caches.default.match(staleReq(key));
        if (c) old = await c.json();
      } catch (_) {
      }
    }
    if (old) return { ...old, stale: true, busy: true };
  }
  return body;
}
var busy = { until: 0 };
var ipHits = /* @__PURE__ */ new Map();
function quotaLow(env) {
  if (Date.now() < busy.until) return true;
  const rl = stats.rateLimit || {};
  const month = +rl["x-ratelimit-remaining-month"], minute = +rl["x-ratelimit-remaining-min"];
  const reserve = +(env.QUOTA_RESERVE || 1e3);
  return Number.isFinite(month) && month <= reserve || Number.isFinite(minute) && minute <= 3;
}
function ipOver(env, ip) {
  if (!ip) return false;
  const now = Date.now(), lim = +(env.IP_LIMIT || 80);
  let h = ipHits.get(ip);
  if (!h || h.reset < now) {
    h = { reset: now + 6e5, n: 0 };
    ipHits.set(ip, h);
    if (ipHits.size > 5e3) ipHits.delete(ipHits.keys().next().value);
  }
  return ++h.n > lim;
}
var BUSY = { success: false, busy: true, status: 503, error: { code: "BUSY", message: "RailTrack is very busy right now. Showing the latest saved data \u2014 please try again in a few minutes." } };
async function rr(env, path) {
  if (quotaLow(env) || ipOver(env, env.__ip)) {
    stats.busyHits = (stats.busyHits || 0) + 1;
    return { ...BUSY };
  }
  stats.calls++;
  const r = await fetch(API + path, { headers: { Authorization: `Bearer ${env.RAILRADAR_KEY}`, "X-Api-Key": env.RAILRADAR_KEY, accept: "application/json" } });
  const rl = {};
  r.headers.forEach((v, k) => {
    if (/rate|quota|remaining|limit|usage/i.test(k)) rl[k] = v;
  });
  if (Object.keys(rl).length) stats.rateLimit = rl;
  let body;
  try {
    body = await r.json();
  } catch (_) {
    body = { success: false, error: { code: "BAD_RESPONSE", message: `RailRadar returned HTTP ${r.status}` } };
  }
  if (!r.ok && body.success !== false) body = { success: false, error: { code: String(r.status), message: body?.message || `HTTP ${r.status}` } };
  if (r.status === 429) busy.until = Date.now() + 12e4;
  if (body.success === false) {
    body.status = r.status;
    stats.lastError = { at: (/* @__PURE__ */ new Date()).toISOString(), ...body.error };
  }
  return body;
}
var ok = (data, mode) => ({ success: true, mode, data });
var fb = (b, mode, demoFn) => {
  if (b && b.busy && b.success === false) {
    const d = demoFn();
    if (d) return { success: true, mode: "demo", busy: true, data: d };
  }
  return { ...b, mode };
};
var notFound = (msg) => ({ success: false, error: { code: "NOT_FOUND", message: msg } });
async function handleApi(url, env, ctx) {
  const live = !!env.RAILRADAR_KEY && env.DEMO !== "1" && url.searchParams.get("demo") !== "1";
  const mode = live ? "live" : "demo";
  const p = url.pathname.replace(/^\/api\//, "").split("/").map(decodeURIComponent);
  const q = url.searchParams;
  const lang = q.get("lang") ? `&lang=${encodeURIComponent(q.get("lang"))}` : "";
  const clean = (s) => String(s || "").replace(/[^\w\-/ ]/g, "").trim();
  switch (p[0]) {
    case "status":
      return { success: true, mode, data: { mode, calls: stats.calls, since: stats.since, lastError: stats.lastError, rateLimit: stats.rateLimit || null, busy: quotaLow(env), busyHits: stats.busyHits || 0, fleetTtl: +(env.FLEET_TTL || 1800) } };
    case "live": {
      const n = clean(p[1]);
      const date = /^\d{4}-\d{2}-\d{2}$/.test(q.get("date") || "") ? q.get("date") : "";
      if (!live) {
        const d = demoLive(n, date);
        return d ? ok(d, mode) : notFound(`Train ${n} isn't in the demo network. Try 12951, 12301 or 22436.`);
      }
      const ttl = +(env.LIVE_TTL || 60);
      const b = await cached(`live:${n}:${date}:${lang}`, ttl, () => rr(env, `/v1/trains/${encodeURIComponent(n)}/live?includeCoordinates=true${date ? `&date=${date}` : ""}${lang}`));
      return fb(b, mode, () => demoLive(n, date));
    }
    case "route": {
      const n = clean(p[1]);
      if (!live) {
        const d = demoRoute(n);
        return d ? ok(d, mode) : notFound("No route");
      }
      const b = await cached(`route:${n}`, 7 * 86400, () => rr(env, `/v1/trains/${encodeURIComponent(n)}/route?stops=true&format=geojson`));
      return fb(b, mode, () => demoRoute(n));
    }
    case "train": {
      const n = clean(p[1]);
      if (!live) {
        const d = demoLive(n);
        return d ? ok({ train: d.train, route: d.route }, mode) : notFound("No train");
      }
      const b = await cached(`train:${n}`, 86400, () => rr(env, `/v1/trains/${encodeURIComponent(n)}`));
      return { ...b, mode };
    }
    case "pnr": {
      const pnr = String(p[1] || "").replace(/\D/g, "");
      if (!/^\d{10}$/.test(pnr)) return { success: false, error: { code: "BAD_PNR", message: "A PNR is exactly 10 digits." } };
      if (!live) return ok(demoPnr(pnr), mode);
      const b = await cached(`pnr:${pnr}`, 180, () => rr(env, `/v1/pnr/${pnr}`));
      return { ...b, mode };
    }
    case "seats":
    case "fare": {
      const n = clean(p[1]);
      const from = clean(q.get("from")).toUpperCase(), to = clean(q.get("to")).toUpperCase();
      const date = /^\d{4}-\d{2}-\d{2}$/.test(q.get("date") || "") ? q.get("date") : "";
      const cls = clean(q.get("cls")).toUpperCase(), quota = (clean(q.get("quota")) || "GN").toUpperCase();
      if (!from || !to || !date || !cls) return { success: false, error: { code: "BAD_INPUT", message: "Pick boarding, destination, date and class." } };
      if (!live) {
        const d = p[0] === "seats" ? demoSeats(n, from, to, date, cls, quota) : demoFare(n, from, to, cls, quota);
        return d ? ok(d, mode) : notFound("No such train in the demo network.");
      }
      const qs = `source=${from}&destination=${to}&journeyDate=${date}&classCode=${encodeURIComponent(cls)}&quotaCode=${quota}`;
      const ttl = p[0] === "seats" ? +(env.SEATS_TTL || 600) : 86400;
      const b = await cached(`${p[0]}:${n}:${qs}`, ttl, () => rr(env, `/v1/trains/${encodeURIComponent(n)}/${p[0]}?${qs}`));
      return { ...b, mode };
    }
    case "station": {
      const c = clean(p[1]).toUpperCase();
      if (!live) {
        const d = demoStationLive(c);
        return d ? ok(d, mode) : notFound(`Station ${c} isn't in the demo network. Try NDLS, BCT or HWH.`);
      }
      const b = await cached(`station:${c}`, 120, () => rr(env, `/v1/stations/${encodeURIComponent(c)}/live?hoursAhead=6${lang}`));
      return fb(b, mode, () => demoStationLive(c));
    }
    case "between": {
      const f = clean(p[1]).toUpperCase(), t = clean(p[2]).toUpperCase();
      if (!live) return ok(demoBetween(f, t), mode);
      const b = await cached(`between:${f}:${t}`, 6 * 3600, () => rr(env, `/v1/trains/between/${encodeURIComponent(f)}/${encodeURIComponent(t)}`));
      return fb(b, mode, () => demoBetween(f, t));
    }
    case "search": {
      const kind = p[1] === "stations" ? "stations" : "trains";
      const term = clean(q.get("q")).slice(0, 40);
      if (!live) return ok(kind === "stations" ? demoSearchStations(term) : demoSearchTrains(term), mode);
      if (term.length < 2) return ok([], mode);
      const b = await cached(`search:${kind}:${term.toLowerCase()}`, 86400, () => rr(env, `/v1/lookup/search/${kind}?q=${encodeURIComponent(term)}&query=${encodeURIComponent(term)}`));
      return fb(b, mode, () => kind === "stations" ? demoSearchStations(term) : demoSearchTrains(term));
    }
    case "all": {
      if (!live) return ok({ at: Date.now(), trains: [] }, mode);
      const ttl = +(env.ALLMAP_TTL || 300);
      const b = await cached("allmap:v1", ttl, async () => {
        const raw = await rr(env, "/v1/legacy/trains/live-map");
        if (!raw || raw.success === false) return raw;
        const list = Array.isArray(raw.data) ? raw.data : raw.data?.trains || [];
        const at = Date.parse(raw.meta?.timestamp || "") || Date.now();
        const n = (v) => v == null || v === "" ? null : +v;
        const trains = [];
        for (const t of list) {
          const la1 = n(t.current_lat), ln1 = n(t.current_lng);
          if (la1 == null || ln1 == null || !isFinite(la1) || !isFinite(ln1) || !la1 && !ln1) continue;
          let la2 = n(t.next_lat), ln2 = n(t.next_lng);
          if (la2 == null || ln2 == null || !isFinite(la2) || !la2 && !ln2) {
            la2 = la1;
            ln2 = ln1;
          }
          const dep = n(t.departure_minutes), arr = n(t.next_arrival_minutes), el = n(t.mins_since_dep);
          let f0 = 0, rate = 0;
          if (dep != null && arr != null && el != null && arr > dep) {
            rate = 1 / (arr - dep);
            f0 = Math.max(0, Math.min(0.95, (el - dep) * rate));
          }
          const r5 = (x) => Math.round(x * 1e5) / 1e5;
          trains.push([String(t.train_number || ""), t.train_name || "", t.type || "", t.current_station || "", t.current_station_name || "", r5(la1), r5(ln1), t.next_station || "", t.next_station_name || "", r5(la2), r5(ln2), Math.round(f0 * 1e3) / 1e3, Math.round(rate * 1e4) / 1e4]);
        }
        return { success: true, data: { at, count: trains.length, trains } };
      });
      if (q.get("raw") === "1") return { success: true, sample: (await rr(env, "/v1/legacy/trains/live-map")).data?.slice?.(0, 3) };
      return { ...b, mode };
    }
    case "fleet": {
      if (!live) return ok({ updated: (/* @__PURE__ */ new Date()).toISOString(), trains: demoFleet() }, mode);
      const ttl = +(env.FLEET_TTL || 1800);
      const list = (env.FLEET_TRAINS || DEFAULT_FLEET).split(",").map((s) => s.trim()).filter(Boolean).slice(0, 40);
      const trains = [];
      await Promise.all(list.map(async (n) => {
        const lb = await cached(`fleetlive:${n}`, ttl, () => rr(env, `/v1/trains/${n}/live?includeCoordinates=true`));
        if (!lb?.success || !lb.data) return;
        const st = String(lb.data.status || "").toLowerCase();
        if (/not.?started|cancel/.test(st)) return;
        trains.push(fleetItem(lb.data, null));
      }));
      if (!trains.length && quotaLow(env)) return { success: true, mode: "demo", busy: true, data: { updated: (/* @__PURE__ */ new Date()).toISOString(), trains: demoFleet() } };
      return ok({ updated: (/* @__PURE__ */ new Date()).toISOString(), trains, note: `Live positions refresh every ${Math.round(ttl / 60)} min; in between, each train moves along its track by its timetable and latest delay.` }, mode);
    }
  }
  return notFound("Unknown endpoint");
}
function shareMeta(url) {
  const t = (url.searchParams.get("t") || "").replace(/\D/g, "").slice(0, 6);
  if (!t) return app_default;
  const title = `Track train ${t} live \u2014 RailTrack India`;
  return app_default.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`).replace("<!--OG-->", `<meta property="og:title" content="${title}"><meta property="og:description" content="Tap to see where train ${t} is right now, its delay and arrival times."><meta name="twitter:card" content="summary">`);
}
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" } });
    if (url.pathname.startsWith("/api/")) {
      try {
        const body = await handleApi(url, { ...env, __ip: request.headers.get("cf-connecting-ip") || "" }, ctx);
        const status = body.success === false ? body.status || (body.error?.code === "NOT_FOUND" ? 404 : 400) : 200;
        return json(body, status, { "cache-control": "no-store" });
      } catch (e) {
        return json({ success: false, error: { code: "SERVER", message: String(e?.message || e) } }, 500);
      }
    }
    if (url.pathname === "/manifest.webmanifest") return new Response(MANIFEST, { headers: { "content-type": "application/manifest+json" } });
    if (url.pathname === "/sw.js") return new Response(SW, { headers: { "content-type": "text/javascript", "cache-control": "no-cache" } });
    if (PNG[url.pathname]) return new Response(Uint8Array.from(atob(PNG[url.pathname]), (c) => c.charCodeAt(0)), { headers: { "content-type": "image/png", "cache-control": "max-age=604800" } });
    if (url.pathname === "/icon.svg") return new Response(ICON_SVG, { headers: { "content-type": "image/svg+xml", "cache-control": "max-age=86400" } });
    return new Response(shareMeta(url), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
  }
};
export {
  worker_default as default
};

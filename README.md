# 🚆 RailTrack India — live train tracker

![RailTrack live map of India's trains](docs/live-map.jpg)

RailTrack shows India's trains moving live on a map, finds your train from a PNR, and lets you share a live tracking link with family on WhatsApp — so the person picking you up at the station knows exactly when you'll arrive.

## What it does
- **Live map of trains across India**, animated along real tracks and coloured by delay (green on time, amber late, red 30+ min late)
- **Track any train** by number or name: speed, next station and ETA, delay, platform, and a stop-by-stop timeline
- **PNR lookup**: your train, coach and berth, where your coach stops on the platform, then live tracking with your boarding and destination stations highlighted
- **Share a live link** (WhatsApp, QR code or copy). Friends watch the train move without an app or login. Links never contain the PNR.
- **Arrival alerts** (notification, sound, vibration) before your station
- **Seat availability** check, with a hand-off to IRCTC to book
- Live station boards, trains between two stations, journey replay, follow-the-train camera, dark / light / satellite maps
- Saved trains and trips, recent searches, installable on Android and iPhone, app shell works offline

## How it's built
- A single **Cloudflare Worker** (`worker.js`) serves the app and talks to the data API, so there's no separate server to run
- Live data from the **RailRadar** API, cached at the edge (train 60 s, map 15 min, routes 7 days) so many users share each API call
- **Leaflet** maps with Esri and OpenRailwayMap layers
- A Progressive Web App: installable, with an offline app shell

## Run your own copy
Without a key the app runs a realistic **demo network** (32 trains on real routes), so you can try it straight away.

To use live data, get your own key from RailRadar and add it as a secret named `RAILRADAR_KEY` on your Worker:
Cloudflare dashboard → Workers & Pages → railtrack → Settings → Variables and Secrets → Add → Type: Secret → Name `RAILRADAR_KEY` → paste your key → Deploy.
No key is stored in this repository.

Rebuild from source: `npm i esbuild`, then `node build.mjs` (sources are in `src/`). Deploy with `npx wrangler deploy`.

## About
Feel free to use, copy and build on this code (MIT licence). Deploy your own copy on Cloudflare with your own RailRadar key.

Built by **Prathap Ramachandran** (Scrum Master / Project Manager), who took it from idea to a working product using AI-assisted development.
Not affiliated with Indian Railways, IRCTC or RailRadar.

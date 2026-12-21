import fs from 'fs';
const b64 = (f) => fs.readFileSync(f).toString('base64');
const manifest = JSON.stringify({
  name: 'RailTrack India — Live Train Tracker', short_name: 'RailTrack', start_url: '/', scope: '/', display: 'standalone',
  background_color: '#0b1020', theme_color: '#0b1020', orientation: 'portrait',
  description: 'Watch Indian trains move live, track by PNR and share live links.',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
});
const sw = `const C='railtrack-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/icon-192.png','/manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.pathname.startsWith('/api/'))return;
 if(u.origin===location.origin&&(e.request.mode==='navigate'||u.pathname==='/')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('/',cp));return r}).catch(()=>caches.match('/')));return}
 if(/cdnjs|fonts|basemaps|arcgisonline|openrailwaymap/.test(u.host)||u.origin===location.origin){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('/')))});`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#0b1020"/><rect x="6" y="3" width="12" height="13" rx="3.5" fill="#ff7a1a"/><rect x="8" y="5.5" width="8" height="4" rx="1.2" fill="#0b1020"/><circle cx="9.3" cy="13" r="1.1" fill="#fff"/><circle cx="14.7" cy="13" r="1.1" fill="#fff"/><path d="M9 17l-2 3M15 17l2 3" stroke="#ff7a1a" stroke-width="1.8" stroke-linecap="round"/></svg>`;
fs.writeFileSync('src/assets.js', `export const MANIFEST=${JSON.stringify(manifest)};
export const SW=${JSON.stringify(sw)};
export const ICON_SVG=${JSON.stringify(svg)};
export const PNG={'/icon-192.png':${JSON.stringify(b64('icon-192.png'))},'/icon-512.png':${JSON.stringify(b64('icon-512.png'))},'/icon-maskable.png':${JSON.stringify(b64('icon-maskable.png'))}};\n`);
const { build } = await import('esbuild');
await build({ entryPoints: ['src/worker.js'], bundle: true, format: 'esm', outfile: 'worker.js', loader: { '.html': 'text' }, target: 'es2022', legalComments: 'none' });
console.log('built', fs.statSync('worker.js').size, 'bytes');

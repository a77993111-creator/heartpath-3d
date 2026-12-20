// HeartPath 3D service worker — offline cache. Bump VERSION when index.html changes.
const VERSION = 'heartpath-v3.5-202612201534';
const CORE = ['./', 'index.html', 'anat.bin', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'icon-maskable-192.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Cache-first (app is one 5.6 MB file); refresh in background so next launch gets updates.
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(r, {ignoreSearch: true}) || (r.mode === 'navigate' ? await c.match('index.html') : null);
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || new Response('Offline', {status: 503});
  }));
});

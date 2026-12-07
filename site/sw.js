/* Savoiré AI v2.1 — service worker
   Strategy:
   • App shell (html/css/js/logo) → stale-while-revalidate, so the dashboard
     still opens on a 2G train ride.
   • /api/*                       → never cached (credits must stay honest).
   • Offline navigation           → falls back to the cached dashboard. */
const VERSION = 'savoire-v2.1.0';
const SHELL = VERSION + '-shell';
const ASSETS = [
  '/dashboard', '/dashboard.html', '/', '/index.html',
  '/style.css', '/style-v21.css',
  '/app.js', '/payments.js', '/v21-voice.js', '/v21-wizard.js', '/v21-ask.js',
  '/clogo.png', '/clogo-192.png', '/clogo-512.png', '/manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    // addAll fails the whole install if one URL 404s — add individually instead
    await Promise.all(ASSETS.map((u) => cache.add(u).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;         // Firebase / CDN: passthrough
  if (url.pathname.startsWith('/api/')) return;            // never cache API

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(SHELL);
        cache.put(req, fresh.clone()).catch(() => {});
        return fresh;
      } catch (err) {
        return (await caches.match(req)) ||
               (await caches.match('/dashboard')) ||
               (await caches.match('/dashboard.html')) ||
               new Response('<h1>Savoiré AI is offline</h1><p>Reconnect to keep studying.</p>',
                            { headers: { 'Content-Type': 'text/html' }, status: 200 });
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const cached = await caches.match(req);
    const network = fetch(req).then((res) => {
      if (res && res.ok) caches.open(SHELL).then((c) => c.put(req, res.clone())).catch(() => {});
      return res;
    }).catch(() => null);
    return cached || (await network) || new Response('', { status: 504 });
  })());
});

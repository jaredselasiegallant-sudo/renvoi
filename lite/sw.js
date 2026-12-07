const VERSION = '1.1.0-20261207114825';
const CACHE = `renvoi-lite-${VERSION}`;
const SHELL = [
  './',
  './index.html',
  './gallery.html',
  './manifest.webmanifest',
  './assets/tokens.css',
  './assets/base.css',
  './assets/components.css',
  './assets/app.css',
  './assets/app.js',
  './assets/gallery.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/maskable-512.png',
  './assets/fonts/inter-latin.woff2',
  './assets/fonts/source-serif-4-600-latin.woff2',
];

self.addEventListener('install', event => {
  // Cache each file on its own so one missing asset cannot leave the whole
  // offline shell empty (addAll is all-or-nothing).
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(SHELL.map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('renvoi-lite-') && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Network first so a deployed update is picked up, cache fallback for offline.
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {});
      }
      return response;
    } catch {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const shell = await caches.match('./index.html');
        if (shell) return shell;
      }
      return new Response('Renvoi Lite is offline and this resource is not cached.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain' },
      });
    }
  })());
});

const CACHE_NAME = 'weather-app-v2';
const ASSETS = [
  '/',
  '/static/style.css',
  '/static/script.js',
  '/static/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => key !== CACHE_NAME && caches.delete(key)))
    ).catch(() => {})
  );
  // Use .catch() instead of try-catch since clients.claim() returns a Promise
  self.clients.claim().catch(() => {});
});

self.addEventListener('fetch', (event) => {
  // Skip caching for browser extension requests to avoid "Receiving end does not exist" errors
  if (event.request.url.startsWith('chrome-extension://')) return;

  if (event.request.url.includes('/api/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request)).catch(() => fetch(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((res) => {
        try {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        } catch (_) {}
        return res;
      }).catch(() => new Response('Offline', { status: 503 }))
    ).catch(() => fetch(event.request).catch(() => new Response('Offline', { status: 503 })))
  );
});

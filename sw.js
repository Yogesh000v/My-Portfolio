const CACHE_NAME = 'yogesh-clean-ui-v139';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=139',
  './apple.css?v=139',
  './script.js?v=139',
  './portfolio-plus.js?v=133',
  './motion-engine.js?v=137',
  './stone-intro.js?v=133',
  './pendant-lights.js?v=133',
  './avatar-scene.js?v=134',
  './astronaut-scene.js?v=138',
  './resume-presenter.js?v=134',
  './sky.js?v=139',
  './enhancements.js?v=139',
  './assets/astronaut-still.svg',
  './manifest.webmanifest',
  './Yogesh_Kumar_Resume.pdf?v=113',
  './404.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const acceptsHtml = (request.headers.get('accept') || '').includes('text/html');
  if (request.mode === 'navigate' || acceptsHtml) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(request))
  );
});

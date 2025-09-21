const CACHE_NAME = 'ahmed-portfolio-v1';
const urlsToCache = [
  '/',
  '/about',
  '/skills', 
  '/projects',
  '/contact',
  '/WhatsApp Image 2025-09-21 at 19.32.16_326dcdd3.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});
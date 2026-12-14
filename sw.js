const CACHE_NAME = 'lock-in-pwa-v5';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.registration.unregister())
  );
});

/* No fetch handler. A network-only respondWith blocked the first paint
   and left a white screen. Old caches are deleted above so a previous
   worker cannot keep serving the old app. */

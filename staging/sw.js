const CACHE_NAME = 'lock-in-staging-v6';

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

/* No fetch handler. respondWith(fetch(..., {cache:'no-store'})) made every
   home-screen open wait on the network before the first pixel, which is
   the white gap. The browser may use its own cache; the page's version
   check reloads when a newer APP_VERSION is published. Old caches are
   deleted above so a previous worker cannot keep serving a stale build. */

/* Lock In service worker (3.5.0, Workbox).
   Network-first for the page itself so the phone always gets the newest
   version when online; cache falls back when offline. App shell + CDN
   libraries are cached stale-while-revalidate. No user data is cached here. */
importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');
var SW_VERSION = '3.5.0';
workbox.core.setCacheNameDetails({ prefix: 'lockin', suffix: SW_VERSION });
workbox.core.skipWaiting();
workbox.core.clientsClaim();
workbox.precaching.precacheAndRoute([
  { url: 'index.html', revision: SW_VERSION }
]);
workbox.routing.registerRoute(
  function (opts) { return opts.request.destination === 'script' || opts.request.destination === 'style' || opts.request.destination === 'font'; },
  new workbox.strategies.StaleWhileRevalidate({ cacheName: 'lockin-assets-' + SW_VERSION })
);
workbox.routing.registerRoute(
  function (opts) { return opts.request.destination === 'image'; },
  new workbox.strategies.CacheFirst({ cacheName: 'lockin-images-' + SW_VERSION, plugins: [new workbox.expiration.ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 30 * 24 * 60 * 60 })] })
);
workbox.routing.registerRoute(
  function (opts) { return opts.request.mode === 'navigate'; },
  new workbox.strategies.NetworkFirst({ cacheName: 'lockin-pages-' + SW_VERSION, networkTimeoutSeconds: 3 })
);

/* Kevin Mandin site service worker (PWA).
   - Navigations / HTML: network-first, fall back to cached index.html when offline.
   - Icons, photo, maple leaf background: cache-first (from precache).
   - skyline.mp4 (and any range request) is never cached; it always goes to the network.
   Bump CACHE_VERSION whenever cached files change. */
var CACHE_VERSION = 'km-pwa-v5';
var CACHE_NAME = 'km-site-' + CACHE_VERSION;
var OFFLINE_PAGE = '/index.html';

var PRECACHE = [
  '/index.html',
  '/photo.jpg',
  '/maple-leaf.jpg',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/favicon-32.png',
  '/manifest.webmanifest'
];

var CACHE_FIRST_FILES = [
  '/photo.jpg',
  '/maple-leaf.jpg',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/favicon-32.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // cache: 'reload' bypasses the HTTP cache so we precache fresh copies
      return Promise.all(PRECACHE.map(function (url) {
        return fetch(new Request(url, { cache: 'reload' })).then(function (res) {
          if (!res.ok) throw new Error('Precache failed: ' + url + ' (' + res.status + ')');
          return cache.put(url, res);
        });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf('km-site-') === 0 && key !== CACHE_NAME) return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isHtmlRequest(request, url) {
  if (request.mode === 'navigate') return true;
  if (url.pathname === '/' || /\.html?$/i.test(url.pathname)) return true;
  var accept = request.headers.get('accept') || '';
  return accept.indexOf('text/html') !== -1;
}

function networkFirst(request) {
  return fetch(request).then(function (response) {
    if (response && response.ok && response.type === 'basic') {
      var copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) { cache.put(OFFLINE_PAGE, copy); });
    }
    return response;
  }).catch(function () {
    return caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(OFFLINE_PAGE);
    }).then(function (cached) {
      return cached || new Response('You are offline.', {
        status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    });
  });
}

function cacheFirst(request, pathname) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(pathname).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          cache.put(pathname, response.clone());
        }
        return response;
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;               // fonts etc.: untouched
  if (request.headers.has('range')) return;                      // video range requests: network
  if (/\.(mp4|webm|mov|m4v)$/i.test(url.pathname)) return;        // never cache the skyline video
  if (/\.xlsx$/i.test(url.pathname)) return;                     // spreadsheets: network, never the page cache

  if (isHtmlRequest(request, url)) {
    event.respondWith(networkFirst(request));
    return;
  }
  if (CACHE_FIRST_FILES.indexOf(url.pathname) !== -1) {
    event.respondWith(cacheFirst(request, url.pathname));
    return;
  }
  // Everything else (manifest, sw.js, unknown files): default browser behaviour.
});

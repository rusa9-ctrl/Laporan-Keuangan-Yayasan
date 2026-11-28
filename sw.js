// Service worker: kerangka aplikasi disimpan; data selalu diambil dari server.
var V = 'rs-pwa-1';
var ASET = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(ASET); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return; // API Apps Script dan CDN tidak disimpan
  e.respondWith(fetch(req).then(function (r) { var c = r.clone(); caches.open(V).then(function (ca) { ca.put(req, c); }); return r; })
    .catch(function () { return caches.match(req).then(function (m) { return m || caches.match('index.html'); }); }));
});

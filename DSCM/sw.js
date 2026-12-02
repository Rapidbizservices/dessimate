// Pass-through service worker: only so Chrome and Edge offer "Install app"
// for dessimate.com/DSCM. Caches nothing; every request goes to the network.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) { event.respondWith(fetch(event.request)); });

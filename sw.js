const CACHE = 'sprachnotizen';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon.png']))));
// Erst Netz, damit Updates ankommen, sonst die gespeicherte Kopie.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

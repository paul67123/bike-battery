// Keeps a copy of the page on the phone so that it opens without internet.
const CACHE = 'bike-battery';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request('./', { cache: 'reload' }))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const update = fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put('./', r.clone());
    return r;
  });
  e.waitUntil(update.catch(() => {}));
  e.respondWith(caches.match('./').then(hit => hit || update));
});

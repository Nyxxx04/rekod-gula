// Internet dahulu, salinan tersimpan jika tiada talian. Rekod kesihatan tidak pernah dihantar.
const C = 'gula-v1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
const FONT = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gula-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !(r.url.startsWith(self.registration.scope) || FONT.test(r.url))) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, copy))); }
    return res;
  }).catch(async () => (await caches.match(r)) || (r.mode === 'navigate' && await caches.match('./')) || Response.error()));
});

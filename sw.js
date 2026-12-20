/* fhone service worker. Lives at /fhone/sw.js, so it can only control /fhone/*.
   It never touches the root site (easylandx.github.io) or other apps such as /zenit/ or /bugle/. */
const CACHE = 'fhone-v1';
const SCOPE = '/fhone/';
const ASSETS = [SCOPE, SCOPE + 'index.html', SCOPE + 'manifest.webmanifest', SCOPE + 'favicon.ico',
  SCOPE + 'icons/icon-192.png', SCOPE + 'icons/icon-512.png', SCOPE + 'icons/maskable-192.png',
  SCOPE + 'icons/maskable-512.png', SCOPE + 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('fhone-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(SCOPE)) return;
  if (r.mode === 'navigate') {   // network first, fall back to cached app shell when offline
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(SCOPE, cp)); return res })
      .catch(() => caches.match(SCOPE).then(m => m || caches.match(SCOPE + 'index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)) } return res }).catch(() => m);
    return m || net;
  }));
});

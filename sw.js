/* ── EloMath — Service Worker v1.2 ──────────────────────────────────────────
   Cache-First pour les assets statiques, Network-First pour le HTML.
   L'app fonctionne 100% hors-ligne après la première visite.
   ─────────────────────────────────────────────────────────────────────────── */

const CACHE = 'elomath-v2';

const PRECACHE = [
  '/',
  '/index.html',
  '/calcul-mental.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(r => { caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(r => {
        if (r && r.status === 200) caches.open(CACHE).then(c => c.put(e.request, r.clone()));
        return r;
      });
    })
  );
});

// Push notifications support
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : { title: 'EloMath', body: 'Jouez maintenant !' };
  e.waitUntil(
    self.registration.showNotification(data.title || 'EloMath 🧠', {
      body: data.body || "Votre série vous attend !",
      icon: '/icon-192.png',
      badge: '/icon-192.png',
    })
  );
});

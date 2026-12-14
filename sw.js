// Service worker : l'appli fonctionne hors ligne.
// Stratégie « réseau d'abord » : en ligne on a toujours la dernière version, hors ligne on utilise le cache.
// Pense à incrémenter VERSION quand tu modifies la liste des fichiers.

const VERSION = 'v8';
const CACHE = `pocoapoco-${VERSION}`;
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './css/style.css',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png',
  './js/app.js', './js/theme.js', './js/storage.js', './js/srs.js', './js/grade.js', './js/speech.js', './js/ui.js',
  './js/views/home.js', './js/views/vocab.js', './js/views/session.js', './js/views/lessons.js',
  './js/views/exercises.js', './js/views/settings.js', './js/views/practice.js',
  './js/data/vocab.js', './js/data/lessons.js', './js/data/exercises.js',
  './js/data/vocab-2.js', './js/data/lessons-2.js', './js/data/exercises-2.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('pocoapoco-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  // Même origine : on revalide toujours auprès du serveur pour ne jamais servir une vieille version.
  const sameOrigin = new URL(req.url).origin === self.location.origin;
  e.respondWith(
    fetch(req, sameOrigin ? { cache: 'no-cache' } : undefined)
      .then(res => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html')))
  );
});

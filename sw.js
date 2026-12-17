const CACHE_NAME = 'compraya-vcard-v2';
const ASSETS = ['./', './index.html', './manifest.json', './avrilstore-logo.png', './neno-perfil.webp'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});

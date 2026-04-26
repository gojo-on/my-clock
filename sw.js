const cacheName = 'gojo-clock-v1';
const assets = [
  '/',
  '/index.html',
  '/offlinehtml.html',
  '/style.css',
  '/script.js',
  '/manifest.json'
];

// O'rnatish va keshga saqlash
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      cache.addAll(assets);
    })
  );
});

// Oflayn rejimda keshdan olish
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});

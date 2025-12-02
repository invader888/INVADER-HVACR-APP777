// Simple cache-first service worker for V12.5
const CACHE_NAME = 'invader-hvacr-v12_5';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './matrix.js',
  './manifest.json',
  './sw-register.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

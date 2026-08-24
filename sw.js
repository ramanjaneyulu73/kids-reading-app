const CACHE_NAME = 'kids-reader-v10';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './css/app.css',
    './css/exercises.css',
    './css/animations.css',
    './js/app.js',
    './js/sound-effects.js',
    './js/speech-engine.js',
    './js/storage.js',
    './js/confetti.js',
    './js/exercises-engine.js',
    './js/content-ukg.js',
    './js/content-class1.js',
    './js/content-class2.js',
    './js/ai-helper.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            return cachedResponse || fetch(event.request);
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

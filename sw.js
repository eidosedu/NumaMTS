/* ============================================================================
   NUMAMTS - SERVICE WORKER OFFLINE-FIRST (sw.js — v1)
   CACHE-FIRST PARA BGs, IMAGENS, ÁUDIOS, FONTES E SCRIPTS • NETWORK-FIRST HTML
   ============================================================================ */
const CACHE_NAME = 'numamts-offline-v1.0.1';

const CORE_SHELL_URLS = [
    './',
    './index.html',
    './style.css',
    './animations.css',
    './avatar/avatar-studio.css',
    './database.js',
    './animations.js',
    './avatar/avatar-parts.js',
    './avatar/avatar-studio.js',
    './auth.js',
    './sync.js',
    './app.js',
    './manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => Promise.allSettled(CORE_SHELL_URLS.map(u => cache.add(u))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    if (res && res.ok) {
                        const clone = res.clone();
                        caches.open(CACHE_NAME).then(c => c.put(req, clone)).catch(() => {});
                    }
                    return res;
                })
                .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
        );
        return;
    }

    event.respondWith(
        caches.match(req, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            return fetch(req).then((networkRes) => {
                if (networkRes && networkRes.ok) {
                    const clone = networkRes.clone();
                    caches.open(CACHE_NAME).then(c => c.put(req, clone)).catch(() => {});
                }
                return networkRes;
            });
        })
    );
});

// Keep separately installed copies of the game isolated on shared hosts.
const SCOPE = self.registration.scope;
const CACHE_PREFIX = 'kasabin-imposter:' + SCOPE + ':';
const CACHE_NAME = CACHE_PREFIX + 'v3';
const ASSETS = [
    'index.html', 'style.css', 'audio.js', 'rules.js', 'script.js', 'utils.js', 'startup.js',
    'logo.png', 'logo-192.png', 'apple-touch-icon.png', 'icon.svg', 'manifest.json'
].map(path => new URL(path, SCOPE).href);

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(names
                .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
                .map(name => caches.delete(name))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const asset = request.url === SCOPE ? ASSETS[0] : request.url;
    if (!ASSETS.includes(asset)) return;

    const network = fetch(request);
    event.waitUntil(network.then(async response => {
        if (response.status === 200 && response.type === 'basic' && !response.redirected) {
            const copy = response.clone();
            const cache = await caches.open(CACHE_NAME);
            await cache.put(asset, copy);
        }
    }).catch(() => {}));

    event.respondWith(network.catch(async error => {
        const cached = await caches.match(asset, { cacheName: CACHE_NAME });
        if (cached) return cached;
        throw error;
    }));
});

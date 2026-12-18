// Service worker for the Zalea Games app (scope: /games).
// It lives at the site root so it may control "/games" itself, not only "/games/...".
// Pages: network first, cached copy when offline. Build assets: cache first (their
// names change on every deploy). Pictures, sounds and fonts: cached copy, refreshed
// in the background. Bump VERSION to drop every cache on the next visit.

const VERSION = 'v1';
const PAGES = `zalea-games-pages-${VERSION}`;
const STATIC = `zalea-games-static-${VERSION}`;
const MEDIA = `zalea-games-media-${VERSION}`;
const KEEP = [PAGES, STATIC, MEDIA];
const LIMITS = { [PAGES]: 80, [STATIC]: 400, [MEDIA]: 400 };

const PRECACHE = [
  '/games',
  '/games/app/manifest.webmanifest',
  '/games/app/icon-192.png',
  '/games/app/icon-512.png',
  '/games/app/apple-touch-icon.png',
];

const MEDIA_EXT = /\.(png|jpe?g|gif|webp|avif|svg|ico|mp3|m4a|ogg|wav|webm|woff2?|ttf|json)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => undefined))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('zalea-games-') && !KEEP.includes(key))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  // Partial responses (audio seeking) can't be cached.
  if (request.headers.has('range')) return;

  const url = new URL(request.url);
  // Ads, analytics and fonts from other sites go straight to the network.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, PAGES, true));
  } else if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(cacheFirst(request, STATIC));
  } else if (MEDIA_EXT.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request, MEDIA, event));
  } else if (
    url.pathname.startsWith('/games') &&
    (request.headers.get('RSC') === '1' || url.searchParams.has('_rsc'))
  ) {
    // In-app page changes fetch React Server Component data. Links to the rest of
    // the site are prefetched too, but only Games pages need to work offline.
    event.respondWith(networkFirst(request, PAGES, false));
  }
});

async function networkFirst(request, cacheName, isPage) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') {
      await cache.put(request, response.clone());
      trim(cacheName);
    }
    return response;
  } catch (error) {
    const cached = await cache.match(request, { ignoreVary: true });
    if (cached) return cached;
    if (isPage) return offlinePage();
    throw error;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') {
    await cache.put(request, response.clone());
    trim(cacheName);
  }
  return response;
}

async function staleWhileRevalidate(request, cacheName, event) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const refresh = fetch(request)
    .then(async (response) => {
      if (response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
        trim(cacheName);
      }
      return response;
    })
    .catch(() => undefined);
  if (cached) {
    event.waitUntil(refresh);
    return cached;
  }
  const response = await refresh;
  return response || Response.error();
}

async function trim(cacheName) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const extra = keys.length - LIMITS[cacheName];
  for (let i = 0; i < extra; i += 1) await cache.delete(keys[i]);
}

function offlinePage() {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#F26B5B"><title>Offline | Zalea Games</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#fff7f5;color:#3b2420;text-align:center;padding:24px;box-sizing:border-box}main{max-width:420px}img{width:96px;height:96px;border-radius:22px}h1{font-size:1.6rem;margin:20px 0 8px}p{line-height:1.6;margin:0 0 20px}a,button{display:inline-block;min-height:48px;padding:12px 22px;border-radius:999px;border:0;background:#F26B5B;color:#fff;font:600 1rem system-ui,sans-serif;text-decoration:none;cursor:pointer;margin:4px;white-space:nowrap}</style></head><body><main><img src="/games/app/icon-192.png" alt=""><h1>You're offline</h1><p>This game hasn't been opened on this device yet. Games you've played before still work without internet.</p><a href="/games">Go to my games</a><button onclick="location.reload()">Try again</button></main></body></html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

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
// Build files are small and a cached page from an older deploy still needs the
// exact files it was built with, so keep plenty of them. Entries are re-stamped
// on use (see cacheFirst), so only files nobody has opened lately are dropped.
const LIMITS = { [PAGES]: 80, [STATIC]: 1500, [MEDIA]: 400 };
// Slow connections: show the saved page after this long, and keep loading the
// fresh one in the background for next time.
const PAGE_TIMEOUT_MS = 3000;
const AUDIO_EXT = /\.(mp3|m4a|ogg|wav|webm|opus|aac)$/i;

const PRECACHE = [
  '/games/play',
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

  const url = new URL(request.url);
  // Ads, analytics and fonts from other sites go straight to the network.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (request.headers.has('range')) {
    // Browsers ask for <audio> in byte ranges. Serve those from the saved full
    // file so game sounds still play offline; other range requests pass through.
    if (AUDIO_EXT.test(url.pathname)) event.respondWith(rangeFromCache(request, event));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, PAGES, true, event));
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

// Saving is a bonus: a full phone or a broken cache must never cost the child a
// page, picture or sound that did arrive. These two helpers never fail because of
// storage; save() still fails if the connection dropped halfway through the file.
async function find(cacheName, request, options) {
  try {
    const cache = await caches.open(cacheName);
    return await cache.match(request, options);
  } catch (error) {
    return undefined;
  }
}

async function save(cacheName, request, response) {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  } catch (error) {
    // Storage problem or lost connection? Only a lost connection makes this throw.
    await response.clone().arrayBuffer();
    return;
  }
  trim(cacheName).catch(() => undefined);
}

async function networkFirst(request, cacheName, isPage, event) {
  const network = fetch(request).then(async (response) => {
    if (response.ok && response.type === 'basic') {
      await save(cacheName, request, response);
    }
    return response;
  });

  if (isPage) {
    // Don't leave a child staring at a blank screen on a slow connection: if a
    // saved copy exists and the network is slow, show the saved copy.
    const timedOut = new Promise((resolve) => setTimeout(() => resolve('timeout'), PAGE_TIMEOUT_MS));
    try {
      const first = await Promise.race([network, timedOut]);
      if (first !== 'timeout') return first;
      const cached = await find(cacheName, request, { ignoreVary: true });
      if (cached) {
        if (event) event.waitUntil(network.catch(() => undefined));
        return cached;
      }
      return await network;
    } catch (error) {
      const cached = await find(cacheName, request, { ignoreVary: true });
      return cached || offlinePage();
    }
  }

  try {
    return await network;
  } catch (error) {
    const cached = await find(cacheName, request, { ignoreVary: true });
    if (cached) return cached;
    throw error;
  }
}

async function rangeFromCache(request, event) {
  const fullRequest = new Request(request.url);
  const full = await find(MEDIA, fullRequest);
  if (!full) {
    try {
      // Online and not saved yet: play straight from the network, and save the
      // whole file in the background for next time.
      event.waitUntil(
        fetch(fullRequest)
          .then(async (response) => {
            if (response.ok && response.status === 200 && response.type === 'basic') {
              await save(MEDIA, fullRequest, response);
            }
          })
          .catch(() => undefined),
      );
      return await fetch(request);
    } catch (error) {
      return Response.error();
    }
  }
  const body = await full.arrayBuffer();
  const size = body.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!match) return new Response(body, { status: 200, headers: full.headers });
  let start = match[1] === '' ? NaN : Number(match[1]);
  let end = match[2] === '' ? NaN : Number(match[2]);
  if (Number.isNaN(start)) {
    // "bytes=-500" means the last 500 bytes.
    start = Math.max(0, size - (Number.isNaN(end) ? 0 : end));
    end = size - 1;
  } else if (Number.isNaN(end) || end >= size) {
    end = size - 1;
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  const headers = new Headers(full.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(body.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers });
}

async function cacheFirst(request, cacheName) {
  const cached = await find(cacheName, request);
  if (cached) {
    // Re-save so this file counts as recently used and survives trimming.
    const copy = cached.clone();
    caches
      .open(cacheName)
      .then((cache) => cache.put(request, copy))
      .catch(() => undefined);
    return cached;
  }
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') {
    await save(cacheName, request, response);
  }
  return response;
}

async function staleWhileRevalidate(request, cacheName, event) {
  const cached = await find(cacheName, request);
  const refresh = fetch(request)
    .then(async (response) => {
      if (response.ok && response.type === 'basic') {
        await save(cacheName, request, response);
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
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#F26B5B"><title>Offline | Zalea Games</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#fff7f5;color:#3b2420;text-align:center;padding:24px;box-sizing:border-box}main{max-width:420px}img{width:96px;height:96px;border-radius:22px}h1{font-size:1.6rem;margin:20px 0 8px}p{line-height:1.6;margin:0 0 20px}a,button{display:inline-block;min-height:48px;padding:12px 22px;border-radius:999px;border:0;background:#F26B5B;color:#fff;font:600 1rem system-ui,sans-serif;text-decoration:none;cursor:pointer;margin:4px;white-space:nowrap}</style></head><body><main><img src="/games/app/icon-192.png" alt=""><h1>You're offline</h1><p>This game hasn't been opened on this device yet. Games you've played before still work without internet.</p><a href="/games/play">Go to my games</a><button onclick="location.reload()">Try again</button></main></body></html>`;
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

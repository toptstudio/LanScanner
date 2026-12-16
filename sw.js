const CACHE_PREFIX = 'lanscanner_';
const CACHE_NAME = CACHE_PREFIX + 'v3';
const APP_ROOT = new URL('./', self.registration.scope);
const ROOT_URL = APP_ROOT.href;
const INDEX_URL = new URL('index.html', APP_ROOT).href;
const APP_SHELL = [
  new URL('manifest.webmanifest', APP_ROOT).href,
  new URL('icon.svg', APP_ROOT).href,
  new URL('icon-192.png', APP_ROOT).href,
  new URL('icon-512.png', APP_ROOT).href,
  new URL('icon-maskable-512.png', APP_ROOT).href
];

async function cacheOptionalAsset(cache, url) {
  try {
    const response = await fetch(new Request(url, { cache: 'reload' }));
    if (response.ok && response.type === 'basic') {
      await cache.put(url, response);
    }
  } catch {}
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await fetch(new Request(INDEX_URL, { cache: 'reload' }));
    if (!response.ok || response.type !== 'basic') {
      throw new Error('The application shell could not be cached.');
    }
    await cache.put(INDEX_URL, response.clone());
    await cache.put(ROOT_URL, response.clone());
    await Promise.all(APP_SHELL.map((url) => cacheOptionalAsset(cache, url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestURL = new URL(request.url);
  if (
    requestURL.origin !== self.location.origin ||
    !requestURL.href.startsWith(APP_ROOT.href)
  ) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok && response.type === 'basic') {
          try {
            await cache.put(request, response.clone());
            if (requestURL.href === ROOT_URL) {
              await cache.put(ROOT_URL, response.clone());
            }
          } catch {}
        }
        return response;
      } catch {
        return (
          await cache.match(request, { ignoreSearch: true, ignoreVary: true }) ||
          await cache.match(ROOT_URL, { ignoreVary: true }) ||
          await cache.match(INDEX_URL, { ignoreVary: true }) ||
          new Response('This page is not available offline.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })
        );
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true, ignoreVary: true });
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        try {
          await cache.put(request, response.clone());
        } catch {}
      }
      return response;
    } catch {
      return new Response('This resource is not available offline.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

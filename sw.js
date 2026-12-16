const CACHE_PREFIX = 'lanscanner_';
const CACHE_NAME = CACHE_PREFIX + 'v4';
const APP_ROOT = new URL('./', self.registration.scope);
const ROOT_URL = APP_ROOT.href;
const INDEX_URL = new URL('index.html', APP_ROOT).href;
const APP_ASSETS = [
  new URL('manifest.webmanifest', APP_ROOT).href,
  new URL('icon.svg', APP_ROOT).href,
  new URL('icon-192.png', APP_ROOT).href,
  new URL('icon-512.png', APP_ROOT).href,
  new URL('icon-maskable-512.png', APP_ROOT).href
];

async function saveResponse(cache, url, response) {
  if (response && response.ok) {
    try {
      await cache.put(url, response.clone());
    } catch {}
  }
}

async function fetchShell() {
  for (const url of [ROOT_URL, INDEX_URL]) {
    try {
      const response = await fetch(new Request(url, { cache: 'reload' }));
      if (response.ok) return response;
    } catch {}
  }
  throw new Error('LanScanner could not cache its app shell.');
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const shell = await fetchShell();
    await saveResponse(cache, ROOT_URL, shell);
    await saveResponse(cache, INDEX_URL, shell);

    await Promise.all(APP_ASSETS.map(async (url) => {
      try {
        const response = await fetch(new Request(url, { cache: 'reload' }));
        await saveResponse(cache, url, response);
      } catch {}
    }));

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

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok) {
          await saveResponse(cache, request, response);
          if (requestURL.href === ROOT_URL) {
            await saveResponse(cache, ROOT_URL, response);
          }
        }
        return response;
      } catch {
        return (
          await cache.match(request, { ignoreSearch: true, ignoreVary: true }) ||
          await cache.match(ROOT_URL, { ignoreVary: true }) ||
          await cache.match(INDEX_URL, { ignoreVary: true }) ||
          new Response('LanScanner is not available offline yet. Open it online once and let the offline cache finish.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })
        );
      }
    }

    const cached = await cache.match(request, { ignoreSearch: true, ignoreVary: true });
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok) await saveResponse(cache, request, response);
      return response;
    } catch {
      return new Response('This resource is not available offline.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

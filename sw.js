const CACHE_PREFIX = 'lanscanner_';
const CACHE_NAME = CACHE_PREFIX + 'v5';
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

async function fetchShell() {
  let lastError;

  for (const url of [ROOT_URL, INDEX_URL]) {
    try {
      const response = await fetch(new Request(url, { cache: 'reload' }));
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.toLowerCase().includes('text/html')) {
        return response;
      }

      lastError = new Error('App shell request did not return an HTML page: ' + url);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error('LanScanner could not fetch its app shell.');
}

async function cacheOptionalAsset(cache, url) {
  try {
    const response = await fetch(new Request(url, { cache: 'reload' }));
    if (response.ok && response.type !== 'opaque') {
      await cache.put(url, response.clone());
    }
  } catch {}
}

async function cachedAppShell(cache, request) {
  return (
    await cache.match(request, { ignoreSearch: true, ignoreVary: true }) ||
    await cache.match(ROOT_URL, { ignoreVary: true }) ||
    await cache.match(INDEX_URL, { ignoreVary: true })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const shell = await fetchShell();

    await cache.put(ROOT_URL, shell.clone());
    await cache.put(INDEX_URL, shell.clone());

    const [rootCopy, indexCopy] = await Promise.all([
      cache.match(ROOT_URL),
      cache.match(INDEX_URL)
    ]);

    if (!rootCopy || !indexCopy) {
      throw new Error('LanScanner app shell was not saved to the offline cache.');
    }

    await Promise.all(APP_ASSETS.map((url) => cacheOptionalAsset(cache, url)));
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
          try {
            await cache.put(request, response.clone());

            if (requestURL.href === ROOT_URL) {
              await cache.put(ROOT_URL, response.clone());
            }
          } catch {}

          return response;
        }

        return (await cachedAppShell(cache, request)) || response;
      } catch {
        return (
          await cachedAppShell(cache, request) ||
          new Response('LanScanner is not available offline yet. Open it online once and let the offline cache finish.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })
        );
      }
    }

    const cached = await cache.match(request, {
      ignoreSearch: true,
      ignoreVary: true
    });

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response.ok && response.type !== 'opaque') {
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

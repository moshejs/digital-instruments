/**
 * The offline copy. src/offline/integration.mjs fills in the two values below
 * at build time and writes this file to dist/sw.js.
 *
 * Kept on install: the home page, every instrument page and what they load.
 * Song pages are kept as they are visited; an unvisited one opens offline as
 * its instrument with that song loaded.
 */
const VERSION = '__VERSION__';
/** Paths relative to the worker's scope, '' being the home page. */
const CORE = ['__CORE__'];

const CACHE = `instruments-${VERSION}`;
const SCOPE = new URL(self.registration.scope);
const inScope = (path) => new URL(path, SCOPE).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE.map((path) => new Request(inScope(path), { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('instruments-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** Fetches, keeping a copy of a good answer under the URL without its query. */
async function fetchAndKeep(event, key) {
  const response = await fetch(event.request);
  if (response.ok && response.type === 'basic' && !response.redirected) {
    const copy = response.clone();
    event.waitUntil(caches.open(CACHE).then((cache) => cache.put(key, copy)));
  }
  return response;
}

/** Pages come from the network when there is one, so a new version shows at once. */
async function page(event, url) {
  const key = url.origin + url.pathname;
  try {
    return await fetchAndKeep(event, key);
  } catch (error) {
    const cache = await caches.open(CACHE);
    const kept = await cache.match(key);
    if (kept) return kept;
    const [slug, song] = url.pathname.slice(SCOPE.pathname.length).split('/');
    const instrument = inScope(`${slug}/`);
    if (slug && (await cache.match(instrument))) {
      return Response.redirect(song ? `${instrument}?song=${encodeURIComponent(song)}` : instrument, 302);
    }
    const home = await cache.match(inScope(''));
    if (home) return home;
    throw error;
  }
}

async function asset(event, url) {
  const key = url.origin + url.pathname;
  const cache = await caches.open(CACHE);
  // file names under _astro/ carry a content hash, so a kept copy is never stale
  if (url.pathname.startsWith(`${SCOPE.pathname}_astro/`)) return (await cache.match(key)) ?? fetchAndKeep(event, key);
  try {
    return await fetchAndKeep(event, key);
  } catch (error) {
    const kept = await cache.match(key);
    if (kept) return kept;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // analytics and anything else off this site goes straight to the network
  if (request.method !== 'GET' || request.headers.has('range') || !url.href.startsWith(SCOPE.href)) return;
  event.respondWith(request.mode === 'navigate' ? page(event, url) : asset(event, url));
});

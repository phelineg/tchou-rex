// An installed copy may serve its old home page from cache indefinitely.
// Replace only the former Wonder Atlas worker, keeping saved links usable.
const scope = self.registration.scope
const prefix = 'wonder-atlas-' + scope + '-'
const version = prefix + 'redirect'

self.addEventListener('install', event => event.waitUntil((async () => {
  const page = await fetch('./index.html', { cache: 'reload' })
  if (!page.ok || !(await page.clone().text()).includes("location.replace('/wonder-atlas/'")) {
    throw new Error('Redirect unavailable')
  }
  const cache = await caches.open(version)
  await cache.put(scope, page)
  await self.skipWaiting()
})()))

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

async function clearOldCopies() {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== version) await caches.delete(key)
  }
}

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(scope)) return
  if (req.mode === 'navigate') {
    event.respondWith(caches.open(version).then(async cache => (await cache.match(scope)) || fetch(req)))
    event.waitUntil(clearOldCopies())
  } else {
    // Let an existing session finish using its photos until the next launch.
    event.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)))
  }
})

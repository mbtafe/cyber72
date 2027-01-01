// Build injects VERSION and FILES. Wait for old tabs to close before switching.
const prefix = 'cyber72:' + self.registration.scope + ':'
const key = prefix + VERSION
self.oninstall = event => event.waitUntil(
  caches.open(key).then(cache => cache.addAll(FILES.map(url =>
    new Request(new URL(url,self.registration.scope),{cache:'reload'}))))
)
self.onactivate = event => event.waitUntil((async()=>{
  for (const name of await caches.keys())
    if (name.startsWith(prefix) && name !== key) await caches.delete(name)
  await self.clients.claim()
})())
self.onfetch = event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  event.respondWith(caches.open(key).then(async cache =>
    await cache.match(req,{ignoreSearch:true}) || fetch(req)))
}

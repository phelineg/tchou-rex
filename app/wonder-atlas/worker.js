const prefix = 'wonder-atlas-' + self.registration.scope + '-'
const version = prefix+'1'
const files = [
  './','index.html','manifest.webmanifest','style.css','main.js','elements.js','topics.js','icons.js','lava.js',
  ...['planet.svg','icon180.png','icon192.png','icon512.png','bold.woff2','regular.woff2',
    'elements.webp','volcano.webp','dinos.webp','gallery.webp','uses.webp','inside.webp'].map(file=>'art/'+file)
]
self.addEventListener('install',event=>event.waitUntil(
  caches.open(version).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'}))))
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) if (key.startsWith(prefix) && key!==version) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if (req.method==='GET' && req.url.startsWith(self.registration.scope))
    event.respondWith(caches.open(version).then(async cache=>(await cache.match(req,{ignoreSearch:true})) || fetch(req)))
})

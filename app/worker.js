const prefix='tchou-rex-'+self.registration.scope+'-';
const cacheName=prefix+'1';
const files=['./','index.html','manifest.webmanifest','styles.css','lessons.js','trace.js','app.js',
  ...['station.webp','nunito.woff2','fraunces.woff2','lilita-one.woff2','rex180.png','rex192.png','rex512.png',
    ...Array.from({length:9},(_,i)=>['toy'+i+'.webp','prize'+i+'.webp']).flat()].map(file=>'assets/'+file)];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'}))))
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method==='GET'&&event.request.url.startsWith(self.registration.scope)){
    event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(event.request))||fetch(event.request)));
  }
});

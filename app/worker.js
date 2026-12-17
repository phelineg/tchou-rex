const prefix='tchou-rex-'+self.registration.scope+'-';
const cacheName=prefix+'9';
const files=['./','index.html','manifest.webmanifest','styles.css','lessons.js','worlds.js','trace.js','build.js','app.js',
  'learning.js','parents.js','parents.css','activities.js','activities.css',
  'missions.js','mission-art.js','routes.js','missions.css',
  'preferences.js','backup.js','family.js','family.css',
  'assets/atlas-wide.webp','assets/atlas-tall.webp',
  ...['site','castle','valley','port','airport','forest','farm','space','map'].map(name=>'assets/'+name+'.webp'),
  ...Array.from({length:81},(_,i)=>'assets/prize'+i+'.webp'),
  ...['station.webp','nunito.woff2','fraunces.woff2','lilita-one.woff2','rex180.png','rex192.png','rex512.png',
    ...Array.from({length:9},(_,i)=>'toy'+i+'.webp')].map(file=>'assets/'+file)];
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

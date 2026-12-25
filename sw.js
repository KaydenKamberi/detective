// Bump the version whenever the game changes.
const V='stillwater-6',FILES=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('stillwater-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Pages: newest version if the network answers within 3 seconds, saved copy otherwise. Everything else: saved copy first.
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;
 if(q.mode=='navigate'){const net=fetch(q,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const c=r.clone();caches.open(V).then(k=>k.put('./',c));return r}),old=()=>caches.match('./');
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>old().then(r=>r||net)))}
 else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});

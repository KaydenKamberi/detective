// Bump the version whenever the game changes.
const V='stillwater-1',FILES=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('stillwater-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode=='navigate'}).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(k=>k.put(e.request,c)).catch(()=>{});return n})))});

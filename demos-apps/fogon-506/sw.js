const K='fogon-506-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "img/alitas.webp", "img/batido.webp", "img/burger.webp", "img/camaron.webp", "img/casado.webp", "img/cesar.webp", "img/chifrijo.webp", "img/pizza.webp"])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(K).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

const C='life-v70',B='life-bin2',A=['./','index.html','manifest.webmanifest','icon2-180.png','icon2-192.png','icon2-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==B).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
/* rete prima (così gli aggiornamenti arrivano subito), cache solo se offline; le sculture 3D si scaricano una volta sola */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.url.includes('inferno.bin')){e.respondWith(caches.open(B).then(c=>c.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r}))));return}e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});

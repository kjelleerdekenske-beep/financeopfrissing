// Offline cache voor Finance opfrissing. Verhoog VERSIE bij elke update.
const VERSIE='fin-v1';
const BESTANDEN=['./','index.html','core.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-32.png',"m/01-tvm.js","m/02-inv.js","m/03-bond.js","m/04-eq.js","m/05-port.js","m/06-capm.js","m/07-wacc.js","m/08-ratio.js","m/09-deriv.js","m/10-emh.js","m/11-ma.js","m/12-ro.js","m/13-fx.js","m/14-credit.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(BESTANDEN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSIE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(VERSIE).then(x=>x.put(e.request,c))}return r}).catch(()=>hit);
    return hit||net;}))});

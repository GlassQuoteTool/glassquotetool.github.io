// Cache names start with this app's own prefix. Several customer apps share one website,
// so this worker only ever deletes ITS OWN old caches. Bump VERSION on every release.
const PREFIX='satyam-q-';
const VERSION=PREFIX+'v3';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.origin===location.origin){e.respondWith(caches.open(VERSION).then(c=>c.match(req,{ignoreSearch:true})).then(hit=>{const net=fetch(req).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put(req,c));}return r;}).catch(()=>hit);return hit||net;}));}});

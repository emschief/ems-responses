// Caches only this page's own files. Response data comes from another origin and is never cached.
const CACHE='emsresp-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET'||new URL(req.url).origin!==location.origin) return;
  e.respondWith(fetch(req).then(r=>{ if(r.ok){const copy=r.clone(); caches.open(CACHE).then(c=>c.put(req,copy));} return r; })
    .catch(()=>caches.open(CACHE).then(c=>c.match(req))));
});

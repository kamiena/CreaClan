// 電波が悪くてもページを開けるように、前に開いたページを端末に残しておく（このフォルダの中だけ）
const N='uriage-page';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith((async()=>{const c=await caches.open(N);
    try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)await c.put('./',r.clone());return r}
    catch{return await c.match('./')||Response.error()}})());
});

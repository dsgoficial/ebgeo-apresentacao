const shell='ebgeo-menu-836cd8648528';
const local=u=>new URL(u,self.registration.scope).href;
const paginas=['./','index.html','5-min.html','10-min.html','15-min.html','midia/marca-dsg.svg','midia/marca-ebgeo.png','midia/curvas-jacui.svg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(shell);
 await cache.addAll(paginas.map(p=>new Request(local(p),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await caches.delete('ebgeo-apresentacao-pagina');
 for(const k of await caches.keys())if(k.startsWith('ebgeo-menu-')&&k!==shell)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){
  const url=new URL(r.url);url.search='';url.hash='';
  e.respondWith((async()=>{
   const cache=await caches.open(shell);
   try{
    const res=await fetch(r);
    if(res.ok)await cache.put(url.href,res.clone()).catch(()=>{});
    return res
   }catch{return (await cache.match(url.href))||Response.error()}
  })());return
 }
 if(r.headers.has('range'))e.respondWith(fetch(r).catch(()=>caches.match(r.url)));
 else e.respondWith(caches.match(r).then(hit=>hit||fetch(r)))
});

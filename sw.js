// Gerado pelo site_10min.py: a apresentação abre sem rede depois da primeira visita completa.
const PAGINA = 'ebgeo-apresentacao-pagina';
// a primeira visita chega antes do sw.js existir: a página entra no cache na instalação
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(PAGINA).then((x) => x.add('./'))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
    const r = e.request;
    if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
    if (r.mode === 'navigate') {
        e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(PAGINA).then((x) => x.put('./', c)); return res; })
            .catch(() => caches.open(PAGINA).then((x) => x.match('./'))));
        return;
    }
    // pedido com Range (o vídeo pela rede) vai à rede; sem rede, a cópia inteira do cache
    if (r.headers.has('range')) { e.respondWith(fetch(r).catch(() => caches.match(r.url))); return; }
    e.respondWith(caches.match(r.url).then((m) => m || fetch(r)));
});

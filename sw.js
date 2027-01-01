// Guarda só a página, para abrir sem internet. As obras ficam em outra caixa, cuidada por onedrive.ts.
const CAIXA = 'orcare-pagina'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  e.respondWith((async () => {
    const c = await caches.open(CAIXA), chave = e.request.mode === 'navigate' ? './' : e.request
    if (u.pathname.includes('/assets/')) { const g = await c.match(chave); if (g) return g }
    try { const r = await fetch(e.request, e.request.mode === 'navigate' ? { cache: 'no-store' } : undefined); if (r.ok) await c.put(chave, r.clone()); return r }
    catch (x) { const g = await c.match(chave); if (g) return g; throw x }
  })())
})

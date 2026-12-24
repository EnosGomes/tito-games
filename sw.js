/* Sempre busca a versão nova na internet; sem internet, mostra a última guardada.
   Os jogos em si precisam de internet e não passam por aqui. */
const CAIXA = "tito-games-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("tito-games-") && k !== CAIXA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const caixa = await caches.open(CAIXA), chave = u.origin + u.pathname;
    try {
      const r = await fetch(e.request.url, { cache: "no-cache", credentials: "same-origin" });
      if (r.ok) caixa.put(chave, r.clone()).catch(() => {});
      return r;
    } catch (x) {
      const g = await caixa.match(chave);
      if (g) return g;
      throw x;
    }
  })());
});

// PrVKY – service worker: hra jde spustit i bez internetu.
// Stránka a skripty: nejdřív z internetu (ať jsou úpravy hned vidět), bez sítě z paměti.
// Obrázky: z paměti, a když tam nejsou, z internetu.
const C = "prvky-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "index.html"]).catch(() => {}))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("version.json")) return;
  const img = /\.(webp|png|jpg)$/.test(u.pathname);
  if (img) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })));
  } else {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(hit => hit || caches.match("index.html"))));
  }
});

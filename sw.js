// Con internet: siempre la última versión. Sin internet: la última copia guardada.
const C = "cfa-feed", FILES = ["./", "quant.js", "temas-1.js", "temas-2.js", "extra.js", "teoria.js", "variantes.js", "banco-1.js", "banco-2.js", "banco-3.js", "banco-4.js", "banco-5.js", "ingles.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const own = u.origin === location.origin;
  if (!own && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  const net = () => fetch(own ? new Request(r.url, { cache: "no-cache" }) : r).then(x => {
    if (x.ok || x.type === "opaque") { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r.url, y))); }
    return x;
  });
  e.respondWith(own ? net().catch(() => caches.match(r.url, { ignoreSearch: true }).then(x => x || caches.match("./")))
                    : caches.match(r.url).then(x => x || net()));
});

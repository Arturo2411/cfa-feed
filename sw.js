// Con internet: siempre la última versión. Sin internet: la última copia guardada.
const C = "cfa-feed", FILES = ["./", "quant.js", "temas-1.js", "temas-2.js", "extra.js", "teoria.js", "variantes.js", "banco-1.js", "banco-2.js", "banco-3.js", "banco-4.js", "banco-5.js", "ingles.js", "voz.js", "glosario.js", "audio/tiempos.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const own = u.origin === location.origin;
  // Audios: si están descargados se sirven por partes (los celulares los piden así); si no, van directo a internet
  if (own && u.pathname.endsWith(".mp3")) {
    e.respondWith(caches.open("cfa-audio").then(c => c.match(r.url)).then(async x => {
      if (!x) return fetch(r);
      const b = await x.blob(), m = /bytes=(\d+)-(\d*)/.exec(r.headers.get("range") || "");
      if (!m) return new Response(b, { headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes" } });
      const i = +m[1], f = Math.min(m[2] ? +m[2] : b.size - 1, b.size - 1);
      return new Response(b.slice(i, f + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Range": `bytes ${i}-${f}/${b.size}`, "Content-Length": f - i + 1 } });
    }));
    return;
  }
  if (!own && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  const net = () => fetch(own ? new Request(r.url, { cache: "no-cache" }) : r).then(x => {
    if (x.ok || x.type === "opaque") { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r.url, y))); }
    return x;
  });
  e.respondWith(own ? net().catch(() => caches.match(r.url, { ignoreSearch: true }).then(x => x || caches.match("./")))
                    : caches.match(r.url).then(x => x || net()));
});

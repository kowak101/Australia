// Offline cache for the travel guide. Pages: network first; files: cache first.
const C = "au-v1";
const CORE = ["./", "index.html", "mapdata.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function put(req, res) { if (res && (res.ok || res.type === "opaque")) { const cp = res.clone(); caches.open(C).then(c => c.put(req, cp)); } return res; }
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    const page = r.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname) || u.pathname.endsWith("mapdata.js");
    if (page || r.cache === "reload") {
      const key = r.mode === "navigate" ? "index.html" : r;
      e.respondWith(fetch(r).then(res => put(key, res)).catch(() => caches.match(key, { ignoreSearch: true }).then(m => m || caches.match("./"))));
      return;
    }
    if (u.pathname.endsWith(".pdf")) return; // big files: only when the user saves them
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => put(r, res))));
    return;
  }
  if (/^(unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => put(r, res))));
  }
});

const CACHE = "azbuka-v17";
const SHELL = [
  "./",
  "./index.html",
  "./app.css",
  "./app.js",
  "./fonts/nunito-600.woff2",
  "./fonts/nunito-700.woff2",
  "./manifest.webmanifest",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./media/a.jpg",
  "./media/b.jpg",
  "./media/v.jpg",
  "./media/g.jpg",
  "./media/d.jpg",
  "./media/e.jpg",
  "./media/yo.jpg",
  "./media/zh.jpg",
  "./media/ze.jpg",
  "./media/i.jpg",
  "./media/j.jpg",
  "./media/ka.jpg",
  "./media/l.jpg",
  "./media/m.jpg",
  "./media/n.jpg",
  "./media/o.jpg",
  "./media/p.jpg",
  "./media/r.jpg",
  "./media/s.jpg",
  "./media/t.jpg",
  "./media/u.jpg",
  "./media/f.jpg",
  "./media/h.jpg",
  "./media/ts.jpg",
  "./media/ch.jpg",
  "./media/sh.jpg",
  "./media/sch.jpg",
  "./media/soft.jpg",
  "./media/hard.jpg",
  "./media/y.jpg",
  "./media/eh.jpg",
  "./media/yu.jpg",
  "./media/ya.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetched = fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});

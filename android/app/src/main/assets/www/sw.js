/* KCAL offline service worker.
   Keeps the web app — including the iPhone/iPad home-screen app — usable
   without a network after the first load. Bump CACHE when the app shell
   changes so phones pick up the new version. */
const CACHE = "kcal-shell-v2.0.0-r2";
const SHELL = [
  "./", "index.html", "style.css", "main.js", "host.js", "window.js", "render.js",
  "abi.js", "editor.js", "trap.js", "ui.wgsl", "kcal.wasm", "foods.kcal",
  "manifest.webmanifest", "icon.svg", "apple-touch-icon.png",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"
];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Network lookups (GitHub release check, Open Food Facts barcode lookup)
  // always go straight to the network — never cached, never intercepted.
  if (req.mode !== "navigate" && /(^|\.)openfoodfacts\.org$|^api\.github\.com$/.test(url.hostname)) {
    return;
  }

  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req, { ignoreSearch: true }).then(hit => {
        if (hit) return hit;
        return fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        }).catch(() => req.mode === "navigate" ? caches.match("index.html") : Response.error());
      })
    );
    return;
  }

  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req)))
    );
  }
});

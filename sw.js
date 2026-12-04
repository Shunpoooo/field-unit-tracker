// Field Unit Tracker — offline helper ("service worker")
// The phone runs this in the background. It keeps a copy of the app's files,
// so the app opens even with no signal. Your DATA is not here: that lives in
// the phone's browser storage (localStorage + IndexedDB).
//
// When you upload a new version of index.html, also change the number below
// (v1 → v2). That tells phones to fetch fresh copies.
const CACHE = "field-units-v1";
const APP_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

// 1. First visit: save the app files
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

// 2. New version: delete old saved copies
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 3. Every request: answer from the saved copy straight away, and refresh it
//    in the background when there's a signal ("stale while revalidate").
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const isFont = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (url.origin !== self.location.origin && !isFont) return;

  event.respondWith(caches.open(CACHE).then(async cache => {
    const key = req.mode === "navigate" ? "./index.html" : req;
    const saved = await cache.match(key, { ignoreSearch: req.mode === "navigate" });
    const fresh = fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) cache.put(key, res.clone());
      return res;
    }).catch(() => saved);
    return saved || fresh;
  }));
});

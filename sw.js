/* Keeps the whole app on the phone. RELEASE is written by tools/release.py: a new value makes every device fetch the update. */
const RELEASE = "a2e14e9f89";
const FILES = ["./", "app.css", "app.js", "units.js", "art.js", "recipes.js", "manifest.webmanifest", "fonts/titan-one.woff2", "fonts/nunito.woff2", "icons/icon.svg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const NAME = "recipe-vault-" + RELEASE;
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("recipe-vault-") && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async c => {
    const hit = await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  }));
});

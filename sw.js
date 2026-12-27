/* Keeps the whole app on the phone. RELEASE is written by tools/release.py: a new value makes every device fetch the update. */
const RELEASE = "7fb30d73d3";
const ART = ["art/artichoke.webp", "art/breakfast.webp", "art/burrata.webp", "art/cake.webp", "art/cookies.webp", "art/desserts.webp", "art/drinks.webp", "art/mains.webp", "art/salad.webp", "art/salads.webp", "art/sides.webp", "art/starters.webp", "art/toast.webp"];
const FILES = ["./", "app.css", "app.js", "units.js", "recipes.js", "library.js", "manifest.webmanifest", "fonts/alegreya.woff2", "fonts/alegreya-italic.woff2", "fonts/playwrite-be-vlg.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const NAME = "recipe-vault-" + RELEASE;
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll([...FILES, ...ART].map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("recipe-vault-") && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async c => {
    const hit = await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  }));
});

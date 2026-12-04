// Guarda en caché solo la aplicación y sus recursos estáticos locales.
const VERSION = "tesela-studio-v1";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./estilos.css",
  "./manifest.webmanifest",
  "./assets/favicon-32.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/tesela-logo.svg",
  "./assets/tesela-logo.png",
  "./assets/tesela-studio-og.png",
  "./ejemplos/tiny-town/tilemap_packed.png",
  "./ejemplos/tiny-town/License.txt",
  "./ejemplos/tiny-dungeon/tilemap_packed.png",
  "./ejemplos/tiny-dungeon/License.txt",
  "./ejemplos/pixel-platformer/tilemap_packed.png",
  "./ejemplos/pixel-platformer/License.txt",
  "./js/00_i18n.js",
  "./js/01_core.js",
  "./js/02_editor.js",
  "./js/03_panels.js",
  "./js/04_t16c.js",
  "./js/05_libre.js",
  "./js/06_catalog.js",
  "./js/07_examples.js",
  "./js/99_inicio.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith("tesela-studio-") && key !== VERSION)
        .map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  const archivos = new Set(ARCHIVOS.map(path => new URL(path, self.registration.scope).href));
  if (request.method !== "GET" || url.origin !== self.location.origin || !archivos.has(url.href)) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});

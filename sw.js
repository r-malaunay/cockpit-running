// Garde l'appli disponible hors connexion. Change VERSION à chaque mise à jour des fichiers.
const VERSION = "cr-v151";
const SHELL = ["./", "index.html", "voice.js", "app.js", "importer.js", "knowledge.js", "body.js", "anim.js", "seed.json", "manifest.webmanifest", "icon.svg", "img/gary.png", "img/topo-card.svg", "img/topo-card-dark.svg", "img/gary-blast.png", "img/coros-logo.png", "img/coros-logo-white.png", "img/coros-mark.png", "img/install/ios-1.webp", "img/install/ios-2.webp", "img/install/android-1.webp", "img/install/android-2.webp", "img/body/homme-face.webp", "img/body/homme-dos.webp", "img/body/femme-face.webp", "img/body/femme-dos.webp", "icon-96-v8.png", "icon-180-v8.png", "icon-192-v8.png", "icon-512-v8.png", "icon-maskable-512-v8.png", "img/strava/btn_strava_connect_with_orange.svg", "img/strava/btn_strava_connect_with_white.svg", "img/strava/api_logo_pwrdBy_strava_horiz_orange.svg", "img/strava/api_logo_pwrdBy_strava_horiz_white.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // le serveur personnel passe toujours par le réseau
  // Réseau d'abord pour récupérer les mises à jour, cache si hors ligne.
  e.respondWith(
    fetch(e.request, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
  );
});

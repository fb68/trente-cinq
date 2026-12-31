// Le site marche sans internet. Augmenter le numéro à chaque publication.
const CACHE = "trente-cinq-v2", COQUE = ["/", "/style.css", "/dessins.js", "/questions.js", "/cours.js", "/moteur.js", "/app.js", "/icon.svg", "/icone-180.png", "/icone-192.png", "/police/fredoka.woff2", "/manifest.webmanifest"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(COQUE))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("trente-cinq-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const reserve = () => caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("/") : undefined));
  const reseau = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, k))); return r; }
    return reserve().then(c => c || r); }); // fichier introuvable pendant une mise à jour : la copie du téléphone
  const lent = new Promise(ok => setTimeout(ok, 3000)).then(reserve).then(r => r || reseau); // réseau lent : la copie du téléphone
  e.respondWith(Promise.race([reseau, lent]).catch(() => reserve().then(r => r || Response.error())));
});

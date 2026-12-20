/* Service Worker — macht den Trainer als App installierbar und offline nutzbar.

   Strategie:
   - Eigene Dateien (Seiten, CSS, JS, Bilder): SOFORT aus dem Speicher, damit die
     Seite nie auf das Netz wartet. Im Hintergrund wird nachgefragt, ob es etwas
     Neues gibt; das ist dann beim nächsten Öffnen da.
   - Neuer CACHE-Name = neue Version: alles wird im Hintergrund geladen und danach
     übernommen (ui.js lädt die Seite dann einmal neu, wenn man noch nichts getan hat).
     Also bei jeder Änderung CACHE hochzählen.
   - localhost (Entwicklung): zuerst aus dem Netz, damit Änderungen sofort sichtbar sind.
     Zum Testen des Speichers 127.0.0.1 statt localhost aufrufen.
   - Google Fonts: aus eigenem Speicher, der Updates überlebt (ändern sich nie). */
const CACHE = "arabisch-trainer-v64";
const FONTS = "arabisch-trainer-fonts-v1";
const DEV = self.location.hostname === "localhost";
const checked = new Map();   // Adresse -> wann zuletzt im Hintergrund nachgefragt
const CORE = [
  "./",
  "./index.html",
  "./satzanalyse.html",
  "./plural-uebung.html",
  "./glossar.html",
  "./uebersicht.html",
  "./theme.css?v=28",
  "./theme-mode.js?v=2",
  "./lang-mode.js?v=13",
  "./i18n-data.js?v=7",
  "./lang/tr-ui.js?v=13",
  "./lang/tr-vocab.js?v=13",
  "./lang/tr-grammatik.js?v=13",
  "./lang/tr-plural.js?v=13",
  "./lang/tr-seiten.js?v=13",
  "./lang/en-ui.js?v=13",
  "./lang/en-vocab.js?v=13",
  "./lang/en-grammatik.js?v=13",
  "./lang/en-plural.js?v=13",
  "./lang/en-seiten.js?v=13",
  "./harakat-mode.js?v=3",
  "./ui.js?v=13",
  "./screen-scale.js?v=1",
  "./vocab.js",
  "./main.js",
  "./plural-saetze.js",
  "./bg-ornament.jpg?v=5",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "no-cache" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);

  if(url.origin === self.location.origin){
    /* cache: "no-cache" = beim Server nachfragen, ob es eine neuere Version gibt.
       Sonst liefert der Browser bis zu 10 Minuten eine alte Fassung aus seinem
       eigenen Zwischenspeicher (GitHub Pages: max-age=600). */
    const fromNet = () => fetch(url.href, { cache: "no-cache", credentials: "same-origin" })
      .then(async res => {
        if(res && res.ok){ const copy = res.clone(); await (await caches.open(CACHE)).put(req, copy); }
        return res;
      });
    const offline = () => caches.match(req, { ignoreSearch: true })
      .then(r => r || (req.mode === "navigate" ? caches.match("./index.html") : undefined))
      .then(r => r || Response.error());

    if(DEV){ e.respondWith(fromNet().catch(offline)); return; }

    const cached = caches.open(CACHE).then(c => c.match(req));
    const answer = cached.then(r => r || fromNet().catch(offline));
    e.respondWith(answer);
    /* im Hintergrund auffrischen, höchstens alle 5 Minuten pro Datei – sonst stauen
       sich beim schnellen Seitenwechsel die Anfragen und bremsen Updates aus */
    if(Date.now() - (checked.get(url.href) || 0) > 5 * 60e3){
      checked.set(url.href, Date.now());
      e.waitUntil(cached.then(r => r && fromNet()).catch(() => checked.delete(url.href)));
    }
    return;
  }

  /* Google Fonts ändern sich nie: Speicher zuerst */
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(
      caches.open(FONTS).then(cache => cache.match(req).then(cached => cached ||
        fetch(req).then(res => { if(res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; })))
    );
  }
});

const CACHE = "qcstide-v1";
const STATIONS = ["french", "long", "mana", "picton", "tory", "wellington"];
const YEARS = ["2027", "2028", "2029"];
const ASSETS = [
  "./tides.html",
  "./manifest.json",
  "./tide-icon.svg",
  ...STATIONS.flatMap(s => YEARS.map(y => `./${s}${y}.csv`))
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});

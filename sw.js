// magazyn.dysza.app — wyłącznik starej kopii Spisu (przełączenie adresów 15.12.2026; Spis jest pod spis.dysza.app).
// Poprzedni sw.js Spisu trzymał kopię strony do pracy bez sieci. Ten czyści pamięć podręczną i wyrejestrowuje się;
// strona Magazynu nie używa service workera, więc po nim przeglądarka bierze wszystko prosto z sieci.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (k) { return Promise.all(k.map(function (n) { return caches.delete(n); })); })
    .then(function () { return self.registration.unregister(); }));
});

// Service worker do Finanças v2: cache completo do aplicativo para
// abrir e funcionar offline depois do primeiro carregamento.
// Os dados financeiros NÃO ficam aqui — ficam no IndexedDB do
// aparelho e sobrevivem a atualizações destes arquivos.

const CACHE = "financas-v2-e7b66bd86b9d";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css",
  "./js/app.js",
  "./js/chunk-0x0vzz5e.js",
  "./js/chunk-7aktjscn.js",
      "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação: tenta a rede primeiro (pega versão nova) e, offline,
  // abre o aplicativo do cache.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copia = response.clone();
          void caches.open(CACHE).then((cache) => cache.put("./index.html", copia));
          return response;
        })
        .catch(() => caches.match("./index.html")),
    );
    return;
  }

  // Arquivos do aplicativo: cache primeiro, atualizando em segundo plano.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const rede = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copia = response.clone();
            void caches.open(CACHE).then((cache) => cache.put(request, copia));
          }
          return response;
        })
        .catch(() => cached);
      return cached ?? rede;
    }),
  );
});

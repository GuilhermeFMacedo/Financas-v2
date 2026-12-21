// Service worker do Finanças v2 — cache completo do aplicativo para
// abrir e funcionar offline depois do primeiro carregamento, com
// atualização automática: ao abrir com internet, a versão nova assume
// sozinha e a página recarrega uma vez nela (ver js/app.js).
// Os dados financeiros NÃO ficam aqui — ficam no IndexedDB do
// aparelho e sobrevivem a atualizações destes arquivos.
//
// Gerado por gerar-sw.ts; a versão abaixo muda a cada regeneração com
// mudança de conteúdo, para o navegador detectar a versão nova.

const CACHE = "financas-v2-d67e9472e9b7";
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
  "./icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // cache: "reload" busca os arquivos frescos no servidor, sem
      // reaproveitar o cache HTTP (o GitHub Pages guarda por ~10 min):
      // o cache novo nunca nasce com arquivo velho dentro.
      .then((cache) =>
        cache.addAll(
          ARQUIVOS.map((arquivo) => new Request(arquivo, { cache: "reload" })),
        ),
      )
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

// A página pede para a versão nova assumir já (ver atualizacao.ts).
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    void self.skipWaiting();
  }
});

// Rede primeiro, sem cache HTTP, com prazo: se a rede demorar ou
// falhar, abre do cache (offline continua funcionando).
async function redePrimeiro(request, chaveCache) {
  const cache = await caches.open(CACHE);
  const controlador = new AbortController();
  const prazo = setTimeout(() => controlador.abort(), 4000);
  try {
    const response = await fetch(request.url, {
      cache: "no-store",
      credentials: "same-origin",
      signal: controlador.signal,
    });
    if (response.ok) {
      await cache.put(chaveCache, response.clone());
    }
    return response;
  } catch (erro) {
    const guardado = await cache.match(chaveCache, { ignoreSearch: true });
    if (guardado) return guardado;
    throw erro;
  } finally {
    clearTimeout(prazo);
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação e manifest: rede primeiro (pega versão nova na hora),
  // cache como reserva offline.
  if (request.mode === "navigate") {
    event.respondWith(redePrimeiro(request, "./index.html"));
    return;
  }
  if (url.pathname.endsWith("/manifest.webmanifest")) {
    event.respondWith(redePrimeiro(request, "./manifest.webmanifest"));
    return;
  }

  // Arquivos do aplicativo (js/css/ícones): cache primeiro — a troca
  // de versão acontece pelo cache novo do service worker novo —,
  // atualizando em segundo plano.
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

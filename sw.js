const version="54d2f7e0c2fdbc0477", files=["./Manrope-LICENSE.txt","./assets/index-BlrrMxXC.js","./assets/index-CPfem3dV.css","./assets/manrope-cyrillic-ext-wght-normal-CjXd_BBD.woff2","./assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","./assets/manrope-greek-wght-normal-DYTlBpHj.woff2","./assets/manrope-latin-500-normal-D1DvzhCK.woff","./assets/manrope-latin-800-normal-Cp0ZvM23.woff","./assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","./assets/relatorio-BGMyiyCL.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest","./marca.webp","./vazio.svg","./wallbox.svg"];
const prefix = 'ms-wallbox:' + self.registration.scope + ':'
const name = prefix + version
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) => cache.addAll(files.map((f) => new Request(f, { cache: 'reload' })))),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith(prefix) && k !== name) await caches.delete(k)
      await self.clients.claim()
    })(),
  )
})
const assets = new Set(files.map((f) => new URL(f, self.registration.scope).href))
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url =
    event.request.mode === 'navigate'
      ? new URL('index.html', self.registration.scope).href
      : event.request.url
  if (assets.has(url))
    event.respondWith(
      caches
        .open(name)
        .then((c) => c.match(url))
        .then((r) => r || fetch(event.request)),
    )
})

// Keeps the whole app on the device. Built by scripts/finish.mjs, which fills in the version and the file list.
const PREFIX = 'pw-app:'
const NAME = PREFIX + '412db25fcef0'
const NEWS = 'pw-news'
const FILES = [
 [
  "assets/classPrivateMethodInitSpec-Cw9c5b_Y.js",
  "sha256-Jr9+uXfVp7/gU73jI+QfuYrokVAtMiHWwsG9m2T9iC8="
 ],
 [
  "assets/display-Jt18E6HR.woff2",
  "sha256-x/c2vKoLU+0KOkmi8ghd/R+8XIXIRvaDM+b+/sAwPQk="
 ],
 [
  "assets/index-DROxbQ3T.js",
  "sha256-BXYmq7+xr134/GlINwzESKTILmjsmAdPTAXblRVNIuo="
 ],
 [
  "assets/index-DgazlCem.css",
  "sha256-OqZ/64KGMmde3rmER/t8qR6EYwPuCIBbH9LatwSiQ0o="
 ],
 [
  "assets/office-C8WzsS5r.js",
  "sha256-4qSxB1XYBr35xwiTObtE12nDlkZPHCrqH1PrEBOR9GI="
 ],
 [
  "assets/pdf.min-CoLG9ePe.js",
  "sha256-F92tBiH1c29X+D2W8oH7F+FF88KIMadH41yqs2Und7Y="
 ],
 [
  "assets/pdf.worker.min-zY0x8WU3.js",
  "sha256-2EHD2XCs8BXw/kYtm2M80MfhvW2KCJuM2uW5SzLiMyM="
 ],
 [
  "icons/apple-touch-icon.png",
  "sha256-9+hUDkP7dcpES6QME/k4eEPjjDb5/ZzAut6Sw6iGu40="
 ],
 [
  "icons/favicon-48.png",
  "sha256-xMMOxyBRFlkE2c5mO2v4d1D4QOnwHR2jFiGwQVyeArA="
 ],
 [
  "icons/icon-192.png",
  "sha256-jCJZRIMfMpxbJq4mFzod78kYPj41SNQoylMHqDN87lc="
 ],
 [
  "icons/icon-512.png",
  "sha256-sqdzJqOi8zvOxMXgIPYV/4FdhSQb86fiPw1zFU073/o="
 ],
 [
  "index.html",
  "sha256-mzTXteCiCfcNRrKj/nX9xTETYphIkGAdU3xN2hoTkpk="
 ],
 [
  "manifest.webmanifest",
  "sha256-xzR64ZTZaEvkJyZTU90ZB55MsfxomG0305oMR+CHNpY="
 ]
] // [path, sha256 checksum]
const at = (path) => new URL(path, self.registration.scope).href

self.addEventListener('install', (e) => {
  // All or nothing: a file that is missing, or older than this list, fails its checksum, and the version in use stays.
  e.waitUntil(caches.open(NAME).then((cache) => Promise.all(FILES.map(async ([path, integrity]) => {
    const had = path.startsWith('assets/') && (await caches.match(at(path))) // names in assets/ change with their contents
    const res = had || (await fetch(at(path), { cache: 'no-cache', credentials: 'omit', integrity }))
    if (!res.ok) throw new Error(path + ' ' + res.status)
    await cache.put(at(path), res)
  }))))
})
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== NAME) await caches.delete(k)
    await self.clients.claim()
  })())
})
self.addEventListener('message', (e) => { if (e.data === 'update') self.skipWaiting() })

self.addEventListener('fetch', (e) => {
  const { request } = e
  const url = new URL(request.url)
  if (request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return
  url.search = ''; url.hash = ''
  if (url.href === at('news.json')) return e.respondWith(news(request))
  const key = request.mode === 'navigate' ? at('index.html') : url.href
  e.respondWith(caches.open(NAME).then((c) => c.match(key)).then((hit) => hit || fetch(request)))
})
async function news(request) {
  const cache = await caches.open(NEWS)
  try {
    const res = await fetch(request)
    if (res.ok) await cache.put(at('news.json'), res.clone())
    return res
  } catch { return (await cache.match(at('news.json'))) || Response.error() }
}

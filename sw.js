// Keeps the whole app on the device. Built by scripts/finish.mjs, which fills in the version and the file list.
const PREFIX = 'pw-app:'
const NAME = PREFIX + '45372a9d508f'
const NEWS = 'pw-news'
const FILES = [
 [
  "assets/classPrivateMethodInitSpec-BOtk5JLX.js",
  "sha256-Hu1XdnlBplEZxJ/pORNF4Z+oU+cKxzW5mBMNeK9Uinc="
 ],
 [
  "assets/display-Jt18E6HR.woff2",
  "sha256-x/c2vKoLU+0KOkmi8ghd/R+8XIXIRvaDM+b+/sAwPQk="
 ],
 [
  "assets/index-B1bvgvy8.js",
  "sha256-IbIiEnBu+K5tEOCd3giNsuLJ/GJ0bBaQMJu+Of510Vo="
 ],
 [
  "assets/index-DgazlCem.css",
  "sha256-OqZ/64KGMmde3rmER/t8qR6EYwPuCIBbH9LatwSiQ0o="
 ],
 [
  "assets/office-Bl7cAJN0.js",
  "sha256-+N0l1lXs/hp2aD7wMzYWRSN1rf9nkZaUbJ9RYsk/u2E="
 ],
 [
  "assets/pdf.min-CFgeXy7U.js",
  "sha256-EqnvxkWHQyjfn2pVxjbqQ+84CXamIJ3eWTDnfazBMkk="
 ],
 [
  "assets/pdf.worker.min-DFwKqA1B.js",
  "sha256-cPL4GDek3MC0YIrhIc7va3oE8jroZAS9e4dHy6OBokg="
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
  "sha256-rz6ulJkbjC1a7gjGIMHwyKY2tEObXLatfDjdOGJbhH4="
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

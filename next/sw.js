// Keeps the whole app on the device. Built by scripts/finish.mjs, which fills in the version and the file list.
const PREFIX = 'pw-app:'
const NAME = PREFIX + '62e9ef3d167f'
const NEWS = 'pw-news'
const FILES = [
 [
  "assets/classPrivateMethodInitSpec-DlZpvDJ1.js",
  "sha256-8EiCm/xTq7shMYfpOhIE2eSvwA4GNUNihBjZv8a9u6w="
 ],
 [
  "assets/display-Jt18E6HR.woff2",
  "sha256-x/c2vKoLU+0KOkmi8ghd/R+8XIXIRvaDM+b+/sAwPQk="
 ],
 [
  "assets/index-BLJKeeTe.js",
  "sha256-txLNHVBw5J9rd5AoMx1tM2uD+6jn5hBa9ZUR0WGdgPw="
 ],
 [
  "assets/index-DGBtR8Te.css",
  "sha256-wAXyVqTyGyBo1WJUmdi/ZSHL/nQYB8pI6FOU+NT2mQQ="
 ],
 [
  "assets/office-C9MZvWsC.js",
  "sha256-lOjvdNTMgqe2XxOF1t9xm1/rZXQ9yOUNBkn7m0bqHYo="
 ],
 [
  "assets/pdf.min-DrPE2MQ5.js",
  "sha256-9dW1UdhvNutqxZIy93v+ZzUe/8E9YtgYWqPSS0mHN+c="
 ],
 [
  "assets/pdf.worker.min-CYjYhPwH.js",
  "sha256-PiJEk5j0OXfHygxa5h3cMg11cE/3G6Xf3bvSENVyB1o="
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
  "sha256-s/7szITyqXoLZmalSeHx6fIYCVya+YvBYnZYl8LVQ8o="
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

// Keeps the whole app on the device. Built by scripts/finish.mjs, which fills in the version and the file list.
const PREFIX = 'pw-app:'
const NAME = PREFIX + 'ff01479001d2'
const NEWS = 'pw-news'
const FILES = [
 [
  "assets/classPrivateMethodInitSpec-B4f0S8Aw.js",
  "sha256-IjwLQZyBe5KoSiOS9KR0WcZUB+0UPiQU9RRqZ2Jo1oM="
 ],
 [
  "assets/display-Jt18E6HR.woff2",
  "sha256-x/c2vKoLU+0KOkmi8ghd/R+8XIXIRvaDM+b+/sAwPQk="
 ],
 [
  "assets/index-BpICcxjt.js",
  "sha256-H0k5kvV+nfpoC/DEKBX3U7nc21EjmO0F4REKxJwx/WM="
 ],
 [
  "assets/index-CRlVg-UW.css",
  "sha256-k6ux8NNYzPWF15/L1yVj/qMm9q3zkiikXP/I0kUwgoY="
 ],
 [
  "assets/office-CvtVtd5q.js",
  "sha256-pBsNyxYVSFpMQnC8lxT4HG3duovF9F8hKv+lh6F5M1s="
 ],
 [
  "assets/pdf.min-BEtQ8ZYZ.js",
  "sha256-VpkdB096zvgcuBFgh3rSISyWWutqopSklT0O1Xuh++A="
 ],
 [
  "assets/pdf.worker.min-CW04yjm2.js",
  "sha256-BUdMIJXNfqxB0/sy5F5acXbKvRJcgU+uXCVbIQH5K6c="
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
  "sha256-DEunvRDSmxS51gGcTbghkMndTGp+WMHfnigrKvc6EKk="
 ],
 [
  "manifest.webmanifest",
  "sha256-D64xGHjzsupuNAAcXoPlSpYqKGwIez3nahbe8NM4jG8="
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

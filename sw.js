// Keeps the whole app on the device. Built by scripts/finish.mjs, which fills in the version and the file list.
const PREFIX = 'pw-app:'
const NAME = PREFIX + '62a3151fa340'
const NEWS = 'pw-news'
const FILES = [
 [
  "assets/aurora-dark-DvA8vDX1.webp",
  "sha256-1Ln8KSovtvymqZbCF9O+6cjNyW9JM92Qo4YP0Wyq/TQ="
 ],
 [
  "assets/aurora-light-DFVY_lyf.webp",
  "sha256-VMe2wsuEeksBBJUcmgJ5KRWWd+pyvIPYOgqWYUH+sU0="
 ],
 [
  "assets/classPrivateMethodInitSpec-vhShYzUx.js",
  "sha256-PVIRByEArkInSqNlw3H+jagkHYFSbyBzEQMEouqd+D4="
 ],
 [
  "assets/display-Jt18E6HR.woff2",
  "sha256-x/c2vKoLU+0KOkmi8ghd/R+8XIXIRvaDM+b+/sAwPQk="
 ],
 [
  "assets/dunes-dark-ONQ_Bpxe.webp",
  "sha256-ZNq/p6OO0Op8AwQlSjnZb9J+p1sqdhPFWVDxRjUQnWg="
 ],
 [
  "assets/dunes-light-B63J5_fB.webp",
  "sha256-hR4BE/MOtmxMjyVLBLW9Bv1BppE2b04PXvhrl1lIme8="
 ],
 [
  "assets/globe-dark-C9xdTr3c.webp",
  "sha256-5lHDC8zBlaFIomR6mkGzBHnvInjOjUbeydEEbGLVsb0="
 ],
 [
  "assets/globe-light-CTZqFYPI.webp",
  "sha256-CCcbQQhZkc+J22A4hvthqF2NRC0n6GxxYb1FlvgdCBQ="
 ],
 [
  "assets/index-D0SWGIpP.js",
  "sha256-tKeoyod+jSCTxBCJzt/+hFMcFNiYGX/u+yIbGZFEGow="
 ],
 [
  "assets/index-D3W1vEB7.css",
  "sha256-4Kz12Xv9W8+vQpEh8KjcGvbkbqB1fNTsjLeoxb/tKIQ="
 ],
 [
  "assets/office-B8RnHsb9.js",
  "sha256-+mLB9l4DbGk5zxcMPFumZHKxPxNddy46+JAxGHt4IFU="
 ],
 [
  "assets/pcm.worklet-DheJUU36.js",
  "sha256-LTAWTUzeVhYhM8wx/iRRP7sxWCv3xI/i+w1wB7nk9H8="
 ],
 [
  "assets/pdf.min-BYp8FAgT.js",
  "sha256-ikRAnqjpFTiLMUesiE7bAIJErinGQ12HZgEmprkjsuA="
 ],
 [
  "assets/pdf.worker.min-BE93Hq3U.js",
  "sha256-V6zJq+gmmCoJbSnGSvtugMQbGB7rVxSB8HzyBOcxvzI="
 ],
 [
  "assets/waves-dark-DaXL62W8.webp",
  "sha256-NLmdhPU5O4i2BUyIwcXCN4DHlMnbyQ9z6RB6M78DwPo="
 ],
 [
  "assets/waves-light-CB3p330A.webp",
  "sha256-w+if9m30Pd3jC2HOU93qrAF1BCGgEKbWhTnJ7ClPnW0="
 ],
 [
  "assets/whale-dark-DNvXYif5.webp",
  "sha256-/Exct9zq6Lrdeatv3hXw17bFTa+TxFOy9cwmQvE1mXI="
 ],
 [
  "assets/whale-light-JleQokg6.webp",
  "sha256-ph4c0F1N53nCRqXh/6mk1U1iJUAzrYAYpY/LZsCFJow="
 ],
 [
  "assets/worker-qfWPQ40d.js",
  "sha256-aLrZenxcLDZCxoV79WwMDt3QtTPTga9kNiaFk7aMSwk="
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
  "sha256-iaUPcZcdtFcxRwiKPLD+GMfKaT4Ew2HF5umsl+B7+yw="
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

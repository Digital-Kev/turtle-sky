// Lets the installed game open and play without a connection. tools/worker.ts fills in the two lines below.
const VERSION = 'fd59840452ac'
const FILES = ["art/manifest.json","assets/alegreya-sans-extra-400-normal-DApzVskZ.woff2","assets/alegreya-sans-extra-500-normal-DwN-wD6o.woff2","assets/alegreya-sans-extra-700-normal-WoGE43ki.woff2","assets/alegreya-sans-latin-400-normal-8v6QDuOr.woff2","assets/alegreya-sans-latin-500-normal-C8RXoljA.woff2","assets/alegreya-sans-latin-700-normal-C1A0Anck.woff2","assets/alegreya-sans-latin-ext-400-normal-B7q_3qJO.woff2","assets/alegreya-sans-latin-ext-500-normal-D-xVIgrl.woff2","assets/alegreya-sans-latin-ext-700-normal-DATK3Hdg.woff2","assets/grenze-gotisch-extra-400-normal-BXTTuBPj.woff2","assets/grenze-gotisch-extra-600-normal-BYpYj7uA.woff2","assets/grenze-gotisch-latin-400-normal-BcBSmfZ1.woff2","assets/grenze-gotisch-latin-600-normal-CqnYKCSU.woff2","assets/grenze-gotisch-latin-ext-400-normal-BqrKn-Om.woff2","assets/grenze-gotisch-latin-ext-600-normal-DjOmTCQ1.woff2","assets/index-Bt0yuSOf.css","assets/index-VeaDuYOJ.js","audio/manifest.json","content/config.json","icons/apple-touch-icon.png","icons/favicon.png","icons/flame.png","icons/icon-192.png","icons/icon-512.png","./","manifest.webmanifest","video/walkthrough.jpg"]
const HERE = self.registration.scope, CACHE = `turtle-sky ${HERE} `, HOME = new URL('./', HERE).href

// A new version takes over at once: the page always comes from the network first, so it may already need the new worker.
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE + VERSION).then(c => c.addAll(FILES.map(f => new Request(new URL(f, HERE), { cache: 'reload' })))).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(CACHE) && k !== CACHE + VERSION) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url)
  if (r.method !== 'GET' || !url.href.startsWith(HERE)) return
  const path = url.href.slice(HERE.length).split(/[?#]/)[0]
  // Video is fetched in pieces, which cannot be stored, so the browser loads it by itself.
  if (path.startsWith('api/dev/') || path === 'dev.html' || path.endsWith('.mp4') || r.headers.has('range')) return
  const home = r.mode === 'navigate' && (path === '' || path === 'index.html')
  if (r.mode === 'navigate' && !home) return
  e.respondWith(path.startsWith('assets/') ? stored(r) : fresh(r, home ? HOME : url.origin + url.pathname, e))
})
/** Built files carry a fingerprint in their name, so a stored copy is always right. */
async function stored(r) { return await caches.match(r, { ignoreVary: true }) ?? fetch(r) }
/** Everything else: the newest copy, or the stored one when the connection is missing or very slow. */
async function fresh(r, key, e) {
  const cache = await caches.open(CACHE + VERSION), old = await cache.match(key, { ignoreVary: true })
  const net = fetch(r).then(async a => { if (a.ok && keep(key)) await cache.put(key, a.clone()); return a })
  if (!old) return net
  e.waitUntil(net.catch(() => {}))
  return Promise.race([net.then(a => a.ok ? a : old, () => old), new Promise(ok => setTimeout(ok, 4000, old))])
}
/** Pages stay as installed, so a stored page always matches its stored files. */
const keep = key => key !== HOME

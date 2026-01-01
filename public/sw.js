 
const CACHE_VERSION = 'kahooters-v1'
const CACHE_URLS = [
  '/',
  '/icon-192.png',
  '/icon-512.png',
]

self.addEventListener('install', (event) => {
self.addEventListener('install', (event) => {
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      return cache.addAll(CACHE_URLS).catch(() => {
        console.log('Some resources could not be cached')
      })
    }).then(() => {
      self.skipWaiting()
    })
  )
})

self.addEventListener('activate', (event) => {
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_VERSION) {
            return caches.delete(cacheName)
          }
        })
      )
    }).then(() => {
      self.clients.claim()
    })
  )
})

self.addEventListener('fetch', (event) => {
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (url.protocol === 'ws:' || url.protocol === 'wss:') {
    return
  }

  if (url.pathname.startsWith('/api/')) {
    return event.respondWith(
      fetch(request)
        .then((response) => response)
        .catch(() => {
          return caches.match(request)
        })
    )
  }

  if (request.method === 'GET') {
    return event.respondWith(
      caches.match(request).then((response) => {
        if (response) return response

        return fetch(request).then((response) => {
          if (!response || response.status !== 200) {
            return response
          }

          const responseToCache = response.clone()
          caches.open(CACHE_VERSION).then((cache) => {
            cache.put(request, responseToCache)
          })

          return response
        })
      })
    )
  }
})

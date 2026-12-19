const CACHE_NAME = 'mss-pwa-cache-v7';
const STATIC_ASSETS = [
  './mss-logo.svg',
  './mss-letterhead.svg',
  './images/rajmata-jijau-opt.webp',
  './images/chhatrapati-shivaji-opt.webp',
  './assets/aistudio/images__5__c6222ddd.jpeg',
  './mss-sign.svg',
  './favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(STATIC_ASSETS.map((asset) => cache.add(asset))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

function isHtmlResponse(response) {
  const ct = (response.headers.get('content-type') || '').toLowerCase();
  return ct.includes('text/html');
}

function isScriptOrStyleAsset(pathname) {
  return /\.(js|mjs|css)(\?|$)/i.test(pathname);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Only handle same-origin HTTP(S) requests (plus fonts.gstatic.com)
  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFont = url.origin.includes('fonts.gstatic.com');
  if (!isSameOrigin && !isGoogleFont) {
    return;
  }

  // Never intercept API routes (except immutable media files), manifest, or sw.js itself
  const isImmutableMediaRoute =
    url.pathname.startsWith('/api/media/file/') && !request.headers.get('range');
  if (
    (url.pathname.startsWith('/api/') && !isImmutableMediaRoute) ||
    url.pathname.includes('manifest') ||
    url.pathname.endsWith('/sw.js') ||
    url.pathname === '/sw.js'
  ) {
    return;
  }

  // 1. HTML Navigation requests: NETWORK-FIRST so users ALWAYS get the latest index.html
  // (prevents stale HTML referencing deleted old hashed JS chunks -> infinite spinner!)
  const isNavigation =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html');

  if (isSameOrigin && isNavigation) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && isHtmlResponse(networkResponse)) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone)).catch(() => {});
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match('./index.html').then((cached) => cached || caches.match('/'))
        )
    );
    return;
  }

  // 2. Hashed JS/CSS bundles: NEVER return cached HTML fallback for a script/stylesheet.
  // Use network-first/pass-through and only cache if the Content-Type is genuinely JS/CSS.
  if (isSameOrigin && isScriptOrStyleAsset(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && !isHtmlResponse(networkResponse)) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone)).catch(() => {});
          }
          return networkResponse;
        })
        .catch(() => caches.match(request).then((cached) => (cached && !isHtmlResponse(cached) ? cached : Response.error())))
    );
    return;
  }

  // 3. Images, immutable media files, and fonts: Cache First (rejecting HTML error responses)
  if (
    isImmutableMediaRoute ||
    url.pathname.match(/\.(png|jpg|jpeg|webp|svg|ico|woff|woff2|ttf)$/i) ||
    isGoogleFont
  ) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse && !isHtmlResponse(cachedResponse)) {
          return cachedResponse;
        }
        return fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok && !isHtmlResponse(networkResponse)) {
              const clone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, clone)).catch(() => {});
            }
            return networkResponse;
          })
          .catch(() => new Response('', { status: 404, statusText: 'Offline Image' }));
      })
    );
    return;
  }
});

// =========================================================================
// Web Push Notifications (Works on Web Browsers & Play Store TWA App)
// =========================================================================
self.addEventListener('push', (event) => {
  let data = {
    title: 'मराठा सेवा संघ महाराष्ट्र राज्य',
    body: 'मराठा सेवा संघाची नवीन महत्त्वाची सूचना प्रसिद्ध झाली आहे.',
    url: '/',
    icon: '/mss-logo.svg',
    badge: '/mss-logo.svg',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      if (parsed && typeof parsed === 'object') {
        data = {
          title: String(parsed.title || data.title),
          body: String(parsed.body || data.body),
          url: typeof parsed.url === 'string' && parsed.url.startsWith('/') ? parsed.url : '/',
          icon: '/mss-logo.svg',
          badge: '/mss-logo.svg',
        };
      }
    } catch {
      const txt = event.data.text();
      if (txt) data.body = txt;
    }
  }

  const options = {
    body: data.body,
    icon: data.icon,
    badge: data.badge,
    vibrate: [200, 100, 200],
    tag: 'mahasangh-push-alert',
    renotify: true,
    data: {
      url: data.url,
    },
  };

  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const rawUrl = event.notification?.data?.url;
  const safePath =
    typeof rawUrl === 'string' && rawUrl.startsWith('/') && !rawUrl.startsWith('//')
      ? rawUrl
      : '/';
  const targetUrl = new URL(safePath, self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.navigate(targetUrl).catch(() => {});
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});

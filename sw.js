// Closet Planner service worker: app shell cached on install, AI model cached the first time it's used.
const VERSION = 'v1';
const SHELL = `shell-${VERSION}`, MODEL = 'model-v1', FONTS = 'fonts-v1';
const SHELL_FILES = ['./', 'index.html', 'bgr.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('shell-') && k !== SHELL).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Background-removal model + wasm: cache-first, they never change.
  if (url.origin === location.origin && url.pathname.includes('/bg/')) {
    e.respondWith(caches.open(MODEL).then(async c => (await c.match(req)) ||
      fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })));
    return;
  }
  // Google Fonts: cache-first.
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONTS).then(async c => (await c.match(req)) ||
      fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => Response.error())));
    return;
  }
  // App shell: network-first so updates show up, cache as offline fallback.
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(r => {
      if (r.ok) caches.open(SHELL).then(c => c.put(req, r.clone()));
      return r;
    }).catch(async () => (await caches.match(req)) || caches.match('index.html')));
  }
});

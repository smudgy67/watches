/* serves the unlocked files, which are kept only on this device */
const BASE = new URL('./', self.registration.scope).pathname;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || !u.pathname.startsWith(BASE + 'app/')) return;
  let p = u.pathname; if (p.endsWith('/')) p += 'index.html';
  e.respondWith(caches.match(u.origin + p, { ignoreSearch: true }).then(r => r ||
    (e.request.mode === 'navigate' ? Response.redirect(BASE + u.hash, 302) : new Response('', { status: 404 }))));
});

// Khung PWA: giữ sẵn khung app để mở nhanh. Dữ liệu luôn lấy trực tiếp từ máy chủ. (đổi tên V khi đổi app)
const V = 'x336-v49f';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.hostname.endsWith('google.com') || u.hostname.endsWith('googleusercontent.com')) return;
  const keep = r => { if (r && r.ok) { const c = r.clone(); caches.open(V).then(ch => ch.put(q, c)); } return r; };
  if (u.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.match(q).then(h => h || fetch(q).then(keep)));
  } else if (u.origin === location.origin) {
    e.respondWith(fetch(q.url, { cache: 'no-cache' }).then(keep).catch(() => caches.match(q, { ignoreSearch: true })));
  }
});
 
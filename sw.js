/* Service worker của Sổ tay công thức.
 * - Mở trang: ưu tiên bản mới từ mạng; mất mạng thì dùng bản đã lưu -> dùng được khi offline.
 * - Tệp tĩnh (icon, manifest): lấy từ bộ nhớ đệm trước.
 * - Lời gọi OpenRouter (khác nguồn) không bị chặn hay lưu lại.
 * Đổi CACHE khi thay danh sách SHELL. */
const CACHE = 'vi-cong-thuc-v29';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'config.js', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin && u.hostname !== 'cdn.jsdelivr.net') return; /* thư viện PDF + font: lưu lại để xuất PDF được cả khi offline */
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return res; })
      .catch(() => caches.match('index.html').then(h => h || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; })));
});

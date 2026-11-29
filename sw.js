// Service Worker: يحفظ واجهة التطبيق للعمل دون إنترنت. رقم الإصدار يحدّثه build.mjs تلقائيًا
const VERSION = '26c900a02e';
const CACHE = 'iltizam-' + VERSION;
const SHELL = ["./","index.html","styles.css","firebase-config.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","app.js","chunks/admin-U55523QI.js","chunks/chunk-JU664G46.js","chunks/player-G26FKKHX.js"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// ملفات التطبيق: الشبكة أولًا ثم النسخة المحفوظة، حتى تصل التحديثات فورًا وتعمل دون اتصال
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('index.html')))
  );
});

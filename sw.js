/* Service Worker YOU WEAR — офлайн-кэш статики.
   - оболочка (html/js/json/icon) — сеть → кэш
   - картинки — cache-first + обновление в фоне
   - аудио/видео — не перехватываем (нужны Range-запросы) */
const CACHE = 'yw-cache-v20';
const SHELL = ['./', 'index.html', 'i18n-extra.js', 'vendor/perfect-freehand.js', 'tg.html', 'app.js', 'manifest.json', 'icon.svg', 'apple-touch-icon.png'];
const MEDIA_RE = /\.(jpg|jpeg|png|webp|gif|svg|ico)$/i;
const STREAM_RE = /\.(mp4|mov|m4v|mp3|m4a|aac|ogg|wav)$/i;
const DOWNLOAD_RE = /\.(apk|zip|dmg|exe|msi)$/i;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;   // google fonts и прочее — напрямую
  if (STREAM_RE.test(url.pathname)) return;          // видео/аудио — напрямую
  if (DOWNLOAD_RE.test(url.pathname)) return;        // apk/zip — напрямую, в кэш не кладём

  // Навигация: сеть → кэш index.html
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put('index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // Картинки: cache-first, в фоне обновляем
  if (MEDIA_RE.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req)
          .then(res => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Остальное (js/css/json): сеть → кэш
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});

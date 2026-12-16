/* Service Worker for Salom · Shalom PWA — caches core app shell & visited audio clips for offline use */
const CACHE_NAME = 'salom-shalom-v6';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './styles/main.css',
  './js/app.js',
  './js/dom.js',
  './js/state.js',
  './js/i18n.js',
  './js/scriptUtils.js',
  './js/audio.js',
  './js/speech.js',
  './js/data/alphabetUz.js',
  './js/data/alphabetHe.js',
  './js/data/lexicon.js',
  './js/data/lexiconExtra.js',
  './js/data/dialogues.js',
  './js/data/curriculum.js',
  './js/data/curriculumExtra.js',
  './js/components/icons.js',
  './js/components/tracer.js',
  './js/components/lessonRunner.js',
  './js/components/pathView.js',
  './js/components/alphabetView.js',
  './js/components/phrasebookView.js',
  './js/components/settingsView.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for static audio files; network-first with cache fallback for code/HTML so updates land quickly
  if (url.pathname.includes('/assets/audio/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return resp;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});

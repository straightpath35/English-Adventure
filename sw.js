const CACHE_NAME = "english-adventure-v6";
const PRECACHE = ["./", "./index.html", "./style.css", "./script.js", "./app.js", "./math.js", "./manifest.json", "./Currency_Notes/5_note.jpg", "./Currency_Notes/10_note.jpg", "./Currency_Notes/20_note.jpeg", "./Currency_Notes/50_note.jpg", "./Currency_Notes/100_note.jpeg", "./Currency_Notes/500_note.jpeg", "./Currency_Notes/1000_note.jpeg", "./Currency_Notes/5000_note.jpeg", "./assets/sheru/sheru_welcome.webp", "./assets/sheru/sheru_idle.webp", "./assets/sheru/sheru_correct.webp", "./assets/sheru/sheru_incorrect.webp", "./assets/sheru/sheru_celebration.webp"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});

export const APP_ICON_SOURCE = String.raw`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="SignSpeak AI">
  <defs>
    <linearGradient id="bg" x1="60" y1="452" x2="452" y2="60" gradientUnits="userSpaceOnUse">
      <stop stop-color="#5436df"/>
      <stop offset=".5" stop-color="#267ed7"/>
      <stop offset="1" stop-color="#16c9c2"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="#f7fbfa"/>
  <path fill="url(#bg)" d="M116 407c-45 0-78-33-78-78V184c0-18 14-32 32-32s32 14 32 32v82h9V139c0-20 16-36 36-36s36 16 36 36v121h9V115c0-20 16-36 36-36s36 16 36 36v147h9V145c0-20 16-36 36-36s36 16 36 36v147l27-29c15-16 38-17 54-3 17 15 19 41 4 59l-73 81c-8 8-18 11-29 11Z"/>
  <path d="M299 287h38c13 0 14-45 30-45s20 81 37 81 21-138 40-138 24 102 42 102h10" fill="none" stroke="#16c9c2" stroke-width="16" stroke-linecap="round"/>
</svg>`;

export const APP_ICON_192_BASE64 = "__APP_ICON_192_BASE64__";
export const APP_ICON_512_BASE64 = "__APP_ICON_512_BASE64__";

export const PWA_MANIFEST_SOURCE = String.raw`{
  "id": "/",
  "name": "SignSpeak AI",
  "short_name": "SignSpeak",
  "description": "AI-assisted sign-language recognition and communication.",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "any",
  "background_color": "#0d1c23",
  "theme_color": "#142b35",
  "categories": ["accessibility", "communication", "productivity"],
  "icons": [
    {
      "src": "/app-icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/app-icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/app-icon.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}`;

export const SERVICE_WORKER_SOURCE = String.raw`const CACHE_NAME = "signspeak-shell-v3";
const APP_SHELL = ["/", "/manifest.webmanifest", "/app-icon.svg", "/app-icon-192.png", "/app-icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("/", copy));
          return response;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  );
});`;

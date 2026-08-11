export const ROUTES = Object.freeze({
  home: "/",
  index: "/index.html",
  health: "/api/health",
  manifest: "/manifest.webmanifest",
  serviceWorker: "/service-worker.js",
  appIcon: "/app-icon.svg",
  appIcon192: "/app-icon-192.png",
  appIcon512: "/app-icon-512.png"
});

export const PAGE_HEADERS = Object.freeze({
  "content-type": "text/html; charset=UTF-8",
  "cache-control": "no-store, no-cache, must-revalidate",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(self), microphone=(self)"
});

export const JSON_HEADERS = Object.freeze({
  "content-type": "application/json; charset=UTF-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff"
});

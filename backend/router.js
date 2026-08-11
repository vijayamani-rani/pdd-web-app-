import { ROUTES } from "./config.js";
import { handleHealth } from "./handlers/health.js";
import { handlePage } from "./handlers/page.js";
import {
  handleAppIcon,
  handleManifest,
  handlePngIcon,
  handleServiceWorker
} from "./handlers/pwa.js";
import { notFound } from "./responses.js";

export function createRouter({ page }) {
  return async function route(request) {
    const url = new URL(request.url);

    if (url.pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }

    if (url.pathname === ROUTES.health) {
      return handleHealth(request);
    }

    if (url.pathname === ROUTES.manifest) {
      return handleManifest(request);
    }

    if (url.pathname === ROUTES.serviceWorker) {
      return handleServiceWorker(request);
    }

    if (url.pathname === ROUTES.appIcon) {
      return handleAppIcon(request);
    }

    if (url.pathname === ROUTES.appIcon192) {
      return handlePngIcon(request, 192);
    }

    if (url.pathname === ROUTES.appIcon512) {
      return handlePngIcon(request, 512);
    }

    const spaRoutes = new Set(["/", "/index.html", "/home", "/library", "/saved", "/sign-ai", "/history", "/profile"]);
    if (spaRoutes.has(url.pathname)) {
      return handlePage(request, page);
    }

    return notFound();
  };
}

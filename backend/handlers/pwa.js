import {
  APP_ICON_SOURCE,
  APP_ICON_192_BASE64,
  APP_ICON_512_BASE64,
  PWA_MANIFEST_SOURCE,
  SERVICE_WORKER_SOURCE
} from "../pwa.js";
import { methodNotAllowed } from "../responses.js";

function textResponse(request, body, contentType) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return methodNotAllowed(["GET", "HEAD"]);
  }
  return new Response(request.method === "HEAD" ? null : body, {
    headers: {
      "content-type": contentType,
      "cache-control": "no-cache",
      "x-content-type-options": "nosniff"
    }
  });
}

export function handleManifest(request) {
  return textResponse(
    request,
    PWA_MANIFEST_SOURCE,
    "application/manifest+json; charset=UTF-8"
  );
}

export function handleServiceWorker(request) {
  return textResponse(
    request,
    SERVICE_WORKER_SOURCE,
    "text/javascript; charset=UTF-8"
  );
}

export function handleAppIcon(request) {
  return textResponse(
    request,
    APP_ICON_SOURCE,
    "image/svg+xml; charset=UTF-8"
  );
}

export function handlePngIcon(request, size) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return methodNotAllowed(["GET", "HEAD"]);
  }
  const base64 = size === 192 ? APP_ICON_192_BASE64 : APP_ICON_512_BASE64;
  try {
    const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
    return new Response(request.method === "HEAD" ? null : bytes, {
      headers: {
        "content-type": "image/png",
        "cache-control": "public, max-age=86400",
        "x-content-type-options": "nosniff"
      }
    });
  } catch (error) {
    return new Response(null, { status: 404 });
  }
}

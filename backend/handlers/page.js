import { html, methodNotAllowed } from "../responses.js";

export function handlePage(request, page) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return methodNotAllowed(["GET", "HEAD"]);
  }

  return request.method === "HEAD"
    ? new Response(null, { status: 200 })
    : html(page);
}

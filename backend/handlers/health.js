import { json, methodNotAllowed } from "../responses.js";

export function handleHealth(request) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return methodNotAllowed(["GET", "HEAD"]);
  }

  const body = {
    ok: true,
    service: "signspeak-backend"
  };

  return request.method === "HEAD"
    ? new Response(null, { status: 200 })
    : json(body);
}

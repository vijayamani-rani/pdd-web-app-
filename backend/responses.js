import { JSON_HEADERS, PAGE_HEADERS } from "./config.js";

export function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: PAGE_HEADERS
  });
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: JSON_HEADERS
  });
}

export function notFound() {
  return json({ error: "Not found" }, 404);
}

export function methodNotAllowed(allowedMethods) {
  return new Response(
    JSON.stringify({ error: "Method not allowed" }),
    {
      status: 405,
      headers: {
        ...JSON_HEADERS,
        allow: allowedMethods.join(", ")
      }
    }
  );
}

import test from "node:test";
import assert from "node:assert/strict";
import { createRouter } from "../backend/router.js";
import { ISL_CATEGORIES } from "../app/data/isl-signs.mjs";

const samplePage = "<html><head><title>SignSpeak AI</title></head><body>SignSpeak AI</body></html>";
const route = createRouter({ page: samplePage });

test("GET / returns 200 and HTML page with proper headers", async () => {
  const req = new Request("http://localhost/");
  const res = await route(req);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "text/html; charset=UTF-8");
  assert.equal(res.headers.get("x-content-type-options"), "nosniff");
  const text = await res.text();
  assert.equal(text, samplePage);
});

test("HEAD / returns 200 without body", async () => {
  const req = new Request("http://localhost/", { method: "HEAD" });
  const res = await route(req);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.equal(text, "");
});

test("POST / returns 405 Method Not Allowed", async () => {
  const req = new Request("http://localhost/", { method: "POST" });
  const res = await route(req);
  assert.equal(res.status, 405);
  assert.equal(res.headers.get("allow"), "GET, HEAD");
});

test("GET /index.html returns 200 HTML page", async () => {
  const req = new Request("http://localhost/index.html");
  const res = await route(req);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.equal(text, samplePage);
});

test("GET SPA routes (/library, /profile, /sign-ai, /saved, /history) return 200 HTML page", async () => {
  for (const path of ["/library", "/profile", "/sign-ai", "/saved", "/history"]) {
    const req = new Request(`http://localhost${path}`);
    const res = await route(req);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-type"), "text/html; charset=UTF-8");
    const text = await res.text();
    assert.equal(text, samplePage);
  }
});

test("GET /api/health returns 200 JSON status", async () => {
  const req = new Request("http://localhost/api/health");
  const res = await route(req);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "application/json; charset=UTF-8");
  const data = await res.json();
  assert.deepEqual(data, { ok: true, service: "signspeak-backend" });
});

test("HEAD /api/health returns 200 without body", async () => {
  const req = new Request("http://localhost/api/health", { method: "HEAD" });
  const res = await route(req);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.equal(text, "");
});

test("POST /api/health returns 405", async () => {
  const req = new Request("http://localhost/api/health", { method: "POST" });
  const res = await route(req);
  assert.equal(res.status, 405);
});

test("GET /manifest.webmanifest returns valid webmanifest", async () => {
  const req = new Request("http://localhost/manifest.webmanifest");
  const res = await route(req);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "application/manifest+json; charset=UTF-8");
  const data = await res.json();
  assert.equal(data.name, "SignSpeak AI");
  assert.equal(data.start_url, "/");
});

test("GET /service-worker.js returns javascript content", async () => {
  const req = new Request("http://localhost/service-worker.js");
  const res = await route(req);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "text/javascript; charset=UTF-8");
  const text = await res.text();
  assert.ok(text.includes("CACHE_NAME"));
});

test("GET /app-icon.svg returns SVG content", async () => {
  const req = new Request("http://localhost/app-icon.svg");
  const res = await route(req);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "image/svg+xml; charset=UTF-8");
  const text = await res.text();
  assert.ok(text.includes("<svg"));
});

test("GET /favicon.ico returns 204 No Content", async () => {
  const req = new Request("http://localhost/favicon.ico");
  const res = await route(req);
  assert.equal(res.status, 204);
});

test("GET /unknown-path returns 404 JSON error", async () => {
  const req = new Request("http://localhost/unknown-path");
  const res = await route(req);
  assert.equal(res.status, 404);
  const data = await res.json();
  assert.deepEqual(data, { error: "Not found" });
});

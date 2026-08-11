import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { execSync } from "node:child_process";

test("build script produces valid server and public dist artifacts", async () => {
  execSync("node build.mjs", { cwd: process.cwd(), stdio: "pipe" });

  const serverFile = await stat("dist/server/index.js");
  assert.ok(serverFile.size > 1000, "Server index.js should exist and not be empty");

  const publicHtml = await readFile("dist/public/index.html", "utf8");
  assert.ok(/<!doctype html>/i.test(publicHtml), "Public index.html should contain HTML document");
  assert.ok(publicHtml.includes("SignSpeak"), "Public index.html should mention SignSpeak");

  const manifest = JSON.parse(await readFile("dist/public/manifest.webmanifest", "utf8"));
  assert.equal(manifest.name, "SignSpeak AI");
  assert.equal(manifest.short_name, "SignSpeak");

  const serviceWorker = await readFile("dist/public/service-worker.js", "utf8");
  assert.ok(serviceWorker.includes("CACHE_NAME"), "Service worker should be included");

  const svgIcon = await readFile("dist/public/app-icon.svg", "utf8");
  assert.ok(svgIcon.includes("<svg"), "SVG icon should be included");

  const icon192 = await stat("dist/public/app-icon-192.png");
  assert.ok(icon192.size > 0, "192px PNG icon should exist");

  const icon512 = await stat("dist/public/app-icon-512.png");
  assert.ok(icon512.size > 0, "512px PNG icon should exist");
});

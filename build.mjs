import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import {
  APP_ICON_SOURCE,
  PWA_MANIFEST_SOURCE,
  SERVICE_WORKER_SOURCE
} from "./backend/pwa.js";
import { createIslSignLibrary } from "./app/data/isl-signs.mjs";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await mkdir("dist/public", { recursive: true });
await mkdir("dist/.openai", { recursive: true });

const source = await readFile("worker.js", "utf8");
const image = await readFile("app/assets/storm-dashboard.webp");
const logo = await readFile("app/assets/signspeak-logo-final.png");
const loginImage = await readFile("app/assets/bridge-login-clear.webp");
const appIcon192 = await readFile("app/assets/app-icon-192.png");
const appIcon512 = await readFile("app/assets/app-icon-512.png");
const signLibrary = createIslSignLibrary();
const bundled = source.replace(
  /__STORM_DATA_URL__/g,
  `data:image/webp;base64,${image.toString("base64")}`
).replace(
  /__LOGO_DATA_URL__/g,
  `data:image/png;base64,${logo.toString("base64")}`
).replace(
  /__LOGIN_DATA_URL__/g,
  `data:image/webp;base64,${loginImage.toString("base64")}`
).replace(
  /__SIGN_LIBRARY_DATA__/g,
  JSON.stringify(signLibrary)
);

await writeFile("dist/server/index.js", bundled);
const pageMatch = bundled.match(
  /const page = String\.raw`([\s\S]*)`;\r?\n\r?\nconst route/
);
if (!pageMatch) {
  throw new Error("Could not extract the Firebase Hosting page from worker.js");
}
await writeFile("dist/public/index.html", pageMatch[1]);
await writeFile(
  "dist/public/manifest.webmanifest",
  PWA_MANIFEST_SOURCE
);
await writeFile("dist/public/service-worker.js", SERVICE_WORKER_SOURCE);
await writeFile("dist/public/app-icon.svg", APP_ICON_SOURCE);
await writeFile("dist/public/app-icon-192.png", appIcon192);
await writeFile("dist/public/app-icon-512.png", appIcon512);
await cp("backend", "dist/server/backend", { recursive: true });
const pwaModule = await readFile("backend/pwa.js", "utf8");
await writeFile(
  "dist/server/backend/pwa.js",
  pwaModule
    .replace("__APP_ICON_192_BASE64__", appIcon192.toString("base64"))
    .replace("__APP_ICON_512_BASE64__", appIcon512.toString("base64"))
);
await cp(".openai/hosting.json", "dist/.openai/hosting.json");

console.log("Built SignSpeak AI and embedded its application assets in dist/");
console.log(`Embedded ${signLibrary.length} modular ISL dictionary entries.`);

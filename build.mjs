import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });

const source = await readFile("worker.js", "utf8");
const image = await readFile("app/assets/bridge-login.webp");
const bundled = source.replace(
  "__BRIDGE_DATA_URL__",
  `data:image/webp;base64,${image.toString("base64")}`
);

await writeFile("dist/server/index.js", bundled);
await cp(".openai/hosting.json", "dist/.openai/hosting.json");

console.log("Built login page and embedded its bridge image in dist/");

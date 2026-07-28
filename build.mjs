import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await mkdir("dist/.openai", { recursive: true });
await cp("worker.js", "dist/server/index.js");
await cp(".openai/hosting.json", "dist/.openai/hosting.json");

console.log("Built dependency-free worker in dist/");

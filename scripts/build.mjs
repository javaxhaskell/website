import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";
import { killPort } from "./kill-port.mjs";

/**
 * Production builds must not run while `next dev` is active — both write to
 * `.next` and corrupt the dev server's webpack cache (500 / MODULE_NOT_FOUND).
 */
const ports = [3000, 3001, 3002];
let stopped = 0;

for (const port of ports) {
  stopped += killPort(port);
}

if (stopped > 0) {
  console.log(`Stopped dev server(s) before build (${stopped} process(es)).`);
}

rmSync(".next", { recursive: true, force: true });

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

process.exit(result.status ?? 1);

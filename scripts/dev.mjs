import { spawn } from "node:child_process";
import { rmSync } from "node:fs";
import { killPort } from "./kill-port.mjs";

const clean = process.argv.includes("--clean");
const ports = [3000, 3001, 3002];

for (const port of ports) {
  const killed = killPort(port);
  if (killed > 0) {
    console.log(`Stopped ${killed} stale process(es) on port ${port}.`);
  }
}

if (clean) {
  rmSync(".next", { recursive: true, force: true });
  console.log("Cleared .next cache.");
}

const child = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

child.on("exit", (code) => process.exit(code ?? 0));

process.on("SIGINT", () => child.kill("SIGINT"));
process.on("SIGTERM", () => child.kill("SIGTERM"));

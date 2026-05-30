import { execSync } from "node:child_process";

/** Stop any process listening on a port (e.g. stale `next dev` instances). */
export function killPort(port) {
  try {
    const output = execSync(`lsof -ti:${port}`, { encoding: "utf8" }).trim();
    if (!output) return 0;

    const pids = output.split("\n").filter(Boolean);
    for (const pid of pids) {
      try {
        process.kill(Number(pid), "SIGTERM");
      } catch {
        /* already exited */
      }
    }

    // Give processes a moment to release the port.
    execSync("sleep 0.3");
    return pids.length;
  } catch {
    return 0;
  }
}

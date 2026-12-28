// `pnpm run check:addresses`: the built site answers under Cloudflare's local runtime.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { requestAll } from "../content/hosting/requests.ts";

const START_MILLISECONDS = 120_000;
const siteDirectory = fileURLToPath(new URL("..", import.meta.url));
const repositoryRoot = path.join(siteDirectory, "..");

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });
}

const output = path.join(siteDirectory, "build", "client");
if (!existsSync(path.join(output, "_redirects"))) {
  console.error("There is no built site in site/build/client: run `pnpm run build` first.");
  process.exit(1);
}

const require = createRequire(path.join(siteDirectory, "package.json"));
const wrangler = path.join(path.dirname(require.resolve("wrangler/package.json")), "bin", "wrangler.js");
const port = await freePort();
const server = spawn(
  process.execPath,
  [wrangler, "dev", "--config", path.join(repositoryRoot, "wrangler.jsonc"), "--ip", "127.0.0.1", "--port", String(port), "--inspector-port", String(await freePort())],
  { cwd: repositoryRoot, detached: true, stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, WRANGLER_SEND_METRICS: "false" } },
);
let log = "";
server.stdout.on("data", (chunk) => (log += chunk));
server.stderr.on("data", (chunk) => (log += chunk));
// The group: wrangler runs the runtime as a child of its own.
const stop = () => {
  if (server.exitCode === null) process.kill(-server.pid!, "SIGTERM");
};
process.on("SIGINT", () => {
  stop();
  process.exit(130);
});

let failures: string[] = [];
try {
  const origin = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + START_MILLISECONDS;
  for (;;) {
    if (server.exitCode !== null) throw new Error(`wrangler dev stopped:\n${log}`);
    try {
      await fetch(origin, { redirect: "manual" });
      break;
    } catch (error) {
      if (Date.now() > deadline) throw new Error(`wrangler dev did not answer: ${(error as Error).message}\n${log}`);
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  const answered = await requestAll(origin, output);
  failures = answered.failures;
  console.log(
    `requested ${answered.served} pages and files (200), ${answered.redirects} redirect sources (301) and ${answered.absent} absent addresses (404)`,
  );
} finally {
  stop();
}

for (const failure of failures) console.error(failure);
if (failures.length > 0) process.exit(1);
console.log("every address answers");

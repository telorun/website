// Every address of a built site, requested: its pages and files answer 200, every redirect answers
// one 301 to the address written for it, and anything else 404.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { isDynamic, readRedirectsFile } from "./redirects.ts";

const AT_ONCE = 12;
const ABSENT = ["/no-such-page/at-all", "/pl/no-such-page", "/schemas/log-record.json", "/sbom", "/learn/no-such-page"];

/** The files of the built site as the addresses they answer at. */
export function builtAddresses(directory: string, relative = ""): string[] {
  return readdirSync(path.join(directory, relative), { withFileTypes: true }).flatMap((entry) => {
    const file = `${relative}/${entry.name}`;
    if (entry.isDirectory()) return builtAddresses(directory, file);
    // Cloudflare reads these two and serves neither; a 404 page is what an unknown address gets.
    if (/^\/(_redirects|_headers)$/.test(file) || file.endsWith("/404.html")) return [];
    if (!file.endsWith(".html")) return [file];
    const page = file.slice(0, -".html".length);
    return [page === "/index" ? "/" : page];
  });
}

/** A request standing for every address a splat or a placeholder matches. */
const sample = (text: string) => text.replace("*", "build/logging").replace(":splat", "build/logging").replace(/:module\b/, "sql");

export async function requestAll(origin: string, output: string) {
  const failures: string[] = [];
  const served = builtAddresses(output);
  const redirects = readRedirectsFile(readFileSync(path.join(output, "_redirects"), "utf8"));

  const get = async (address: string) => {
    const response = await fetch(new URL(encodeURI(address), origin), { redirect: "manual" });
    await response.arrayBuffer();
    return response;
  };
  const checks = [
    ...served.map((address) => async () => {
      const { status } = await get(address);
      if (status !== 200) failures.push(`${address} answered ${status}, not 200`);
    }),
    ...redirects.map((rule) => async () => {
      const address = isDynamic(rule.from) ? sample(rule.from) : rule.from;
      const expected = isDynamic(rule.from) ? sample(rule.to) : rule.to;
      const response = await get(address);
      const location = response.headers.get("location");
      if (response.status !== 301 || location !== expected) {
        failures.push(`${address} answered ${response.status} to ${location}, not 301 to ${expected}`);
      }
    }),
    ...ABSENT.map((address) => async () => {
      const { status } = await get(address);
      if (status !== 404) failures.push(`${address} answered ${status}, not 404`);
    }),
  ];
  for (let i = 0; i < checks.length; i += AT_ONCE) await Promise.all(checks.slice(i, i + AT_ONCE).map((check) => check()));
  return { served: served.length, redirects: redirects.length, absent: ABSENT.length, failures: failures.sort() };
}

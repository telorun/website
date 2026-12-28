import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { PAGES } from "../app/site-pages.ts";
import { LIMITS, parseRedirects, redirectsFile, withCompanions } from "../content/hosting/redirects.ts";

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");
const served = [...PAGES.map((page) => page.path), "/sitemap.xml", "/robots.txt", "/share.png"];
const rules = withCompanions(parseRedirects(read("../../redirects.yaml"), served));
const target = new Map(rules.map((rule) => [rule.from, rule.to]));

test("every documentation address of the old site, and its Markdown companion, is redirected", () => {
  const old = read("todays-documentation-addresses.txt").split("\n").filter(Boolean);
  assert.equal(old.length, 117);
  const missing = old.flatMap((address) => [address, `${address}.md`]).filter((address) => !target.has(address));
  assert.deepEqual(missing, []);
});

test("an old address leads to where its page now stands", () => {
  const expected = {
    "/learn/telo-cli": "https://docs.telo.run/reference/cli",
    "/learn/telo-cli.md": "https://docs.telo.run/reference/cli.md",
    "/docs/guides/logging": "https://docs.telo.run/build/logging",
    "/guides/versioning-and-releases": "https://docs.telo.run/release",
    "/cel.md": "https://docs.telo.run/cel.md",
    "/llms.txt": "https://docs.telo.run/llms.txt",
    "/kernel/specs/logging.md": "https://docs.telo.run/reference/kernel/specs/logging.md",
    "/reference/std/:module": "https://hub.telo.run/module/oci/ghcr.io/telorun/:module/",
    "/install.sh": "https://telo.sh/install.sh",
    "/next/*": "https://docs.telo.run/next/:splat",
  };
  assert.deepEqual(Object.fromEntries(Object.keys(expected).map((from) => [from, target.get(from)])), expected);
});

test("a line that hides a page, revives a kept 404 or catches everything is refused", () => {
  for (const [line, why] of [
    ["/for-ai: https://docs.telo.run/x", /the site serves/],
    ["/sitemap.xml: https://docs.telo.run/x", /the site serves/],
    ["/:page: https://docs.telo.run/:page", /the site serves/],
    ["/for-*: https://docs.telo.run/:splat", /the site serves/],
    ["/s*: https://docs.telo.run/:splat", /the site serves/],
    ["/sbo:rest: https://docs.telo.run/x", /stays 404/],
    ["/sbom: https://docs.telo.run/x", /stays 404/],
    ["/schemas/a.json: https://docs.telo.run/x", /stays 404/],
    ["/*: https://docs.telo.run/:splat", /catch-all/],
    ["/a: /b", /https URL/],
  ] as const) {
    assert.throws(() => parseRedirects(line, served), why);
  }
});

test("more redirects than Cloudflare takes fail the build", () => {
  const many = (count: number, from: (i: number) => string) =>
    Array.from({ length: count }, (_, i) => ({ from: from(i), to: "https://docs.telo.run/" }));
  assert.throws(() => redirectsFile(many(LIMITS.staticRedirects + 1, (i) => `/a${i}`)), /static redirects/);
  assert.throws(() => redirectsFile(many(LIMITS.dynamicRedirects + 1, (i) => `/a${i}/*`)), /dynamic redirects/);
});

test("static rules are written before dynamic ones, which Cloudflare requires", () => {
  const to = "https://docs.telo.run/";
  assert.equal(redirectsFile([{ from: "/a/*", to }, { from: "/b", to }]), `/b ${to} 301\n/a/* ${to} 301\n`);
});

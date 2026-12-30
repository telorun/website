import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { lastChanged, sitemap } from "../content/hosting/sitemap.ts";

test("the sitemap lists each page with the date it last changed", () => {
  assert.equal(
    sitemap([{ url: "https://telo.run/", lastmod: "2027-01-18", alternates: [{ language: "pl", url: "https://telo.run/pl" }] }]),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  <url><loc>https://telo.run/</loc><lastmod>2027-01-18</lastmod><xhtml:link rel="alternate" hreflang="pl" href="https://telo.run/pl"/></url>\n</urlset>\n',
  );
});

test("a page is dated by its files' last commit, and by the build before it has one", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "sitemap-"));
  const env = { ...process.env, GIT_COMMITTER_DATE: "2027-01-11T12:00:00Z", GIT_AUTHOR_DATE: "2027-01-11T12:00:00Z" };
  const git = (...args: string[]) =>
    execFileSync("git", ["-C", directory, "-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { env });
  git("init", "--quiet");
  assert.equal(lastChanged(directory, ["a"], "2027-02-01"), "2027-02-01");

  writeFileSync(path.join(directory, "a"), "");
  git("add", "a");
  git("commit", "--quiet", "-m", "a");
  assert.equal(lastChanged(directory, ["a"], "2027-02-01"), "2027-01-11");
  assert.equal(lastChanged(directory, ["b"], "2027-02-01"), "2027-02-01");
});

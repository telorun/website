import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { MISTAKES } from "../app/content/landing.ts";
import { addedLines, linesOf } from "../content/manifest-growth.ts";

const manifest = (name: string) => readFileSync(new URL(`../manifests/${name}/telo.yaml`, import.meta.url), "utf8");

test("the lines a step added are those outside what it kept", () => {
  assert.deepEqual(addedLines(["a", "b", "c"], ["a", "x", "b", "c", "y"]), [1, 4]);
});

test("each step of the story keeps every line of the file before it, except the line it rewrote", () => {
  const gone = (before: string, after: string) => addedLines(linesOf(manifest(after)), linesOf(manifest(before))).map((i) => linesOf(manifest(before))[i]);
  assert.deepEqual(gone("api", "screen"), []);
  assert.deepEqual(gone("screen", "payment"), ["targets: [!ref migrate, !ref server]"]);
});

test("each mistake the landing page shows is one edit of the manifest", () => {
  const payment = manifest("payment");
  for (const { title, before } of MISTAKES) assert.equal(payment.split(before).length, 2, title);
});

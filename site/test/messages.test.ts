import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { format, typeset } from "../app/i18n/format.ts";
import { basePath, DEFAULT_LOCALE, LOCALES, localeOf, localPath } from "../app/i18n/locales.ts";
import { hashOf, problemsOf, readCatalog, readSources } from "../content/messages/check.ts";

const root = fileURLToPath(new URL("../messages", import.meta.url));

for (const { code, name } of LOCALES.filter((locale) => locale.code !== DEFAULT_LOCALE)) {
  test(`${name} translates every message as it reads today`, () => {
    const directory = path.join(root, code);
    const problems = problemsOf(readCatalog(path.join(root, DEFAULT_LOCALE)), readCatalog(directory), readSources(directory));
    assert.deepEqual(problems.map((problem) => `${problem.message} ${problem.text}`), []);
  });
}

test("a translation that is missing, unknown, empty, differently marked or outdated is found", () => {
  const english = { page: { a: "A", b: "B", c: "See <docs>the docs</docs>", d: "New", e: "{count} lines" } };
  const translated = { page: { b: " ", c: "Zobacz <doc>dokumentację</doc>", d: "Stary", e: "Liczba wierszy: {count}", f: "F" } };
  const sources = { page: { b: hashOf("B"), c: hashOf(english.page.c), d: hashOf("Old"), e: hashOf(english.page.e) } };
  assert.deepEqual(
    problemsOf(english, translated, sources).map(({ message, why }) => [message, why]),
    [["page:a", "missing"], ["page:b", "empty"], ["page:c", "marks"], ["page:d", "outdated"], ["page:f", "unknown"]],
  );
});

test("a page keeps its address under each language, and English stands at the root", () => {
  assert.equal(localPath("en", "/#start"), "/#start");
  assert.equal(localPath("pl", "/"), "/pl");
  assert.equal(localPath("pl", "/#start"), "/pl#start");
  assert.equal(localPath("pl", "/for-teams"), "/pl/for-teams");
  assert.deepEqual(["/", "/plans", "/pl", "/pl/for-ai"].map(localeOf), ["en", "en", "pl", "pl"]);
  assert.deepEqual(["/", "/for-ai", "/pl", "/pl/", "/pl/for-ai"].map(basePath), ["/", "/for-ai", "/", "/", "/for-ai"]);
});

test("a number takes the form of the word its language asks for", () => {
  const lines = (count: number) => format("{count} {count:linia|linie|linii}", { count }, "pl");
  assert.deepEqual([1, 2, 5, 12, 22, 66, 101].map(lines), ["1 linia", "2 linie", "5 linii", "12 linii", "22 linie", "66 linii", "101 linii"]);
  assert.throws(() => format("{count}", {}, "pl"), /has no value/);
});

test("a line does not break where its language keeps words and marks together", () => {
  assert.equal(typeset("W API i w bazie", "pl"), "W\u00a0API i\u00a0w\u00a0bazie");
  assert.equal(typeset("Data v databázi", "cs"), "Data v\u00a0databázi");
  assert.equal(typeset("Prêt ? « Oui »", "fr"), "Prêt\u00a0? «\u00a0Oui\u00a0»");
  assert.equal(typeset("a line", "en"), "a line");
  const lines = (count: number) => format("{count:Zeile|Zeilen}", { count }, "de");
  assert.deepEqual([1, 2, 66].map(lines), ["Zeile", "Zeilen", "Zeilen"]);
});

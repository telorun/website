// `pnpm run translations`: what is wrong with the translations. With a language and messages
// (`pl home:hero.title`, or `pl --all`), records that they match the English as it is now.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { DEFAULT_LOCALE, LOCALES } from "../app/i18n/locales.ts";
import { type Catalog, hashOf, problemsOf, readCatalog, readSources, sourcesFile } from "../content/messages/check.ts";

const root = fileURLToPath(new URL("../messages", import.meta.url));
const english = readCatalog(path.join(root, DEFAULT_LOCALE));
const translations = LOCALES.map((locale) => locale.code).filter((code) => code !== DEFAULT_LOCALE);
const [language, ...accepted] = process.argv.slice(2);

const fail = (text: string): never => {
  console.error(text);
  process.exit(1);
};

if (language !== undefined) {
  if (!translations.some((code) => code === language)) fail(`${language} is not a translation: ${translations.join(", ")}`);
  if (accepted.length === 0) fail("name the messages you reviewed, as file:key, or pass --all");
  const directory = path.join(root, language);
  const translated = readCatalog(directory);
  const all = Object.entries(english).flatMap(([file, messages]) => Object.keys(messages).map((key) => `${file}:${key}`));
  const reviewed = new Set(accepted.includes("--all") ? all : accepted);
  for (const message of reviewed) if (!all.includes(message)) fail(`${message} is not an English message`);

  // Written afresh, in the order of the English, without messages that are gone.
  const before = readSources(directory);
  const after: Catalog = {};
  for (const [file, messages] of Object.entries(english)) {
    after[file] = {};
    for (const [key, source] of Object.entries(messages)) {
      const hash = reviewed.has(`${file}:${key}`) && translated[file]?.[key] !== undefined ? hashOf(source) : before[file]?.[key];
      if (hash) after[file][key] = hash;
    }
  }
  writeFileSync(sourcesFile(directory), `${JSON.stringify(after, null, 2)}\n`);
}

let count = 0;
for (const code of translations) {
  const directory = path.join(root, code);
  for (const problem of problemsOf(english, readCatalog(directory), readSources(directory))) {
    console.error(`${code}  ${problem.message} ${problem.text}`);
    count++;
  }
}
if (count > 0) fail(`${count} to fix`);
console.log("every translation is complete and up to date");

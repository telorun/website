// What is wrong with the translations. A translation stands beside the hash of the English it was
// made from, in `sources.json`, so an English message that changed names the ones to look at again.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

type Messages = Record<string, string>;
export type Catalog = Record<string, Messages>;

const SOURCES = "sources.json";

export const hashOf = (text: string) => createHash("sha256").update(text).digest("hex").slice(0, 10);

/** The messages of one language, by file. */
export function readCatalog(directory: string): Catalog {
  const files = readdirSync(directory).filter((file) => file.endsWith(".json") && file !== SOURCES);
  return Object.fromEntries(
    files.sort().map((file) => [file.slice(0, -".json".length), JSON.parse(readFileSync(path.join(directory, file), "utf8"))]),
  );
}

export const sourcesFile = (directory: string) => path.join(directory, SOURCES);

export function readSources(directory: string): Catalog {
  const file = sourcesFile(directory);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}

/** The tags and placeholders of a message, in an order that does not depend on the language's. */
const marks = (text: string) => (text.match(/<\/?\w+>|\{\w+\}/g) ?? []).sort().join(" ");

export interface Problem {
  /** `file:key`. */
  message: string;
  why: "missing" | "unknown" | "empty" | "marks" | "outdated";
  text: string;
}

export function problemsOf(english: Catalog, translated: Catalog, sources: Catalog): Problem[] {
  const problems: Problem[] = [];
  for (const [file, messages] of Object.entries(english)) {
    for (const [key, source] of Object.entries(messages)) {
      const message = `${file}:${key}`;
      const translation = translated[file]?.[key];
      if (translation === undefined) {
        problems.push({ message, why: "missing", text: "has no translation" });
        continue;
      }
      if (!translation.trim()) problems.push({ message, why: "empty", text: "is empty" });
      else if (marks(translation) !== marks(source)) {
        problems.push({ message, why: "marks", text: `has "${marks(translation)}" where the English has "${marks(source)}"` });
      }
      if (sources[file]?.[key] !== hashOf(source)) {
        problems.push({ message, why: "outdated", text: "was not reviewed since the English changed" });
      }
    }
  }
  for (const [file, messages] of Object.entries(translated)) {
    for (const key of Object.keys(messages)) {
      if (english[file]?.[key] === undefined) problems.push({ message: `${file}:${key}`, why: "unknown", text: "is not an English message" });
    }
  }
  return problems;
}

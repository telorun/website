import before from "../../manifests/screen/telo.yaml?raw";
import after from "../../manifests/change-request/telo.yaml?raw";
import { addedLines, linesOf } from "../../content/manifest-growth.ts";
import type { Locale } from "../i18n/locales.ts";
import { sampleIn } from "../i18n/sample.ts";

/** The lines the change request added to the manifest. */
export function changeRequestLines(locale: Locale): string[] {
  const sample = sampleIn(locale);
  const lines = linesOf(sample.manifest(after));
  return addedLines(linesOf(sample.manifest(before)), lines).map((index) => lines[index]);
}

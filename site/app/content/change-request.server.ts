import before from "../../manifests/screen/telo.yaml?raw";
import after from "../../manifests/change-request/telo.yaml?raw";
import { addedLines, linesOf } from "../../content/manifest-growth.ts";

/** The lines the change request added to the manifest. */
export function changeRequestLines(): string[] {
  const lines = linesOf(after);
  return addedLines(linesOf(before), lines).map((index) => lines[index]);
}

import recorded from "../../recorded/describe.txt?raw";

/** What `telo describe` printed for one entry point of the app: the lines a request sets off. */
export function requestExcerpt(): string {
  const lines = recorded.split("\n");
  const from = lines.findIndex((line) => line.includes("handler → payExpense  Local.Workflow  [trigger.inbound]") && line.startsWith("  "));
  const to = lines.findIndex((line) => line.includes("journal declares Journal.Journal"));
  if (from < 0 || to < from) throw new Error("recorded/describe.txt no longer holds the payment's entry point");
  const indent = lines[from].length - lines[from].trimStart().length;
  return lines.slice(from, to + 1).map((line) => line.slice(indent)).join("\n");
}

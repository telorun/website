// The rendered client directory as static hosting serves it: `<address>.html` and `404.html`.
import { readdirSync, renameSync, rmSync, rmdirSync } from "node:fs";
import path from "node:path";

export function flattenPages(root: string, directory = root): void {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "assets" && entry.name !== "client") flattenPages(root, file);
      if (readdirSync(file).length === 0) rmdirSync(file);
    } else if (entry.name.endsWith(".data") || entry.name === "__spa-fallback.html") {
      // Navigation is ordinary links, so no page asks for its data.
      rmSync(file);
    } else if (entry.name === "index.html" && directory !== root) {
      renameSync(file, `${directory}.html`);
    }
  }
  // The pages load none of the router's scripts: only its styles and fonts are used.
  if (directory === root) {
    const assets = path.join(root, "assets");
    for (const file of readdirSync(assets)) if (file.endsWith(".js")) rmSync(path.join(assets, file));
  }
}

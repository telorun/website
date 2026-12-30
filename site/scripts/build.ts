// `pnpm run build`: the static site, in site/build/client.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

import { DEFAULT_LOCALE, LOCALES, localPath } from "../app/i18n/locales.ts";
import { LOCAL_PAGES, ORIGIN } from "../app/site-pages.ts";
import { parseRedirects, redirectsFile, withCompanions } from "../content/hosting/redirects.ts";
import { builtAddresses } from "../content/hosting/requests.ts";
import { lastChanged, robots, sitemap } from "../content/hosting/sitemap.ts";
import { flattenPages } from "./static-output.ts";

const siteDirectory = fileURLToPath(new URL("..", import.meta.url));
const output = path.join(siteDirectory, "build", "client");

// Read first: a wrong line fails before anything is rendered.
const written = readFileSync(path.join(siteDirectory, "..", "redirects.yaml"), "utf8");
const rules = withCompanions(parseRedirects(written, LOCAL_PAGES.map((page) => page.address)));
const redirects = redirectsFile(rules);

const require = createRequire(path.join(siteDirectory, "package.json"));
const reactRouter = path.join(path.dirname(require.resolve("@react-router/dev/package.json")), "bin.js");
const rendered = spawnSync(process.execPath, [reactRouter, "build", "--logLevel", "warn"], {
  cwd: siteDirectory,
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});
if (rendered.status !== 0) {
  console.error("build failed: the pages could not be rendered");
  process.exit(1);
}
flattenPages(output);

// The scripts the pages load, built apart from the pages themselves: the pages are not hydrated.
process.env.NODE_ENV = "production";
await build({
  configFile: false,
  root: siteDirectory,
  base: "/",
  publicDir: false,
  logLevel: "warn",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: output,
    // The pages are already there.
    emptyOutDir: false,
    modulePreload: false,
    rollupOptions: {
      // Radix marks its modules "use client", which means nothing to a browser bundle.
      onwarn(warning, warn) {
        if (warning.code !== "MODULE_LEVEL_DIRECTIVE") warn(warning);
      },
      input: path.join(siteDirectory, "app", "client", "main.ts"),
      // A hashed chunk goes where `_headers` calls a file immutable; the entry keeps its address.
      output: { entryFileNames: "client/main.js", chunkFileNames: "assets/[name]-[hash].js" },
    },
  },
});

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  path.join(output, "sitemap.xml"),
  sitemap(
    LOCAL_PAGES.map(({ page, locale, address }) => ({
      url: `${ORIGIN}${address}`,
      lastmod: lastChanged(siteDirectory, [...page.sources, ...page.messages.map((file) => `messages/${locale}/${file}.json`)], today),
      alternates: [
        ...LOCALES.map(({ code }) => ({ language: code, url: `${ORIGIN}${localPath(code, page.path)}` })),
        { language: "x-default", url: `${ORIGIN}${localPath(DEFAULT_LOCALE, page.path)}` },
      ],
    })),
  ),
);
writeFileSync(path.join(output, "robots.txt"), robots(ORIGIN));
// Again, now that every file is there: a splat or a placeholder must hide none of them.
parseRedirects(written, builtAddresses(output));
writeFileSync(path.join(output, "_redirects"), redirects);
writeFileSync(path.join(output, "_headers"), "/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n");
console.log(`built ${LOCAL_PAGES.length} pages in ${LOCALES.length} languages and their 404.html, ${rules.length} redirects, into site/build/client`);

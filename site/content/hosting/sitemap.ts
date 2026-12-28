import { execFileSync } from "node:child_process";

export function sitemap(entries: { url: string; lastmod: string }[]): string {
  const rows = entries.map((e) => `  <url><loc>${e.url}</loc><lastmod>${e.lastmod}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`;
}

export const robots = (origin: string) => `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;

/**
 * The date of the last commit that changed one of `paths`, as `yyyy-mm-dd`. A page with no commit
 * yet, in a repository with none or newly added, is as new as the build: `today`.
 */
export function lastChanged(directory: string, paths: string[], today: string): string {
  const git = (args: string[]) =>
    execFileSync("git", ["-C", directory, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  try {
    git(["rev-parse", "--verify", "--quiet", "HEAD"]);
  } catch (error) {
    // Status 1 is "no commit yet"; anything else is git failing.
    if ((error as { status?: number }).status === 1) return today;
    throw error;
  }
  return git(["log", "-1", "--format=%cs", "--", ...paths]) || today;
}

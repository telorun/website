import { execFileSync } from "node:child_process";

interface Entry {
  url: string;
  lastmod: string;
  /** The page in every language, itself included. */
  alternates: { language: string; url: string }[];
}

export function sitemap(entries: Entry[]): string {
  const rows = entries.map((e) => {
    const alternates = e.alternates.map((a) => `<xhtml:link rel="alternate" hreflang="${a.language}" href="${a.url}"/>`);
    return `  <url><loc>${e.url}</loc><lastmod>${e.lastmod}</lastmod>${alternates.join("")}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join("\n")}\n</urlset>\n`;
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

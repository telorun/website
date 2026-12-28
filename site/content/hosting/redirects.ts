// `redirects.yaml` and the `_redirects` Cloudflare reads, held to its limits.
import { parseDocument } from "yaml";

export const LIMITS = { staticRedirects: 2000, dynamicRedirects: 100, line: 1000 };

export interface Rule {
  from: string;
  to: string;
}

/** A splat or a placeholder in the source. */
export const isDynamic = (from: string) => /\*|:[A-Za-z]/.test(from);

/** Never redirected: identifiers that are not pages, which stay 404. */
const KEPT_ABSENT = ["/schemas", "/sbom"];
const KEPT_PROBES = KEPT_ABSENT.flatMap((kept) => [kept, `${kept}/record.json`]);

/** What a source matches, as Cloudflare reads it: `*` anything, `:name` one segment. */
function matcher(from: string): RegExp {
  const pattern = from
    .split(/(\*|:[A-Za-z]\w*)/)
    .map((part, i) => (i % 2 === 0 ? part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : part === "*" ? ".*" : "[^/]+"))
    .join("");
  return new RegExp(`^${pattern}$`);
}

/** `served` is every address the site answers itself: its pages and the files of the build. */
export function parseRedirects(text: string, served: string[]): Rule[] {
  const document = parseDocument(text);
  if (document.errors.length > 0) throw new Error(`redirects.yaml: ${document.errors[0].message}`);
  const lines = (document.toJS() ?? {}) as Record<string, unknown>;
  return Object.entries(lines).map(([from, to]) => {
    const refuse = (why: string): never => {
      throw new Error(`redirects.yaml: ${from}: ${why}`);
    };
    if (!/^\/\S+$/.test(from)) refuse("the old address is a path on telo.run");
    if (typeof to !== "string" || !/^https:\/\/\S+$/.test(to)) refuse("the new address is an https URL");
    if (from === "/*") refuse("a catch-all redirect would hide a missing one");
    const matches = matcher(from);
    const hidden = served.find((address) => matches.test(address));
    if (hidden) refuse(`this matches ${hidden}, which the site serves, and the redirect would hide it`);
    if (KEPT_ABSENT.some((kept) => from.startsWith(`${kept}/`)) || KEPT_PROBES.some((probe) => matches.test(probe))) {
      refuse("this address stays 404");
    }
    return { from, to: to as string };
  });
}

/** A page's address leads to a page, so its Markdown companion leads to that page's companion. */
function companionOf({ from, to }: Rule): Rule | null {
  const name = from.slice(from.lastIndexOf("/") + 1);
  if (isDynamic(from) || name.includes(".")) return null;
  const target = new URL(to);
  if (target.hostname !== "docs.telo.run" || target.pathname.endsWith("/")) return null;
  return { from: `${from}.md`, to: `${to}.md` };
}

/** Every rule the site answers: the written lines and the companions they imply. */
export function withCompanions(written: Rule[]): Rule[] {
  const rules = new Map(written.map((rule) => [rule.from, rule]));
  for (const rule of written) {
    const companion = companionOf(rule);
    if (!companion) continue;
    const stated = rules.get(companion.from);
    if (stated && stated.to !== companion.to) {
      throw new Error(`redirects.yaml: ${companion.from} leads to ${stated.to}, and ${rule.from} implies ${companion.to}`);
    }
    rules.set(companion.from, companion);
  }
  return [...rules.values()];
}

export function redirectsFile(rules: Rule[]): string {
  const dynamic = rules.filter((rule) => isDynamic(rule.from)).length;
  if (rules.length - dynamic > LIMITS.staticRedirects) {
    throw new Error(`${rules.length - dynamic} static redirects: Cloudflare takes ${LIMITS.staticRedirects}`);
  }
  if (dynamic > LIMITS.dynamicRedirects) {
    throw new Error(`${dynamic} dynamic redirects: Cloudflare takes ${LIMITS.dynamicRedirects}`);
  }
  // Static rules first: Cloudflare counts every rule after a dynamic one as dynamic.
  const ordered = [...rules].sort((a, b) => Number(isDynamic(a.from)) - Number(isDynamic(b.from)));
  const lines = ordered.map((rule) => `${rule.from} ${rule.to} 301`);
  const long = lines.find((line) => line.length > LIMITS.line);
  if (long) throw new Error(`a redirect longer than ${LIMITS.line} characters: ${long}`);
  return `${lines.join("\n")}\n`;
}

/** What `_redirects` says, read back. */
export function readRedirectsFile(text: string): (Rule & { status: number })[] {
  return text
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [from, to, status] = line.split(" ");
      return { from, to, status: Number(status) };
    });
}

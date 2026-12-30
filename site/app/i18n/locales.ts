// The languages of the site. The first is the one the others are translated from, and its pages
// stand at the root; every other language stands under its code.
export const LOCALES = [
  { code: "en", name: "English", og: "en_US", share: "/share.png" },
  { code: "pl", name: "Polski", og: "pl_PL", share: "/share-pl.png" },
  { code: "de", name: "Deutsch", og: "de_DE", share: "/share-de.png" },
  { code: "fr", name: "Français", og: "fr_FR", share: "/share-fr.png" },
  { code: "es", name: "Español", og: "es_ES", share: "/share-es.png" },
  { code: "pt", name: "Português", og: "pt_BR", share: "/share-pt.png" },
  { code: "it", name: "Italiano", og: "it_IT", share: "/share-it.png" },
  { code: "nl", name: "Nederlands", og: "nl_NL", share: "/share-nl.png" },
  { code: "cs", name: "Čeština", og: "cs_CZ", share: "/share-cs.png" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE = LOCALES[0].code;

const prefixOf = (locale: Locale) => (locale === DEFAULT_LOCALE ? "" : `/${locale}`);

/** The language of the page at an address. */
export function localeOf(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return LOCALES.find((locale) => locale.code === first)?.code ?? DEFAULT_LOCALE;
}

/** Where a page of the site, written as its English address, stands in a language. */
export function localPath(locale: Locale, address: string): string {
  const prefix = prefixOf(locale);
  // `/#start` is `/pl#start`: a language's front page has no trailing slash.
  return prefix ? prefix + address.replace(/^\/(?=$|#)/, "") : address;
}

/** The English address of a page in any language. */
export function basePath(pathname: string): string {
  const path = pathname.slice(prefixOf(localeOf(pathname)).length).replace(/\/$/, "");
  return path || "/";
}

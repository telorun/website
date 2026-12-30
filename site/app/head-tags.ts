import { DEFAULT_LOCALE, LOCALES, localeOf, localPath } from "./i18n/locales.ts";
import { translator } from "./i18n/messages.tsx";
import { ORIGIN, pageAt } from "./site-pages.ts";

/** The tags of the page listed at `path`, in the language of the address it is read at. */
export function headTags(path: string, pathname: string) {
  const page = pageAt(path);
  const locale = localeOf(pathname);
  // Every page's own file holds these two; they are typed by one of them.
  const { og, share } = LOCALES.find(({ code }) => code === locale)!;
  const { t: common } = translator(locale, "common");
  const { t } = translator(locale, page.messages[0] as "home");
  const title = t("meta.title");
  const description = t("meta.description");
  const urlIn = (code: typeof locale) => `${ORIGIN}${localPath(code, page.path)}`;
  const alternate = (hrefLang: string, href: string) => ({ tagName: "link" as const, rel: "alternate", hrefLang, href });
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link" as const, rel: "canonical", href: urlIn(locale) },
    ...LOCALES.map(({ code }) => alternate(code, urlIn(code))),
    alternate("x-default", urlIn(DEFAULT_LOCALE)),
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Telo" },
    { property: "og:locale", content: og },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: urlIn(locale) },
    { property: "og:image", content: `${ORIGIN}${share}` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: common("share.alt") },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

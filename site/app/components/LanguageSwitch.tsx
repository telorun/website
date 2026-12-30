import { Check, Globe } from "lucide-react";
import { useLocation } from "react-router";

import { basePath, LOCALES, localPath } from "../i18n/locales.ts";
import { useLocale, useMessages } from "../i18n/messages.tsx";
import { PAGES } from "../site-pages.ts";

/** Links to the page in every language. It opens without scripts; client/language.ts closes it. */
export function LanguageSwitch() {
  const locale = useLocale();
  const { t } = useMessages("common");
  const path = basePath(useLocation().pathname);
  // A page that is not listed is a 404, which leads to the front page of the language.
  const target = PAGES.some((page) => page.path === path) ? path : "/";
  const current = LOCALES.find(({ code }) => code === locale)!;
  return (
    <details className="language" data-language-menu>
      <summary className="theme-button" aria-label={t("language.label", { language: current.name })}>
        <Globe size={20} aria-hidden />
      </summary>
      <ul className="menu">
        {LOCALES.map(({ code, name }) => (
          <li key={code}>
            <a className="menu-item" href={localPath(code, target)} hrefLang={code} lang={code} aria-current={code === locale ? "true" : undefined}>
              {name}
              {code === locale && <Check className="menu-check" size={16} aria-hidden />}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

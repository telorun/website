import { useLocalPath, useMessages } from "../i18n/messages.tsx";
import { DOCS, HUB, STUDIO } from "../site-pages.ts";
import { LanguageSwitch } from "./LanguageSwitch.tsx";
import { ThemeControl } from "./ThemeControl.tsx";

export function SiteHeader() {
  const { t } = useMessages("common");
  const to = useLocalPath();
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href={to("/")}>
          <img src="/telo-on-blue.svg" alt="" width="30" height="30" />
          Telo
        </a>
        <nav aria-label={t("header.label")}>
          <a href={to("/#how-it-works")}>{t("header.how")}</a>
          <a href={DOCS}>{t("header.docs")}</a>
          <a href={HUB}>{t("header.modules")}</a>
          <a href={STUDIO}>{t("header.studio")}</a>
          <a className="button light" href={to("/#start")}>
            {t("header.start")}
          </a>
        </nav>
        <div className="controls">
          <LanguageSwitch />
          <ThemeControl />
        </div>
      </div>
    </header>
  );
}

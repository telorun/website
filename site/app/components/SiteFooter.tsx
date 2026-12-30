import { useLocalPath, useMessages } from "../i18n/messages.tsx";
import { DOCS, GITHUB, HUB, STUDIO } from "../site-pages.ts";

export function SiteFooter() {
  const { t } = useMessages("common");
  const to = useLocalPath();
  return (
    <footer>
      <nav className="wrap" aria-label={t("footer.label")}>
        <a href={DOCS}>{t("header.docs")}</a>
        <a href={HUB}>{t("header.modules")}</a>
        <a href={STUDIO}>{t("header.studio")}</a>
        <a href={GITHUB}>GitHub</a>
        <a href={`${DOCS}/learn/licensing`}>{t("footer.licensing")}</a>
        <a href={to("/for-developers")}>{t("footer.developers")}</a>
        <a href={to("/for-teams")}>{t("footer.teams")}</a>
        <a href={to("/for-ai")}>{t("footer.ai")}</a>
      </nav>
    </footer>
  );
}

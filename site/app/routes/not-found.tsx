import type { Route } from "./+types/not-found";
import { localeOf } from "../i18n/locales.ts";
import { link, translator, useLocalPath, useMessages } from "../i18n/messages.tsx";
import { DOCS } from "../site-pages.ts";

export const meta = ({ location }: Pick<Route.MetaArgs, "location">) => [
  { title: translator(localeOf(location.pathname), "common").t("not-found.meta") },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  const { t, rich } = useMessages("common");
  const to = useLocalPath();
  return (
    <section>
      <div className="wrap">
        <h1>{t("not-found.title")}</h1>
        <p className="lede">{rich("not-found.body", { front: link(to("/")), docs: link(DOCS) })}</p>
      </div>
    </section>
  );
}

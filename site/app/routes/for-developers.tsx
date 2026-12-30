import { useLoaderData } from "react-router";

import type { Route } from "./+types/for-developers";
import { AudienceCards } from "../components/AudienceCards.tsx";
import { AudienceHero, Groups, type Group } from "../components/Audience.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { requestExcerpt } from "../content/describe.ts";
import { headTags } from "../head-tags.ts";
import { localeOf } from "../i18n/locales.ts";
import { useMessages } from "../i18n/messages.tsx";
import { DOCS } from "../site-pages.ts";

export const meta = ({ location }: Route.MetaArgs) => headTags("/for-developers", location.pathname);
export const loader = ({ url }: Route.LoaderArgs) => ({ excerpt: requestExcerpt(localeOf(url.pathname)) });

// Their words are in `messages/<language>/for-developers.json`.
const GROUPS = [
  { title: "before.title", points: ["before.static", "before.handlers", "before.transactions", "before.needs"] },
  { title: "running.title", points: ["running.validation", "running.cancellation", "running.shutdown", "running.retries", "running.recovery", "running.observability"] },
  { title: "yours.title", points: ["yours.modules", "yours.package"] },
] as const;

export default function ForDevelopers() {
  const { t, rich } = useMessages("for-developers");
  const groups: Group[] = GROUPS.map((group) => ({
    title: t(group.title),
    points: group.points.map((point) => ({ title: t(`${point}.title`), body: rich(`${point}.body`) })),
  }));
  const { excerpt } = useLoaderData<typeof loader>();
  return (
    <>
      <AudienceHero
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={
          <a className="button outline" href={`${DOCS}/learn/what-you-get`}>
            {t("hero.action")}
          </a>
        }
      >
        <CodeWindow label="telo describe telo.yaml" note={t("excerpt")} copy>
          <pre className="shell" tabIndex={0} role="region" aria-label={t("excerpt.label")}>{excerpt}</pre>
          <p className="caption">{t("excerpt.caption")}</p>
        </CodeWindow>
      </AudienceHero>
      <section className="intro">
        <div className="wrap">
          <p>{t("intro")}</p>
        </div>
      </section>
      <Groups groups={groups} />
      <AudienceCards except="/for-developers" />
    </>
  );
}

import type { Route } from "./+types/for-ai";
import { AudienceCards } from "../components/AudienceCards.tsx";
import { AudienceHero, Groups, type Group } from "../components/Audience.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { headTags } from "../head-tags.ts";
import { DEFAULT_LOCALE } from "../i18n/locales.ts";
import { link, useLocale, useMessages } from "../i18n/messages.tsx";
import { DOCS, HUB } from "../site-pages.ts";

export const meta = ({ location }: Route.MetaArgs) => headTags("/for-ai", location.pathname);

// The messages are what `telo check` 0.150.0 printed for `manifests/payment/telo.yaml` with that line
// misspelt; the assistant around them is an illustration.
const LOOP = [
  { who: "loop.writes", outcome: "", text: "create: { to: { kind: Ui.OpenPage, page: !ref newExpens } }" },
  {
    who: "telo check",
    outcome: "refused",
    text: `telo.yaml:98:59  info  UiReact.App/screen: rule 'UI_PAGE_UNROUTED' did not run — a reference at 'router.pages[0].children[1].ref.create.to.page' names a declaration this analysis does not hold, so it would resolve to nothing. Reported rather than dropped: a check whose coverage varies invisibly reads as passing.  RESOURCE_RULE_SKIPPED
telo.yaml:98:59  error  UiReact.App/screen: reference at 'router.pages[0].children[1].ref.create.to.page' → resource 'newExpens' not found  UNRESOLVED_REFERENCE

1 error, 1 warning`,
  },
  { who: "loop.fixes", outcome: "", text: "create: { to: { kind: Ui.OpenPage, page: !ref newExpense } }" },
  { who: "telo check", outcome: "passed", text: "✓  No issues found" },
] as const;

// Their words are in `messages/<language>/for-ai.json`.
const GROUPS = [
  { title: "writing.title", points: ["writing.feedback", "writing.hub", "writing.local", "writing.smaller", "writing.tokens"] },
  { title: "review.title", points: ["review.data", "review.plan", "review.changes"] },
] as const;

export default function ForAi() {
  const { t, rich } = useMessages("for-ai");
  const locale = useLocale();
  const { t: landing } = useMessages("landing");
  const groups: Group[] = GROUPS.map((group) => ({
    title: t(group.title),
    points: group.points.map((point) => ({ title: t(`${point}.title`), body: rich(`${point}.body`) })),
  }));
  return (
    <>
      <AudienceHero
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={
          <a className="button outline" href={`${DOCS}/llms.txt`}>
            {t("hero.action")}
          </a>
        }
      >
        <CodeWindow label={t("loop.title")} note={t("loop.note")}>
          <ol className="loop">
            {LOOP.map((entry, index) => (
              <li key={index} className={entry.outcome}>
                <b>{entry.who === "telo check" ? entry.who : t(entry.who)}</b>
                <code>{entry.text}</code>
                {entry.outcome === "refused" && locale !== DEFAULT_LOCALE && (
                  <p className="explained">
                    <b>{landing("explained")}</b> {t("loop.explained")}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </CodeWindow>
      </AudienceHero>
      <Groups groups={groups} />
      <section className="tinted">
        <div className="wrap split">
          <h2>{t("try.title")}</h2>
          <div>
            <CodeWindow label={landing("start.prompt")} copy>
              <pre className="shell wrapped">{landing("prompt", { docs: DOCS })}</pre>
            </CodeWindow>
            <p>{rich("try.hub", { hub: link(HUB) })}</p>
          </div>
        </div>
      </section>
      <AudienceCards except="/for-ai" />
    </>
  );
}

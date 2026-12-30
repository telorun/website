import { useLoaderData } from "react-router";

import type { Route } from "./+types/for-teams";
import { AudienceCards } from "../components/AudienceCards.tsx";
import { AudienceHero, Groups, Points, type Group } from "../components/Audience.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { LinkList } from "../components/ExampleList.tsx";
import { changeRequestLines } from "../content/change-request.server.ts";
import { EXAMPLES } from "../content/landing.ts";
import { headTags } from "../head-tags.ts";
import { localeOf } from "../i18n/locales.ts";
import { link, useMessages } from "../i18n/messages.tsx";
import { DOCS, GITHUB } from "../site-pages.ts";

export const meta = ({ location }: Route.MetaArgs) => headTags("/for-teams", location.pathname);
export const loader = ({ url }: Route.LoaderArgs) => ({ added: changeRequestLines(localeOf(url.pathname)) });

// Their words are in `messages/<language>/for-teams.json`.
const GROUPS = [
  { title: "agree.title", points: ["agree.source", "agree.hand-offs", "agree.reviewable", "agree.visual", "agree.auditable", "agree.cheaper"] },
  { title: "people.title", points: ["people.crash", "people.screens"] },
  { title: "keep.title", points: ["keep.own", "keep.self-host"] },
  { title: "planned.title", points: ["planned.visibility", "planned.cloud"], planned: true },
] as const;


const BEFORE_DECIDING = ["deciding.today", "deciding.needs", "deciding.missing", "deciding.access"] as const;

const QUESTIONS = ["question.locked", "question.upgrade", "question.sell", "question.hosted", "question.install", "question.support"] as const;

const ANSWER_LINKS = {
  licensing: link(`${DOCS}/learn/licensing`),
  upgrades: link(`${DOCS}/deploy/upgrades`),
  deploy: link(`${DOCS}/deploy`),
  github: link(GITHUB),
  mail: link("mailto:contact@codenet.pl"),
};

export default function ForTeams() {
  const { t, rich } = useMessages("for-teams");
  const { t: app } = useMessages("app");
  const groups: Group[] = GROUPS.map((group) => ({
    title: t(group.title),
    points: group.points.map((point) => ({ title: t(`${point}.title`), body: rich(`${point}.body`, { licensing: link(`${DOCS}/learn/licensing`) }), planned: "planned" in group })),
  }));
  const beforeDeciding: Group = {
    title: t("deciding.title"),
    points: BEFORE_DECIDING.map((point) => ({ title: t(`${point}.title`), body: t(`${point}.body`) })),
  };
  const { added } = useLoaderData<typeof loader>();
  return (
    <>
      <AudienceHero
        title={t("hero.title")}
        lede={t("hero.lede")}
        actions={
          <a className="button outline" href={`${DOCS}/learn/vs-low-code`}>
            {t("hero.action")}
          </a>
        }
      >
        <CodeWindow label={t("change.title")} note={t("change.lines", { count: added.length })}>
          <pre className="diff">
            {added.map((line) => (
              <span key={line} className="add">
                + {line}
                {"\n"}
              </span>
            ))}
          </pre>
        </CodeWindow>
        <figure className="window">
          <div className="address">localhost:8080</div>
          <div className="inside">
            <table>
              <thead>
                <tr>
                  <th>{app("text.employee")}</th>
                  <th>{app("text.reason")}</th>
                  <th>{app("text.amount")}</th>
                  <th className="highlight">{app("text.cost-centre")}</th>
                  <th>{app("text.status")}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ada</td>
                  <td>{app("record.train")}</td>
                  <td>180</td>
                  <td className="highlight">R-12</td>
                  <td>{app("value.submitted")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figcaption>{t("change.caption")}</figcaption>
        </figure>
        <p className="beside">{t("change.body")}</p>
      </AudienceHero>
      <Groups groups={groups} />
      <section className="tinted">
        <div className="wrap">
          <Points group={beforeDeciding} />
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>{t("questions.title")}</h2>
          <div className="questions">
            {QUESTIONS.map((question, index) => (
              <details key={question} open={index === 0}>
                <summary>{t(`${question}.title`)}</summary>
                <p>{rich(`${question}.body`, ANSWER_LINKS)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>{t("examples.title")}</h2>
          <p className="lede">{t("examples.lede")}</p>
          <LinkList entries={EXAMPLES} />
          <p className="more">
            <a href={`${DOCS}/examples`}>{t("examples.all")}</a>
          </p>
        </div>
      </section>
      <AudienceCards except="/for-teams" />
    </>
  );
}

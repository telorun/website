import { useLoaderData } from "react-router";

import type { Route } from "./+types/home";
import { AudienceCards } from "../components/AudienceCards.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { CrashDemo, ScreenDemo } from "../components/Demos.tsx";
import { LinkList } from "../components/ExampleList.tsx";
import { HeroGraph } from "../components/HeroGraph.tsx";
import { Story } from "../components/Story.tsx";
import { COMMANDS, EXAMPLES, MISTAKES, MODULES } from "../content/landing.ts";
import { loadStages } from "../content/story.server.ts";
import { headTags } from "../head-tags.ts";
import { DEFAULT_LOCALE, localeOf } from "../i18n/locales.ts";
import { link, useLocale, useMessages } from "../i18n/messages.tsx";
import { sampleIn } from "../i18n/sample.ts";
import { DOCS, HUB, STUDIO } from "../site-pages.ts";

export const meta = ({ location }: Route.MetaArgs) => headTags("/", location.pathname);
export const loader = async ({ url }: Route.LoaderArgs) => ({ stages: await loadStages(localeOf(url.pathname)) });

export default function Home() {
  const { stages } = useLoaderData<typeof loader>();
  const { t, rich } = useMessages("home");
  const { t: landing } = useMessages("landing");
  const { t: app } = useMessages("app");
  const locale = useLocale();
  const sample = sampleIn(locale);
  const starts = [
    { label: landing("start.prompt"), command: landing("prompt", { docs: DOCS }) },
    ...COMMANDS.map(({ id, command }) => ({ label: landing(`start.${id}`), command })),
  ];
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>{t("hero.title")}</h1>
            <p className="means">{rich("hero.means", { checked: link("#checked"), crash: link("#step-payment"), standalone: link("#standalone") })}</p>
            <p className="lede">{t("hero.lede")}</p>
            <p className="own">{rich("hero.own")}</p>
            <div className="row">
              <a className="button light" href="#start">{t("hero.start")}</a>
              <a className="button outline" href="#how-it-works">{t("hero.watch")}</a>
            </div>
            <p className="small-print">{rich("hero.licence", { licensing: link(`${DOCS}/learn/licensing`) })}</p>
          </div>
          <HeroGraph />
        </div>
      </div>

      <section id="how-it-works" className="how">
        <div className="wrap">
          <h2>{t("how.title")}</h2>
          <p className="lede">{t("how.lede")}</p>
          <p>{t("how.body")}</p>
          <ol className="three-moves">
            <li>
              <h3>{t("how.declare.title")}</h3>
              <p>{t("how.declare.body")}</p>
            </li>
            <li>
              <h3>{t("how.check.title")}</h3>
              <p>{t("how.check.body")}</p>
            </li>
            <li>
              <h3>{t("how.run.title")}</h3>
              <p>{t("how.run.body")}</p>
            </li>
          </ol>
          <Story stages={stages}>
            {[
              <>
                <h3>{t("api.title")}</h3>
                <p>{t("api.body")}</p>
                <pre className="terminal" tabIndex={0} role="region" aria-label={t("api.terminal")}>
                  <b>{`$ curl localhost:8080/api/expenses \\
  -H 'content-type: application/json' -d \\
  '{"employee":"Ada","reason":"${app("record.train")}",
    "amount":180}'`}</b>
                  {"\n"}
                  <span className="good">{`{"employee":"Ada","reason":"${app("record.train")}",
 "amount":180,"id":1,"status":"${app("value.submitted")}"}`}</span>
                  {"\n\n"}
                  <b>{`$ curl localhost:8080/api/expenses \\
  -H 'content-type: application/json' -d \\
  '{"employee":"Ada","amount":180}'`}</b>
                  {"\n"}
                  <span className="bad">{`{"status":400,"detail":"The request is not valid.",
 "code":"ERR_INPUT_INVALID","data":{"issues":[
 {"pointer":"/body/reason","keyword":"required", …}]}, …}`}</span>
                </pre>
              </>,
              <>
                <h3>{t("screen.title")}</h3>
                <p>{t("screen.body")}</p>
                <ScreenDemo />
              </>,
              <>
                <h3>{t("crash.title")}</h3>
                <p>{t("crash.body")}</p>
                <p>{rich("crash.note")}</p>
                <CrashDemo />
              </>,
            ]}
          </Story>
        </div>
      </section>

      <section id="standalone" className="deep">
        <div className="wrap">
          <h2>{t("standalone.title")}</h2>
          <p className="lede">{t("standalone.lede")}</p>
          <div className="versus">
            <div>
              <h3>{t("standalone.usual")}</h3>
              <div className="nest">
                <span>{t("standalone.cloud")}</span>
                <div className="nest">
                  <span>{t("standalone.database")}</span>
                  <div className="nest yours">
                    <span>{t("standalone.app")}</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3>{t("standalone.with")}</h3>
              <div className="solo">
                <b>expenses</b>
                <span>{t("standalone.contents")}</span>
              </div>
              <p>{t("standalone.copy")}</p>
            </div>
          </div>
          <CodeWindow label={t("standalone.terminal")} note={t("standalone.shortened")}>
            <pre className="shell" tabIndex={0} role="region" aria-label={t("standalone.terminal-label")}>
              <b>$ telo package telo.yaml --out expenses</b>
              {`
✓  expenses
   Expenses 1.0.0 · telo 0.150.0 · linux-amd64-gnu
   payload 6.7 MB, executable 155.2 MB

`}
              <span className="tk-comment">{t("standalone.comment")}</span>
              {"\n"}
              <b>$ TELO_HOST_STATE_DIR=./data ./expenses</b>
              {"\n"}
              <b>$ curl localhost:8080/api/expenses</b>
              {`
{"next":null,"rows":[{"employee":"Ada","reason":"${app("record.train")}","amount":180,"id":1,"status":"${app("value.submitted")}"}],"total":1}`}
            </pre>
          </CodeWindow>
          <ul className="facts">
            <li>{rich("standalone.account")}</li>
            <li>{rich("standalone.anywhere")}</li>
            <li>{rich("standalone.studio", { studio: link(STUDIO) })}</li>
            <li>{rich("standalone.control")}</li>
          </ul>
        </div>
      </section>

      <section id="checked" className="tinted">
        <div className="wrap">
          <h2>{t("checked.title")}</h2>
          <p className="lede">{rich("checked.lede")}</p>
          <div className="mistakes" data-tabs="vertical" data-tabs-label={t("checked.tabs")}>
            {MISTAKES.map((mistake) => (
              <div key={mistake.id} data-tab={landing(`mistake.${mistake.id}`)}>
                <h3 className="tab-title">{landing(`mistake.${mistake.id}`)}</h3>
                <div className="code">
                  <div className="bar">
                    <span>telo check telo.yaml</span>
                  </div>
                  <pre className="diff">
                    <span className="del">- {sample.values(mistake.before.trim())}</span>
                    {"\n"}
                    <span className="add">+ {sample.values(mistake.after.trim())}</span>
                  </pre>
                  <pre className="message">{mistake.message}</pre>
                  {locale !== DEFAULT_LOCALE && (
                    <p className="explained">
                      <b>{landing("explained")}</b> {landing(`mistake.${mistake.id}.explained`)}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>{t("modules.title")}</h2>
          <p className="lede">{t("modules.lede")}</p>
          <ul className="facts plain">
            <li>{rich("modules.built-in")}</li>
            <li>{rich("modules.import")}</li>
            <li>{rich("modules.refused")}</li>
          </ul>
          <LinkList entries={MODULES} />
          <p className="more">
            <a href={HUB}>{t("modules.all")}</a> · <a href={`${DOCS}/learn/what-you-get`}>{t("modules.free")}</a>
          </p>
        </div>
      </section>

      <AudienceCards />

      <section>
        <div className="wrap">
          <h2>{t("examples.title")}</h2>
          <p className="lede">{t("examples.lede")}</p>
          <LinkList entries={EXAMPLES} />
          <p className="more">
            <a href={`${DOCS}/examples`}>{t("examples.all")}</a> ·{" "}
            <a href={`${DOCS}/learn/first-http-api`}>{t("examples.first")}</a>
          </p>
        </div>
      </section>

      <section className="tinted">
        <div className="wrap">
          <h2>{t("why.title")}</h2>
          <ul className="facts plain two">
            <li>{rich("why.standards")}</li>
            <li>{rich("why.checked", { analysis: link(`${DOCS}/learn/static-analysis`) })}</li>
            <li>{rich("why.parts")}</li>
            <li>{rich("why.languages")}</li>
          </ul>
          <p className="more">
            <a href={`${DOCS}/learn/vs-low-code`}>{t("why.compared")}</a>
          </p>
          <h3>{t("today.title")}</h3>
          <p>{rich("today.body")}</p>
        </div>
      </section>

      <section id="start" className="start">
        <div className="wrap">
          <div>
            <h2>{t("start.title")}</h2>
            <p className="lede">{t("start.lede")}</p>
            <div className="row">
              <a className="button light" href={`${DOCS}/learn/getting-started`}>{t("start.quickstart")}</a>
              <a className="button outline" href={STUDIO}>{t("start.studio")}</a>
            </div>
          </div>
          <div data-tabs="horizontal" data-tabs-label={t("start.tabs")}>
            {starts.map((start) => (
              <div key={start.label} data-tab={start.label}>
                <h3 className="tab-title">{start.label}</h3>
                <CodeWindow label={start.label} copy>
                  <pre className="shell wrapped">{start.command}</pre>
                </CodeWindow>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

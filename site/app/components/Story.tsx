// One manifest that grows in three steps. As written it is three plain sections; with scripts and
// room to spare, client/story.ts puts the whole file beside them and follows the reader.
import type { ReactNode } from "react";

import type { Stage } from "../content/story.server.ts";
import { useMessages } from "../i18n/messages.tsx";
import { CodeWindow, ManifestLines } from "./Code.tsx";

const IDS = ["step-api", "step-screen", "step-payment"];
const NAMES = ["story.api", "story.screen", "story.payment"] as const;

export function Story({ stages, children }: { stages: Stage[]; children: ReactNode[] }) {
  const { t } = useMessages("home");
  const { t: live } = useMessages("client");
  return (
    <div className="story" data-story>
      <div className="stage" data-stage hidden>
        <div className="code" data-copy-scope>
          <div className="bar">
            <nav className="stage-tabs" aria-label={t("story.steps")}>
              {NAMES.map((name, index) => (
                <a key={name} href={`#${IDS[index]}`} data-stage-link={index}>
                  {t(name)}
                </a>
              ))}
            </nav>
            <span className="note" data-stage-count>
              {live("story.lines", { count: stages[0].total })}
            </span>
            <button type="button" className="copy" data-copy>
              <span aria-live="polite">{live("copy")}</span>
            </button>
          </div>
          <div data-stage-code />
        </div>
      </div>
      <div className="steps">
        {stages.map((stage, index) => (
          <article key={IDS[index]} className="step" id={IDS[index]} data-step={index} data-total={stage.total}>
            <div className="prose">{children[index]}</div>
            <div className="step-code">
              <CodeWindow
                label={index === 0 ? "telo.yaml" : t("story.added")}
                note={t("story.total", { count: stage.total })}
                copy={index === 0}
              >
                <div data-full={index === 0 ? "" : undefined}>
                  <ManifestLines lines={stage.excerpt} label={index === 0 ? "telo.yaml" : t("story.added-label", { step: index + 1 })} />
                </div>
              </CodeWindow>
              {index > 0 && (
                <details>
                  <summary>{t("story.whole", { count: stage.total })}</summary>
                  <CodeWindow label="telo.yaml" note={t("story.marked")} copy>
                    <div data-full>
                      <ManifestLines lines={stage.full} label={t("story.whole-label", { step: index + 1 })} />
                    </div>
                  </CodeWindow>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

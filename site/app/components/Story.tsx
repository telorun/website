// One manifest that grows in three steps. As written it is three plain sections; with scripts and
// room to spare, client/story.ts puts the whole file beside them and follows the reader.
import type { ReactNode } from "react";

import type { Stage } from "../content/story.server.ts";
import { CodeWindow, ManifestLines } from "./Code.tsx";

const IDS = ["step-api", "step-screen", "step-payment"];
const NAMES = ["API", "Screen", "Payment"];

export function Story({ stages, children }: { stages: Stage[]; children: ReactNode[] }) {
  return (
    <div className="story" data-story>
      <div className="stage" data-stage hidden>
        <div className="code" data-copy-scope>
          <div className="bar">
            <nav className="stage-tabs" aria-label="Steps of the manifest">
              {NAMES.map((name, index) => (
                <a key={name} href={`#${IDS[index]}`} data-stage-link={index}>
                  {name}
                </a>
              ))}
            </nav>
            <span className="note" data-stage-count>
              {stages[0].total} lines
            </span>
            <button type="button" className="copy" data-copy>
              <span aria-live="polite">Copy</span>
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
                label={index === 0 ? "telo.yaml" : "telo.yaml, added lines"}
                note={`${stage.total} lines in all`}
                copy={index === 0}
              >
                <div data-full={index === 0 ? "" : undefined}>
                  <ManifestLines lines={stage.excerpt} label={index === 0 ? "telo.yaml" : `Lines added in step ${index + 1}`} />
                </div>
              </CodeWindow>
              {index > 0 && (
                <details>
                  <summary>The whole file, {stage.total} lines</summary>
                  <CodeWindow label="telo.yaml" note="added lines marked" copy>
                    <div data-full>
                      <ManifestLines lines={stage.full} label={`telo.yaml after step ${index + 1}`} />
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

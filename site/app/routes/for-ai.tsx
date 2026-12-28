import { AudienceCards } from "../components/AudienceCards.tsx";
import { AudienceHero, Groups, type Group } from "../components/Audience.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { PROMPT } from "../content/landing.ts";
import { headTags } from "../head-tags.ts";
import { DOCS, HUB } from "../site-pages.ts";

export const meta = () => headTags("/for-ai");

// The messages are what `telo check` 0.150.0 printed for `manifests/payment/telo.yaml` with that line
// misspelt; the assistant around them is an illustration.
const LOOP = [
  { who: "Writes", outcome: "", text: "create: { to: { kind: Ui.OpenPage, page: !ref newExpens } }" },
  {
    who: "telo check",
    outcome: "refused",
    text: `telo.yaml:98:59  info  UiReact.App/screen: rule 'UI_PAGE_UNROUTED' did not run — a reference at 'router.pages[0].children[1].ref.create.to.page' names a declaration this analysis does not hold, so it would resolve to nothing. Reported rather than dropped: a check whose coverage varies invisibly reads as passing.  RESOURCE_RULE_SKIPPED
telo.yaml:98:59  error  UiReact.App/screen: reference at 'router.pages[0].children[1].ref.create.to.page' → resource 'newExpens' not found  UNRESOLVED_REFERENCE

1 error, 1 warning`,
  },
  { who: "Fixes line 98", outcome: "", text: "create: { to: { kind: Ui.OpenPage, page: !ref newExpense } }" },
  { who: "telo check", outcome: "passed", text: "✓  No issues found" },
];

const GROUPS: Group[] = [
  {
    title: "While it writes",
    points: [
      { title: "A real feedback loop", body: "Static analysis, CEL type checking and reference validation give machine-readable errors before anything runs, with a code, a line and often the names that would have worked, so a model can correct itself." },
      { title: "A hub it can search", body: "The Telo hub is a federated index over every module and its schemas, offered over MCP. An assistant finds a capability, reads its contract and wires it in without leaving the loop." },
      { title: "Local context", body: "Resources are small and self-contained, so an assistant edits one of them without loading the whole codebase into its window." },
      { title: "Smaller models can do it", body: "The valid shapes are few and checked by schema, so writing manifests does not call for the largest model." },
      { title: "Fewer tokens", body: "Compact files and local changes keep down what each change costs." },
    ],
  },
  {
    title: "When a person reviews",
    points: [
      { title: "Data, not control flow", body: "Every route, schema and workflow is written down. There is no hidden imperative state for a reader or a model to reason around." },
      { title: "The manifest is the plan", body: "The specification and the running app are one file, so there is no separate plan document to write before building or to keep true afterwards." },
      { title: "Changes stay reviewable", body: "What an assistant changed is a small diff to a named resource that maps back to a concrete change, not a rewrite to untangle." },
    ],
  },
];

export default function ForAi() {
  return (
    <>
      <AudienceHero
        title="Let an assistant write it, and still know what it does"
        lede="An application outlives the prompt that made it, so someone other than its author has to review it. A manifest is as readable to a person as it is to a model, and Telo tells both what is wrong."
        actions={
          <a className="button outline" href={`${DOCS}/llms.txt`}>
            Open llms.txt
          </a>
        }
      >
        <CodeWindow label="An assistant at work" note="illustration, real messages">
          <ol className="loop">
            {LOOP.map((entry, index) => (
              <li key={index} className={entry.outcome}>
                <b>{entry.who}</b>
                <code>{entry.text}</code>
              </li>
            ))}
          </ol>
        </CodeWindow>
      </AudienceHero>
      <Groups groups={GROUPS} />
      <section className="tinted">
        <div className="wrap split">
          <h2>Try it with your assistant</h2>
          <div>
            <CodeWindow label="From a prompt" copy>
              <pre className="shell wrapped">{PROMPT}</pre>
            </CodeWindow>
            <p>
              Working in an editor? Connect it to the hub, so it reads kinds and versions instead of guessing them.{" "}
              <a href={HUB}>See the hub</a>
            </p>
          </div>
        </div>
      </section>
      <AudienceCards except="/for-ai" />
    </>
  );
}

import { useLoaderData } from "react-router";

import { AudienceCards } from "../components/AudienceCards.tsx";
import { AudienceHero, Groups, type Group } from "../components/Audience.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { requestExcerpt } from "../content/describe.ts";
import { headTags } from "../head-tags.ts";
import { DOCS } from "../site-pages.ts";

export const meta = () => headTags("/for-developers");
export const loader = () => ({ excerpt: requestExcerpt() });

const GROUPS: Group[] = [
  {
    title: "Before it runs",
    points: [
      {
        title: "Checked without starting",
        body: "Every import, reference, schema and expression is resolved with no database, network or process, in the editor as you type, with the engine of the Telo version your module requires. The runtime refuses the same mistakes at start, with the same message.",
      },
      {
        title: "Every error has a handler",
        body: "Each error code a handler declares must be rendered by a catch around it, on the route, the router or the server. One that nothing renders is refused before the app runs, instead of reaching a client as a 500.",
      },
      {
        title: "Transactions, checked",
        body: "Every statement inside a transaction joins it at any depth, with nothing threaded through your code. A statement that needs a transaction is checked on every path the analyzer can see.",
      },
      {
        title: "See what an app needs",
        body: (
          <>
            <code>--help</code> lists every input with its variable and default, <code>telo needs report</code> lists what
            dependencies read, and <code>telo env template</code> writes the <code>.env</code> files. Every missing value
            is reported together before start, and secrets stay out of logs.
          </>
        ),
      },
    ],
  },
  {
    title: "While it runs",
    points: [
      { title: "Validation on every call", body: "Inputs and outputs are checked against their declared schema on every call between resources, not only at the HTTP edge, so a bad value is stopped where it enters." },
      { title: "Request cancellation", body: "When a caller goes away (a client disconnecting, a timeout, a shutdown), cancellation flows down everything the call started, retry backoffs included. No cancellation token passed through every function." },
      { title: "Graceful shutdown", body: "SIGINT and SIGTERM cancel in-flight work, refuse what has not started, close resources in reverse dependency order, flush logs last and exit with a defined code, the same in a packaged binary." },
      { title: "Safe retries and timeouts", body: "Declare retry with backoff on any call. Cancellations and contract violations are never retried, a retry that would resend a consumed stream is refused, and a timeout cancels the call instead of leaving it running." },
      { title: "Crash recovery", body: "Durable runs record each step and decision, so a restart resumes where the work stopped. The ways durability silently breaks, like a non-deterministic call in a replayed region, are refused." },
      { title: "Observability built in", body: "Structured logs carry the resource and trace ids, every call is a span, and an incoming traceparent is continued. Tracing turns on by listing one sink; spans carry no payloads unless a field opts in." },
    ],
  },
  {
    title: "Making it yours",
    points: [
      { title: "Write your own modules", body: "When the standard library lacks something, write a module beside your app with controllers in TypeScript or Rust. There is no build step, and its kinds are checked like the standard library's." },
      {
        title: "No install step, one executable",
        body: (
          <>
            <code>telo run</code> fetches each import on first use, verified against its pin, in watch mode too.{" "}
            <code>telo package</code> turns an app into one file that runs with no Telo and no network.
          </>
        ),
      },
    ],
  },
];

export default function ForDevelopers() {
  const { excerpt } = useLoaderData<typeof loader>();
  return (
    <>
      <AudienceHero
        title="Do it properly, without building it first"
        lede="An order belongs in an outbox, a job in a queue, a long process in something that survives a restart. Most apps ship without them, because each is a project of its own. In Telo each is a module you import."
        actions={
          <a className="button outline" href={`${DOCS}/learn/what-you-get`}>
            Everything you get
          </a>
        }
      >
        <CodeWindow label="telo describe telo.yaml" note="excerpt" copy>
          <pre className="shell" tabIndex={0} role="region" aria-label="What telo describe prints for the payment">{excerpt}</pre>
          <p className="caption">What a request sets off, followed through every step to the database, with nothing running.</p>
        </CodeWindow>
      </AudienceHero>
      <section className="intro">
        <div className="wrap">
          <p>
            Errors are caught early, surfaced clearly and traced to the line that needs fixing. Telo also checks what a
            typed framework leaves to discipline: that every error a handler throws is rendered, that a write meant for a
            transaction is inside one, that a retry won't resend a consumed stream, that shutdown cancels and cleans up.
            Manifests are plain text in Git, reviewed and rolled back like any code, and what you read is what runs.
          </p>
        </div>
      </section>
      <Groups groups={GROUPS} />
      <AudienceCards except="/for-developers" />
    </>
  );
}

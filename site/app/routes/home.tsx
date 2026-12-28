import { useLoaderData } from "react-router";

import { AudienceCards } from "../components/AudienceCards.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { CrashDemo, ScreenDemo } from "../components/Demos.tsx";
import { LinkList } from "../components/ExampleList.tsx";
import { HeroGraph } from "../components/HeroGraph.tsx";
import { Story } from "../components/Story.tsx";
import { EXAMPLES, MISTAKES, MODULES, STARTS } from "../content/landing.ts";
import { loadStages } from "../content/story.server.ts";
import { headTags } from "../head-tags.ts";
import { DOCS, HUB, STUDIO } from "../site-pages.ts";

export const meta = () => headTags("/");
export const loader = async () => ({ stages: await loadStages() });

export default function Home() {
  const { stages } = useLoaderData<typeof loader>();
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>Business applications built right from day one</h1>
            <p className="means">
              <a href="#checked">Checked before they start.</a> <a href="#step-payment">Able to pick up after a crash.</a>{" "}
              <a href="#standalone">Yours to run anywhere.</a>
            </p>
            <p className="lede">Declare the data, the screens, the APIs and the steps in YAML, and Telo runs them.</p>
            <p className="own">
              <b>Your app doesn't need a platform to run.</b> It's one file that works on its own. Want to deploy and
              manage many? Install Telo's control plane on your own servers.
            </p>
            <div className="row">
              <a className="button light" href="#start">
                Get started
              </a>
              <a className="button outline" href="#how-it-works">
                Watch one grow
              </a>
            </div>
            <p className="small-print">
              <a href={`${DOCS}/learn/licensing`}>Free to use, commercially too.</a> Pre-1.0.
            </p>
          </div>
          <HeroGraph />
        </div>
      </div>

      <section id="how-it-works" className="how">
        <div className="wrap">
          <h2>One file, and it keeps up with the business</h2>
          <p className="lede">
            An expenses app in three steps. Nothing is thrown away between them: each one adds lines to the same
            manifest.
          </p>
          <p>
            It is the same with admin screens over your data, requests that wait for an approval, jobs that run every
            night, orders that must not be charged twice and assistants that work on your records. Developers declare
            them in YAML, Telo wires them together and runs them, and everything is checked before anything starts.
            There is no drag-and-drop screen builder.
          </p>
          <ol className="three-moves">
            <li>
              <h3>Declare it</h3>
              <p>Lay out the data, the screens, the APIs and the processes, piece by piece, with expressions and schemas for the values that flow between them.</p>
            </li>
            <li>
              <h3>Telo checks it</h3>
              <p>Mistakes are caught and explained in plain language, before anything runs.</p>
            </li>
            <li>
              <h3>Telo runs it</h3>
              <p>Your screens, APIs, processes and AI workflows go live, straight from the files you reviewed.</p>
            </li>
          </ol>
          <Story stages={stages}>
            {[
              <>
                <h3>Start with an API</h3>
                <p>
                  A table, the shape of a record and a server. That gives you list, read, create, update and delete, with
                  paging, sorting and validation. A request that breaks the shape never reaches the database.
                </p>
                <pre className="terminal" tabIndex={0} role="region" aria-label="Two requests and their answers">
                  <b>{`$ curl localhost:8080/api/expenses \\
  -H 'content-type: application/json' -d \\
  '{"employee":"Ada","reason":"Train to Berlin",
    "amount":180}'`}</b>
                  {"\n"}
                  <span className="good">{`{"employee":"Ada","reason":"Train to Berlin",
 "amount":180,"id":1,"status":"submitted"}`}</span>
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
                <h3>Give people a screen</h3>
                <p>
                  The table and the form read the same record shape as the API, so there is no frontend project and no
                  second list of fields.
                </p>
                <ScreenDemo />
              </>,
              <>
                <h3>Pay, even if the app dies halfway</h3>
                <p>
                  Approving starts a payment that records each step as it finishes. Approve Ada's train, then kill the
                  app during the transfer.
                </p>
                <p>
                  The transfer here is an 8-second stand-in. A real one sends the payment provider's idempotency key, so
                  running it again pays once. <code>Idempotency.Once</code> alone cannot promise that: after a crash in the
                  middle of the call, the call can run again.
                </p>
                <CrashDemo />
              </>,
            ]}
          </Story>
        </div>
      </section>

      <section id="standalone" className="deep">
        <div className="wrap">
          <h2>Your app is not a tenant on someone's platform</h2>
          <p className="lede">
            Most low-code tools are a service: you sign up for it or install its server, and your apps live inside. Telo
            is a tool you build with. What comes out is a program.
          </p>
          <div className="versus">
            <div>
              <h3>The usual way</h3>
              <div className="nest">
                <span>Their cloud, or their server that you install and keep running</span>
                <div className="nest">
                  <span>Their database, holding your app</span>
                  <div className="nest yours">
                    <span>Your app</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3>With Telo</h3>
              <div className="solo">
                <b>expenses</b>
                <span>Your app: API, screen and payments</span>
              </div>
              <p>Copy it to a machine, tell it where to keep its data, and start it.</p>
            </div>
          </div>
          <CodeWindow label="Terminal" note="shortened">
            <pre className="shell" tabIndex={0} role="region" aria-label="Packaging the app and running it">
              <b>$ telo package telo.yaml --out expenses</b>
              {`
✓  expenses
   Expenses 1.0.0 · telo 0.150.0 · linux-amd64-gnu
   payload 6.7 MB, executable 155.2 MB

`}
              <span className="tk-comment"># on a machine with no Telo, no Node.js and no network</span>
              {"\n"}
              <b>$ TELO_HOST_STATE_DIR=./data ./expenses</b>
              {"\n"}
              <b>$ curl localhost:8080/api/expenses</b>
              {`
{"next":null,"rows":[{"employee":"Ada","reason":"Train to Berlin","amount":180,"id":1,"status":"submitted"}],"total":1}`}
            </pre>
          </CodeWindow>
          <ul className="facts">
            <li>
              <b>No account, no server beside it</b>There is nothing to register for, and nothing of Telo's has to stay
              up for your app to work.
            </li>
            <li>
              <b>Runs where you already run things</b>A laptop, a server, Docker, AWS Lambda or Kubernetes.
            </li>
            <li>
              <b>Edit visually in the browser</b>
              <a href={STUDIO}>Telo Studio</a> opens your files in a browser tab, with nothing to install.
            </li>
            <li>
              <b>A control plane when you want one</b>One command installs it on your own Linux server with Docker. Then{" "}
              <code>telo deploy</code> ships apps there, with rollbacks and domains and no Dockerfile to write.
            </li>
          </ul>
        </div>
      </section>

      <section id="checked" className="tinted">
        <div className="wrap">
          <h2>Mistakes surface before launch</h2>
          <p className="lede">
            <code>telo check</code> follows every name from the database to the screen, without starting anything. Break
            the expenses app:
          </p>
          <div className="mistakes" data-tabs="vertical" data-tabs-label="Mistakes to make">
            {MISTAKES.map((mistake) => (
              <div key={mistake.title} data-tab={mistake.title}>
                <h3 className="tab-title">{mistake.title}</h3>
                <div className="code">
                  <div className="bar">
                    <span>telo check telo.yaml</span>
                  </div>
                  <pre className="diff">
                    <span className="del">- {mistake.before.trim()}</span>
                    {"\n"}
                    <span className="add">+ {mistake.after.trim()}</span>
                  </pre>
                  <pre className="message">{mistake.message}</pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>The right way is a module away</h2>
          <p className="lede">
            Teams know they need a queue, an outbox and a way to survive a crash. They skip them because the quick
            version is cheaper on day one. Here you import them.
          </p>
          <ul className="facts plain">
            <li>
              <b>Built in</b>You declare nothing: request cancellation, graceful shutdown, validation on every call,
              structured logs.
            </li>
            <li>
              <b>Import and declare</b>Job queues, a transactional outbox, idempotency, durable runs, locks and rate
              limits are modules you configure instead of code you write.
            </li>
            <li>
              <b>Refused when wrong</b>An outbox write outside its transaction, an error code nothing handles, a retry
              that would resend a consumed stream: each is refused before the app runs.
            </li>
          </ul>
          <LinkList entries={MODULES} />
          <p className="more">
            <a href={HUB}>Browse every module</a> · <a href={`${DOCS}/learn/what-you-get`}>Everything you get for free</a>
          </p>
        </div>
      </section>

      <AudienceCards />

      <section>
        <div className="wrap">
          <h2>Whole applications to start from</h2>
          <p className="lede">Runnable examples that ship with Telo, each with its tests. They are not customer stories.</p>
          <LinkList entries={EXAMPLES} />
          <p className="more">
            <a href={`${DOCS}/examples`}>See all examples</a> ·{" "}
            <a href={`${DOCS}/learn/first-http-api`}>Build the first one step by step</a>
          </p>
        </div>
      </section>

      <section className="tinted">
        <div className="wrap">
          <h2>Why it is built this way</h2>
          <ul className="facts plain two">
            <li>
              <b>Open standards</b>Applications are plain files in formats other tools already read (YAML, JSON Schema and
              the CEL expression language), so there is no proprietary language to learn or be locked into.
            </li>
            <li>
              <b>Mistakes caught before launch</b>Wrong wiring and wrong value types are reported with the exact place to
              fix, before anything runs. <a href={`${DOCS}/learn/static-analysis`}>What else is caught</a>
            </li>
            <li>
              <b>Built from small parts</b>Each capability, such as web serving, databases or AI, is a separate module you
              import and combine, including ones your team writes. A micro-kernel architecture.
            </li>
            <li>
              <b>Room for other languages</b>Today you extend Telo in TypeScript (Rust for some native modules); the
              runtime is designed so other languages can be added.
            </li>
          </ul>
          <p className="more">
            <a href={`${DOCS}/learn/vs-low-code`}>Compared to low-code platforms</a>
          </p>
          <h3>Where Telo is today</h3>
          <p>
            The runtime, the modules, the standard library and the checker work. Telo is pre-1.0 on purpose: your files
            may need updating between versions, and <code>telo migrate</code> rewrites old spellings for you. It is not
            yet recommended for production. 1.0 is planned for when a second runtime, written in Rust, can run
            everything the current one can.
          </p>
        </div>
      </section>

      <section id="start" className="start">
        <div className="wrap">
          <div>
            <h2>Start with one command, or one prompt</h2>
            <p className="lede">Then follow the quickstart, or open Telo Studio and edit the same files visually.</p>
            <div className="row">
              <a className="button light" href={`${DOCS}/learn/getting-started`}>
                Open the quickstart
              </a>
              <a className="button outline" href={STUDIO}>
                Open Studio
              </a>
            </div>
          </div>
          <div data-tabs="horizontal" data-tabs-label="Ways to start">
            {STARTS.map((start) => (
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

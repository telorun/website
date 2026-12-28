import { useLoaderData } from "react-router";

import { AudienceCards } from "../components/AudienceCards.tsx";
import { AudienceHero, Groups, Points, type Group } from "../components/Audience.tsx";
import { CodeWindow } from "../components/Code.tsx";
import { LinkList } from "../components/ExampleList.tsx";
import { changeRequestLines } from "../content/change-request.server.ts";
import { EXAMPLES } from "../content/landing.ts";
import { headTags } from "../head-tags.ts";
import { DOCS, GITHUB } from "../site-pages.ts";

export const meta = () => headTags("/for-teams");
export const loader = () => ({ added: changeRequestLines() });

const GROUPS: Group[] = [
  {
    title: "Agree on one thing",
    points: [
      { title: "A single source of truth", body: "What runs in production is the description of what the app does. No separate diagram drifts out of step with it." },
      { title: "Fewer hand-offs", body: "Developers change the same files Telo runs, so there is no translation from specification to code. It shortens the path from a requirement to a running change; it does not remove the need for engineering." },
      { title: "Reviewable by non-engineers", body: "A product owner or analyst can read what an app does, which routes it serves and what it calls, and comment on a change. Writing the files takes a developer." },
      { title: "A visual view for review", body: "Telo Studio shows an application's structure as a diagram next to its files, so a reviewer can follow what connects to what. Edits made there change the same files; there is no drag-and-drop builder for end users." },
      { title: "Auditable changes", body: "Every change is a diff to a readable file. Sign-off, compliance review and the record of who changed what come from version control, not a separate change-management process." },
      { title: "Cheaper to change safely", body: "Telo checks the files before anything runs, so many mistakes show up at review time rather than in production. Less boilerplate means fewer places to update; how much you save depends on your team and your application." },
    ],
  },
  {
    title: "What people get",
    points: [
      { title: "Work that survives a crash", body: "Long or critical processes, such as charging a card or waiting days for an approval, are recorded step by step, so after a restart the work continues where it stopped: finished steps are not repeated, and the one that was interrupted runs again." },
      { title: "Screens without a frontend project", body: "Tables, forms, filters, boards, calendars and chat pages are declared next to the data they show, and drawn in the languages you translate them into. The generated record API refuses an edit that would overwrite someone else's change." },
    ],
  },
  {
    title: "Yours to keep",
    points: [
      {
        title: "You own the application",
        body: (
          <>
            Your files are plain YAML in your own repository. The runtime, the modules you build with and the code you
            write are MIT-licensed. Telo's deploy stack and Studio are <em>fair-code</em>: their source is public and free
            to use commercially, but you may not resell them as a hosted service.{" "}
            <a href={`${DOCS}/learn/licensing`}>Licensing</a>
          </>
        ),
      },
      { title: "Self-hostable, with no platform your app depends on", body: "A finished app is one file that runs on its own, on your computer, on your servers or in your cloud account. To deploy and manage many, install the control plane on servers of your own, with Studio, deploys and editor sessions." },
    ],
  },
  {
    title: "Planned",
    points: [
      { title: "Visibility into what's running", planned: true, body: "Built-in observability surfaces what the system is doing in terms the business can follow, so health and behaviour are not locked away in engineering-only tooling." },
      { title: "Telo Cloud", planned: true, body: "A managed runtime that runs your manifests for you: the convenience of a hosted platform when you want it, without giving up the option to self-host." },
    ],
  },
];

const BEFORE_DECIDING: Group = {
  title: "Before you decide",
  points: [
    { title: "Where Telo is today", body: "The runtime, the module system, the standard library and the checker work. Telo is pre-1.0 on purpose: between versions your application files may need updating, and tooling rewrites old spellings for you. It is not yet recommended for production use. 1.0 is planned for when a second, Rust-based runtime can run everything the current Node.js one can." },
    { title: "What your team needs", body: "A team with developers who know YAML, JSON Schema (a standard way to describe the shape of data), a small expression language called CEL, Git and deploying a container. Telo is not aimed at non-programmers, and there is no click-to-build screen editor." },
    { title: "What is missing", body: "Ready-made single sign-on through OpenID Connect or SAML, SCIM, organizations and tenant isolation, menus and pages that the server leaves out according to who is signed in, and a ready-made history of who changed which record." },
    { title: "What works for access", body: "Users kept in your own database with their passwords checked, access tokens from your identity provider, sessions, API keys and authorization rules on your routes." },
  ],
};

const QUESTIONS = [
  { question: "Are we locked in?", answer: <>You keep your files, the modules and your own code, which are MIT-licensed. What you would have to replace is what the runtime does: starting things in order, checking, retries and shutdown.</> },
  { question: "What does an upgrade cost?", answer: <>Breaking changes ship in minor releases before 1.0. Pin the versions you import and expect to update your files when you upgrade; <code>telo migrate</code> rewrites old spellings for you. <a href={`${DOCS}/deploy/upgrades`}>Upgrades and version skew</a></> },
  { question: "Can we sell something built on Telo?", answer: <>Yes. What needs a commercial licence is offering Telo's hosted platform (the deploy stack, Studio and the authoring agent) to others as a managed service. <a href={`${DOCS}/learn/licensing`}>Licensing</a></> },
  { question: "Is there a hosted Telo?", answer: <>Not yet: you run Telo yourself, on your own computer with one command or on machines and clusters of your own. <a href={`${DOCS}/deploy`}>Deploy</a></> },
  { question: "Do we have to install or subscribe to Telo to run our apps?", answer: <>No. A packaged app needs no Telo on the machine, no account and no connection to us. Installing the control plane is worth it when you want to deploy many apps to your own servers from one place, with rollbacks, domains and logs.</> },
  { question: "Who maintains it, and what support is there?", answer: <>CodeNet Sp. z o.o. holds the copyright and develops Telo in the open on <a href={GITHUB}>GitHub</a>, where questions and bug reports go. For commercial licensing and enterprise inquiries, write to <a href="mailto:contact@codenet.pl">contact@codenet.pl</a>. The documentation describes no paid support plan or service levels, so ask before you plan around one.</> },
];

export default function ForTeams() {
  const { added } = useLoaderData<typeof loader>();
  return (
    <>
      <AudienceHero
        title="One description for business and engineering"
        lede="Back-office screens, approvals, order and document processes, integrations, scheduled work and the assistants beside them. Developers write them as plain files, and those files are also the specification."
        actions={
          <a className="button outline" href={`${DOCS}/learn/vs-low-code`}>
            Compare with low-code
          </a>
        }
      >
        <CodeWindow label="Finance asks for a cost centre" note={`${added.length} lines`}>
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
                  <th>Employee</th>
                  <th>Reason</th>
                  <th>Amount</th>
                  <th className="highlight">Cost centre</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ada</td>
                  <td>Train to Berlin</td>
                  <td>180</td>
                  <td className="highlight">R-12</td>
                  <td>submitted</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figcaption>The screen, imitated on this page.</figcaption>
        </figure>
        <p className="beside">Those two lines are the whole change. The API accepts the field, the table shows it and the form asks for it.</p>
      </AudienceHero>
      <Groups groups={GROUPS} />
      <section className="tinted">
        <div className="wrap">
          <Points group={BEFORE_DECIDING} />
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Questions teams ask</h2>
          <div className="questions">
            {QUESTIONS.map((entry, index) => (
              <details key={entry.question} open={index === 0}>
                <summary>{entry.question}</summary>
                <p>{entry.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>What people build with Telo</h2>
          <p className="lede">Working examples that ship with Telo, described in business terms. They are not customer stories.</p>
          <LinkList entries={EXAMPLES} />
          <p className="more">
            <a href={`${DOCS}/examples`}>See all examples</a>
          </p>
        </div>
      </section>
      <AudienceCards except="/for-teams" />
    </>
  );
}

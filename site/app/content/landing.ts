// The landing page's lists: modules, examples, ways to start and the mistakes it shows.
import { DOCS, HUB } from "../site-pages.ts";

const moduleAt = (name: string) => `${HUB}/module/oci/ghcr.io/telorun/${name}/`;

export const MODULES = [
  { title: "Job queues", code: "queue", body: "Background work with retries, kept in your database" },
  { title: "Transactional outbox", code: "queue-sql", body: "A message is sent only if the write that caused it commits" },
  { title: "Crash recovery", code: "durable", body: "Runs that continue where they stopped, or wait days for a person" },
  { title: "Idempotency", code: "idempotency", body: "A repeated request does the work once" },
  { title: "Leases", code: "lease", body: "One worker at a time across every copy of the app" },
  { title: "Rate limits", code: "rate-limit", body: "Stop one caller from using up everyone's share" },
  { title: "Users and passwords", code: "identity", body: "Users in your own database, and how their passwords are checked" },
  { title: "AI assistants", code: "ai", body: "Text, typed answers and agents with tools, over any model provider" },
].map((entry) => ({ ...entry, href: moduleAt(entry.code) }));

export const EXAMPLES = [
  {
    title: "An expense that waits for a manager",
    code: "approval-workflow",
    body: "The work stops for as long as a person takes to approve, holds nothing while it waits, and is paid exactly once.",
    anchor: "i-want-an-expense-approved-and-paid-exactly-once-even-if-the-app-stops",
  },
  {
    title: "Records with an admin screen",
    code: "todo-app",
    body: "A web API and a screen to list, filter, create, edit and delete records, served from one description. No hand-written frontend.",
    anchor: "i-want-an-app-to-track-my-todos-with-an-api-and-an-admin-screen",
  },
  {
    title: "A report every night",
    code: "nightly-report",
    body: "Scheduled work with a page to watch it.",
    anchor: "i-want-a-report-generated-on-a-schedule-and-to-read-it-afterwards",
  },
  {
    title: "A support inbox an AI assistant can use",
    code: "support-inbox-mcp",
    body: "One set of ticket actions offered both as a web API for your app and as tools an AI assistant can call, without a second service to keep in step.",
    anchor: "i-want-to-let-an-assistant-work-my-support-inbox",
  },
].map((entry) => ({ ...entry, href: `${DOCS}/examples#${entry.anchor}` }));

export const PROMPT = `Read ${DOCS}/llms.txt, install the Telo CLI,
and build me an app that tracks expenses and their approvals.
Run telo check until it passes, then start it.`;

export const STARTS = [
  { label: "From a prompt", command: PROMPT },
  { label: "macOS and Linux", command: "curl -fsSL https://telo.sh/install.sh | sh" },
  { label: "Windows", command: "irm https://telo.sh/install.ps1 | iex" },
  { label: "npm", command: "npm install -g @telorun/cli" },
];

/**
 * Each mistake is one edit of `manifests/payment/telo.yaml`, and `message` is what
 * `telo check` 0.150.0 printed for it.
 */
export const MISTAKES = [
  {
    title: "Rename a database column",
    before: "  reason: { type: text, nullable: false }",
    after: "  purpose: { type: text, nullable: false }",
    message:
      "telo.yaml:58:1  error  Crud.Collection (CRUD.Collection)/expenses: declares a `model` property `table` has no column for. A property is stored in the snake_case column of its name: add the column to the table, or remove the property.  RESOURCE_RULE_VIOLATED",
  },
  {
    title: "Read a field the screen does not have",
    before: `enabled: { condition: !cel "row.status == 'submitted'"`,
    after: `enabled: { condition: !cel "row.state == 'submitted'"`,
    message:
      "telo.yaml:108:44  error  UiReact.App/screen: !cel: 'row.state' is not defined (available: employee, reason, amount, id, status)  CEL_UNKNOWN_FIELD",
  },
  {
    title: "Misspell a field in a request",
    before: 'inputs: { id: !cel "request.body.id" }',
    after: 'inputs: { id: !cel "request.body.idd" }',
    message:
      "telo.yaml:126:24  error  Http.Api (HttpServer.Api)/approvals: !cel: 'request.body.idd' is not defined (available: id)  CEL_UNKNOWN_FIELD",
  },
  {
    title: "Point recovery at the wrong thing",
    before: "workflow: !ref payExpense",
    after: "workflow: !ref setStatus",
    message:
      "telo.yaml:172:16  error  Local.Resumer (DurableLocal.Resumer)/resumer: reference at 'workflow' → 'Telo.Sequence' does not match required 'Local.Workflow' (DurableLocal.Workflow)  REFERENCE_KIND_MISMATCH",
  },
];

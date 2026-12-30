// The landing page's lists: modules, examples, ways to start and the mistakes it shows. Their words
// are messages; what stands here is the same in every language.
import { DOCS, HUB } from "../site-pages.ts";

const moduleAt = (name: string) => `${HUB}/module/oci/ghcr.io/telorun/${name}/`;

/** Their titles and descriptions are in `messages/<language>/landing.json`. */
export const MODULES = (["queue", "queue-sql", "durable", "idempotency", "lease", "rate-limit", "identity", "ai"] as const).map((code) => ({
  code,
  message: `module.${code}` as const,
  href: moduleAt(code),
}));

export const EXAMPLES = (
  [
    { code: "approval-workflow", anchor: "i-want-an-expense-approved-and-paid-exactly-once-even-if-the-app-stops" },
    { code: "todo-app", anchor: "i-want-an-app-to-track-my-todos-with-an-api-and-an-admin-screen" },
    { code: "nightly-report", anchor: "i-want-a-report-generated-on-a-schedule-and-to-read-it-afterwards" },
    { code: "support-inbox-mcp", anchor: "i-want-to-let-an-assistant-work-my-support-inbox" },
  ] as const
).map(({ code, anchor }) => ({ code, message: `example.${code}` as const, href: `${DOCS}/examples#${anchor}` }));

/** The first way to start is the prompt, which is a message. */
export const COMMANDS = [
  { id: "unix", command: "curl -fsSL https://telo.sh/install.sh | sh" },
  { id: "windows", command: "irm https://telo.sh/install.ps1 | iex" },
  { id: "npm", command: "npm install -g @telorun/cli" },
] as const;

/**
 * Each mistake is one edit of `manifests/payment/telo.yaml`, and `message` is what
 * `telo check` 0.150.0 printed for it.
 */
export const MISTAKES = [
  {
    id: "column",
    before: "  reason: { type: text, nullable: false }",
    after: "  purpose: { type: text, nullable: false }",
    message:
      "telo.yaml:58:1  error  Crud.Collection (CRUD.Collection)/expenses: declares a `model` property `table` has no column for. A property is stored in the snake_case column of its name: add the column to the table, or remove the property.  RESOURCE_RULE_VIOLATED",
  },
  {
    id: "field",
    before: `enabled: { condition: !cel "row.status == 'submitted'"`,
    after: `enabled: { condition: !cel "row.state == 'submitted'"`,
    message:
      "telo.yaml:108:44  error  UiReact.App/screen: !cel: 'row.state' is not defined (available: employee, reason, amount, id, status)  CEL_UNKNOWN_FIELD",
  },
  {
    id: "request",
    before: 'inputs: { id: !cel "request.body.id" }',
    after: 'inputs: { id: !cel "request.body.idd" }',
    message:
      "telo.yaml:126:24  error  Http.Api (HttpServer.Api)/approvals: !cel: 'request.body.idd' is not defined (available: id)  CEL_UNKNOWN_FIELD",
  },
  {
    id: "recovery",
    before: "workflow: !ref payExpense",
    after: "workflow: !ref setStatus",
    message:
      "telo.yaml:172:16  error  Local.Resumer (DurableLocal.Resumer)/resumer: reference at 'workflow' → 'Telo.Sequence' does not match required 'Local.Workflow' (DurableLocal.Workflow)  REFERENCE_KIND_MISMATCH",
  },
] as const;

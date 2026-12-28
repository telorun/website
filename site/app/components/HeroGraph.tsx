// The final manifest as a graph of its own references.
const NODES = {
  app: [300, 40, "Expenses", "Telo.Application", 15],
  server: [226, 146, "server", "Http.Server", 11],
  resumer: [508, 146, "resumer", "Local.Resumer", 9],
  api: [30, 262, "/api/expenses", "Crud.Api", 11],
  screen: [226, 262, "screen", "UiReact.App", 11],
  approvals: [404, 262, "approvals", "Http.Api", 11],
  expenses: [128, 386, "expenses", "Crud.Collection", 10],
  pay: [452, 386, "payExpense", "Local.Workflow", 14],
  db: [290, 506, "db", "SQLite.Connection", 12],
  journal: [520, 506, "journal", "Journal.Journal", 10],
} as const;

type Node = keyof typeof NODES;

const LINKS: [Node, Node, string?][] = [
  ["app", "server"],
  ["app", "resumer"],
  ["server", "api"],
  ["server", "screen"],
  ["server", "approvals"],
  ["api", "expenses"],
  ["screen", "expenses"],
  ["approvals", "pay"],
  ["resumer", "pay", "M508 146V290C508 345 452 330 452 386"],
  ["pay", "db"],
  ["pay", "journal"],
  ["api", "db", "M30 262C30 440 120 506 290 506"],
];

/** The way one request travels, which the dot follows once: under five seconds of movement. */
const REQUEST: [Node, Node][] = [
  ["app", "server"],
  ["server", "approvals"],
  ["approvals", "pay"],
  ["pay", "journal"],
];

function path([from, to, drawn]: [Node, Node, string?]): string {
  const [x, y] = NODES[from];
  const [u, v] = NODES[to];
  const middle = (y + v) / 2;
  return drawn ?? `M${x} ${y}C${x} ${middle + 14} ${u} ${middle - 14} ${u} ${v}`;
}

export function HeroGraph() {
  return (
    <svg
      className="graph"
      viewBox="0 0 680 540"
      width="680"
      height="540"
      role="img"
      aria-label="The Expenses application drawn as a graph: a server holding a record API, a screen and approvals, which start a recorded payment."
    >
      {LINKS.map((link) => (
        <path key={link.join()} d={path(link)} />
      ))}
      {REQUEST.map(([from, to], step) => {
        const start = step * 0.2 + 0.001;
        return (
          <circle key={from + to} className="dot" r="6" opacity="0">
            <animateMotion
              dur="6s"
              keyPoints="0;0;1;1"
              keyTimes={`0;${start};${step * 0.2 + 0.2};1`}
              calcMode="linear"
              path={path(LINKS.find(([a, b]) => a === from && b === to)!)}
            />
            <animate attributeName="opacity" dur="6s" calcMode="discrete" keyTimes={`0;${start};${step * 0.2 + 0.2}`} values="0;1;0" />
          </circle>
        );
      })}
      {Object.entries(NODES).map(([id, [x, y, name, kind, radius]]) => (
        <g key={id}>
          <circle cx={x} cy={y} r={radius} />
          <text x={x + radius + 10} y={y + 1}>
            {name}
          </text>
          <text className="kind" x={x + radius + 10} y={y + 19}>
            {kind}
          </text>
        </g>
      ))}
    </svg>
  );
}

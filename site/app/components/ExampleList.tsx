import { EXAMPLES, MODULES } from "../content/landing.ts";

export function LinkList({ entries }: { entries: (typeof MODULES | typeof EXAMPLES)[number][] }) {
  return (
    <ul className="link-list">
      {entries.map((entry) => (
        <li key={entry.code}>
          <a href={entry.href}>
            <b>{entry.title}</b>
            <code>{entry.code}</code>
            <span>{entry.body}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

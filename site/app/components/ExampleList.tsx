import type { EXAMPLES, MODULES } from "../content/landing.ts";
import { useMessages } from "../i18n/messages.tsx";

export function LinkList({ entries }: { entries: (typeof MODULES | typeof EXAMPLES)[number][] }) {
  const { t } = useMessages("landing");
  return (
    <ul className="link-list">
      {entries.map((entry) => (
        <li key={entry.code}>
          <a href={entry.href}>
            <b>{t(`${entry.message}.title`)}</b>
            <code>{entry.code}</code>
            <span>{t(`${entry.message}.body`)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

import { Copy } from "lucide-react";
import type { ReactNode } from "react";

import type { Token } from "../content/manifest-highlight.server.ts";
import { useMessages } from "../i18n/messages.tsx";

export interface CodeLine {
  tokens: Token[];
  added?: boolean;
  /** Stands for the lines an excerpt leaves out. */
  gap?: boolean;
}

/** A dark code window: a bar saying what it is, and what it holds. */
export function CodeWindow({ label, note, copy, children }: { label: ReactNode; note?: ReactNode; copy?: boolean; children: ReactNode }) {
  return (
    <div className="code" data-copy-scope={copy ? "" : undefined}>
      <div className="bar">
        <span>{label}</span>
        {note && <span className="note">{note}</span>}
        {copy && <CopyButton />}
      </div>
      {children}
    </div>
  );
}

export function CopyButton() {
  const { t } = useMessages("client");
  return (
    <button type="button" className="copy needs-js" data-copy>
      <Copy size={16} aria-hidden />
      <span aria-live="polite">{t("copy")}</span>
    </button>
  );
}

export function ManifestLines({ lines, label }: { lines: CodeLine[]; label: string }) {
  return (
    <pre tabIndex={0} role="region" aria-label={label}>
      <code>
        {lines.map((line, index) => (
          <span key={index} className={line.gap ? "line gap" : line.added ? "line added" : "line"}>
            {line.gap
              ? "…"
              : line.tokens.map((token, i) => (
                  <span key={i} className={token.kind || undefined}>
                    {token.text}
                  </span>
                ))}
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}

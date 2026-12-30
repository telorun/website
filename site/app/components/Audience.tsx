// What the three audience pages share: a hero with real output beside it, and groups of points.
import type { ReactNode } from "react";

import { useLocalPath, useMessages } from "../i18n/messages.tsx";

export function AudienceHero({ title, lede, actions, children }: { title: string; lede: string; actions: ReactNode; children: ReactNode }) {
  const { t } = useMessages("common");
  const to = useLocalPath();
  return (
    <div className="hero">
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          <div className="row">
            <a className="button light" href={to("/#start")}>
              {t("header.start")}
            </a>
            {actions}
          </div>
        </div>
        <div className="shown">{children}</div>
      </div>
    </div>
  );
}

export interface Group {
  title: string;
  points: { title: string; body: ReactNode; planned?: boolean }[];
}

export function Points({ group }: { group: Group }) {
  const { t } = useMessages("common");
  return (
    <div className="group">
      <h2>{group.title}</h2>
      <dl>
        {group.points.map((point) => (
          <div key={point.title}>
            <dt>
              {point.title}
              {point.planned && <span className="planned">{t("planned")}</span>}
            </dt>
            <dd>{point.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Groups({ groups }: { groups: Group[] }) {
  return (
    <section>
      <div className="wrap groups">
        {groups.map((group) => (
          <Points key={group.title} group={group} />
        ))}
      </div>
    </section>
  );
}

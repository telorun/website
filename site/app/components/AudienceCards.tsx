import { useLocalPath, useMessages } from "../i18n/messages.tsx";

const AUDIENCES = [
  { path: "/for-developers", message: "audience.developers" },
  { path: "/for-teams", message: "audience.teams" },
  { path: "/for-ai", message: "audience.ai" },
] as const;

/** Every audience but `except`, the page the reader is on. */
export function AudienceCards({ except }: { except?: string }) {
  const { t } = useMessages("common");
  const to = useLocalPath();
  return (
    <section className="tinted">
      <div className={except ? "wrap cards two" : "wrap cards three"}>
        {AUDIENCES.filter((audience) => audience.path !== except).map((audience) => (
          <div key={audience.path}>
            <h2 className="card-title">{t(`${audience.message}.title`)}</h2>
            <p>{t(`${audience.message}.body`)}</p>
            <a href={to(audience.path)}>{t(`${audience.message}.link`)}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

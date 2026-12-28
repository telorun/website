export const AUDIENCES = [
  {
    path: "/for-developers",
    title: "For developers",
    body: "You know how it should be built. Cancellation, shutdown, validation and tracing come with the runtime, and errors point at the line to fix.",
    link: "What developers get",
  },
  {
    path: "/for-teams",
    title: "For teams",
    body: "The files that run in production are also the description of what the app does. The business can read them, and every change is a diff.",
    link: "What teams get",
  },
  {
    path: "/for-ai",
    title: "For AI",
    body: "An assistant writes the manifest, Telo tells it what is wrong and where, and a person reviews a small file instead of a codebase.",
    link: "What assistants get",
  },
];

/** Every audience but `except`, the page the reader is on. */
export function AudienceCards({ except }: { except?: string }) {
  return (
    <section className="tinted">
      <div className={except ? "wrap cards two" : "wrap cards three"}>
        {AUDIENCES.filter((audience) => audience.path !== except).map((audience) => (
          <div key={audience.path}>
            <h2 className="card-title">{audience.title}</h2>
            <p>{audience.body}</p>
            <a href={audience.path}>{audience.link}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

// The pages of telo.run: what each is called, and which files say what is on it.
export const ORIGIN = "https://telo.run";
export const DOCS = "https://docs.telo.run";
export const HUB = "https://hub.telo.run";
export const STUDIO = "https://studio.telo.run";
export const GITHUB = "https://github.com/telorun/telo";

export interface SitePage {
  path: string;
  title: string;
  description: string;
  /** Files and directories, from `site/`, whose history dates the page in the sitemap. */
  sources: string[];
}

export const PAGES: SitePage[] = [
  {
    path: "/",
    title: "Telo: business applications built right from day one",
    description:
      "Declare the data, screens, APIs and steps of a business application in YAML. Telo checks it before it starts and runs it, and can package it as one file that needs no platform.",
    sources: ["app/routes/home.tsx", "app/content/landing.ts", "app/components/Demos.tsx", "app/components/Story.tsx", "app/components/HeroGraph.tsx", "manifests/api", "manifests/screen", "manifests/payment"],
  },
  {
    path: "/for-developers",
    title: "Telo for developers: checked before it runs",
    description:
      "Request cancellation, graceful shutdown, validation on every call, safe retries and crash recovery come with the runtime, and errors point at the line to fix.",
    sources: ["app/routes/for-developers.tsx", "recorded/describe.txt"],
  },
  {
    path: "/for-teams",
    title: "Telo for teams: one description of the app",
    description:
      "The files that run in production are also the specification: the business can read them, every change is a diff, and the application is yours to host.",
    sources: ["app/routes/for-teams.tsx", "app/content/landing.ts", "manifests/screen", "manifests/change-request"],
  },
  {
    path: "/for-ai",
    title: "Telo for AI: let an assistant write it, and review it",
    description:
      "An assistant writes a Telo manifest, telo check says what is wrong and on which line before anything runs, and a person reviews a small file instead of a codebase.",
    sources: ["app/routes/for-ai.tsx", "app/content/landing.ts"],
  },
];

export const pageAt = (path: string): SitePage => {
  const page = PAGES.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`No page is listed at ${path}`);
  return page;
};

// The pages of telo.run, and which files say what is on each.
import { LOCALES, localPath } from "./i18n/locales.ts";
import type { MessageFile } from "./i18n/messages.tsx";

export const ORIGIN = "https://telo.run";
export const DOCS = "https://docs.telo.run";
export const HUB = "https://hub.telo.run";
export const STUDIO = "https://studio.telo.run";
export const GITHUB = "https://github.com/telorun/telo";

export interface SitePage {
  /** Its English address; `localPath` has the others. */
  path: string;
  /** Its component, from `site/app/`, one for every language. */
  route: string;
  /** The files of `messages/<language>/` with its text. The first is its own and holds its title. */
  messages: [MessageFile, ...MessageFile[]];
  /** Files and directories, from `site/`, whose history dates the page in the sitemap, its messages aside. */
  sources: string[];
}

export const PAGES: SitePage[] = [
  {
    path: "/",
    route: "routes/home.tsx",
    messages: ["home", "landing", "app"],
    sources: ["app/routes/home.tsx", "app/content/landing.ts", "app/components/Demos.tsx", "app/components/Story.tsx", "app/components/HeroGraph.tsx", "manifests/api", "manifests/screen", "manifests/payment"],
  },
  {
    path: "/for-developers",
    route: "routes/for-developers.tsx",
    messages: ["for-developers", "app"],
    sources: ["app/routes/for-developers.tsx", "recorded/describe.txt"],
  },
  {
    path: "/for-teams",
    route: "routes/for-teams.tsx",
    messages: ["for-teams", "landing", "app"],
    sources: ["app/routes/for-teams.tsx", "app/content/landing.ts", "manifests/screen", "manifests/change-request"],
  },
  {
    path: "/for-ai",
    route: "routes/for-ai.tsx",
    messages: ["for-ai", "landing"],
    sources: ["app/routes/for-ai.tsx", "app/content/landing.ts"],
  },
];

/** Every page in every language. */
export const LOCAL_PAGES = LOCALES.flatMap(({ code }) => PAGES.map((page) => ({ page, locale: code, address: localPath(code, page.path) })));

export const pageAt = (path: string): SitePage => {
  const page = PAGES.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`No page is listed at ${path}`);
  return page;
};

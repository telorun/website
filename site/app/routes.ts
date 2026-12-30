import { route, type RouteConfig } from "@react-router/dev/routes";

import { LOCALES, localPath } from "./i18n/locales.ts";
import { LOCAL_PAGES } from "./site-pages.ts";

export default [
  // One component for every language; the address says which one it is written in.
  ...LOCAL_PAGES.map(({ page, locale, address }) => route(address, page.route, { id: `${locale}:${page.path}` })),
  // Built into 404.html; Cloudflare answers an unknown address with the nearest one above it.
  ...LOCALES.map(({ code }) => route(localPath(code, "/404"), "routes/not-found.tsx", { id: `${code}:404` })),
  // What the dev server answers for an unknown address; a build has no page for it.
  route("*", "routes/unknown-address.tsx"),
] satisfies RouteConfig;

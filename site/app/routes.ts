import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("for-developers", "routes/for-developers.tsx"),
  route("for-teams", "routes/for-teams.tsx"),
  route("for-ai", "routes/for-ai.tsx"),
  // Built into 404.html.
  route("404", "routes/not-found.tsx"),
  // What the dev server answers for an unknown address; a build has no page for it.
  route("*", "routes/unknown-address.tsx"),
] satisfies RouteConfig;

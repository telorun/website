import type { Config } from "@react-router/dev/config";

import { PAGES } from "./app/site-pages.ts";

// `ssr` stays on: without it the router insists on hydrating, and nothing here does. The server
// bundle it leaves in `build/server` is never deployed.
export default {
  future: {
    v8_middleware: true,
    v8_splitRouteModules: true,
    v8_viteEnvironmentApi: true,
    v8_passThroughRequests: true,
    v8_trailingSlashAwareDataRequests: true,
  },
  ssr: true,
  prerender: () => [...PAGES.map((page) => page.path), "/404"],
} satisfies Config;

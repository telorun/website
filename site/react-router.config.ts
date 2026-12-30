import type { Config } from "@react-router/dev/config";

import { LOCALES, localPath } from "./app/i18n/locales.ts";
import { LOCAL_PAGES } from "./app/site-pages.ts";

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
  prerender: () => [...LOCAL_PAGES.map((page) => page.address), ...LOCALES.map(({ code }) => localPath(code, "/404"))],
} satisfies Config;

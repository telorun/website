import geistMono from "@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2?url";
import geistExtended from "@fontsource-variable/geist/files/geist-latin-ext-wght-normal.woff2?url";
import geist from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import type * as React from "react";
import { isRouteErrorResponse, Links, Meta, Outlet } from "react-router";

import type { Route } from "./+types/root";
import { SiteFooter } from "./components/SiteFooter.tsx";
import { SiteHeader } from "./components/SiteHeader.tsx";
import { typeset } from "./i18n/format.ts";
import type { Locale } from "./i18n/locales.ts";
import { messagesOf, useLocale, useMessages } from "./i18n/messages.tsx";
import stylesheet from "./styles.css?url";
import { THEME_SCRIPT } from "./theme.ts";

const fontPreload = (href: string) => ({ rel: "preload", as: "font", type: "font/woff2", href, crossOrigin: "anonymous" as const });

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/telo.svg" },
  fontPreload(geist),
  fontPreload(geistMono),
  { rel: "stylesheet", href: stylesheet },
];

// The dev server's React transform expects its refresh preamble, which only a hydrated page gets.
// Nothing is swapped in place here (a save reloads), so it is answered with nothing to do.
const DEV_PREAMBLE =
  "window.__vite_plugin_react_preamble_installed__=true;window.$RefreshReg$=()=>{};window.$RefreshSig$=()=>(type)=>type;";

// No hydration: a page is complete as written, and this adds behaviour to it.
const CLIENT_SCRIPT = import.meta.env.DEV ? "/app/client/main.ts" : "/client/main.js";

// Privacy-friendly analytics by Plausible, on the built site only.
const ANALYTICS_SCRIPT = "https://a.codenet.pl/js/pa-CxreGt3QlgiPcRqGJM7zG.js";
const ANALYTICS_INIT =
  "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()";

/** The words of the scripts, in the language of the page. */
function clientMessages(locale: Locale): string {
  const messages = Object.entries({ ...messagesOf(locale, "client"), ...messagesOf(locale, "app") });
  return JSON.stringify(Object.fromEntries(messages.map(([key, text]) => [key, typeset(text, locale)]))).replaceAll("<", "\\u003c");
}

export function Layout({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  const { t } = useMessages("common");
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Meta />
        <Links />
        {/* The letters English does without. */}
        {(locale === "pl" || locale === "cs") && <link {...fontPreload(geistExtended)} />}
        {import.meta.env.PROD && <script async src={ANALYTICS_SCRIPT} />}
        {import.meta.env.PROD && <script dangerouslySetInnerHTML={{ __html: ANALYTICS_INIT }} />}
      </head>
      <body>
        <a className="skip" href="#content">
          {t("skip")}
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
        {import.meta.env.DEV && <script dangerouslySetInnerHTML={{ __html: DEV_PREAMBLE }} />}
        {import.meta.env.DEV && <script type="module" src="/@vite/client" />}
        <script id="client-messages" type="application/json" dangerouslySetInnerHTML={{ __html: clientMessages(locale) }} />
        <script type="module" src={CLIENT_SCRIPT} />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const message = isRouteErrorResponse(error) ? String(error.data) : (error as Error).message;
  return (
    <section>
      <div className="wrap">
        <h1>This page could not be shown</h1>
        <pre className="terminal">{message}</pre>
      </div>
    </section>
  );
}

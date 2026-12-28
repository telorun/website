import { DOCS, HUB, STUDIO } from "../site-pages.ts";
import { ThemeControl } from "./ThemeControl.tsx";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href="/">
          <img src="/telo-on-blue.svg" alt="" width="30" height="30" />
          Telo
        </a>
        <nav aria-label="Main">
          <a href="/#how-it-works">How it works</a>
          <a href={DOCS}>Docs</a>
          <a href={HUB}>Modules</a>
          <a href={STUDIO}>Studio</a>
          <a className="button light" href="/#start">
            Get started
          </a>
        </nav>
        <ThemeControl />
      </div>
    </header>
  );
}

import { DOCS, GITHUB, HUB, STUDIO } from "../site-pages.ts";

export function SiteFooter() {
  return (
    <footer>
      <nav className="wrap" aria-label="Footer">
        <a href={DOCS}>Docs</a>
        <a href={HUB}>Modules</a>
        <a href={STUDIO}>Studio</a>
        <a href={GITHUB}>GitHub</a>
        <a href={`${DOCS}/learn/licensing`}>Licensing</a>
        <a href="/for-developers">For developers</a>
        <a href="/for-teams">For teams</a>
        <a href="/for-ai">For AI</a>
      </nav>
    </footer>
  );
}

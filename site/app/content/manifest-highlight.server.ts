// Manifests, highlighted when the site is built with the grammar the Telo VS Code extension ships.
import { createHighlighter, type LanguageRegistration, type ThemeRegistration } from "shiki";

import grammar from "../../content/telo.tmLanguage.json" with { type: "json" };

export interface Token {
  text: string;
  /** `tk-key`, `tk-string`, `tk-tag`, `tk-comment`, `tk-number`, or "" for the default colour. */
  kind: string;
}

// Each colour is only a marker the token is classed by; styles.css says what it looks like.
const MARKERS: { kind: string; color: string; scope: string[] }[] = [
  { kind: "tk-comment", color: "#000001", scope: ["comment"] },
  { kind: "tk-key", color: "#000002", scope: ["entity.name.tag.yaml", "punctuation.separator.key-value.mapping.yaml"] },
  { kind: "tk-string", color: "#000003", scope: ["string"] },
  { kind: "tk-tag", color: "#000004", scope: ["entity.name.tag.cel.telo", "entity.name.tag.ref.telo", "entity.name.tag.telo", "storage.type.tag-handle.yaml", "keyword.control.flow.block-scalar"] },
  { kind: "tk-number", color: "#000005", scope: ["constant.numeric", "constant.language"] },
];

const theme: ThemeRegistration = {
  name: "markers",
  type: "dark",
  colors: { "editor.foreground": "#000000", "editor.background": "#ffffff" },
  settings: MARKERS.map(({ color, scope }) => ({ scope, settings: { foreground: color } })),
};

const highlighter = createHighlighter({
  themes: [theme],
  langs: ["yaml", { ...(grammar as unknown as LanguageRegistration), name: "telo" }],
});

export async function highlightManifest(source: string): Promise<Token[][]> {
  const shiki = await highlighter;
  const { tokens } = shiki.codeToTokens(source.replace(/\n$/, ""), { lang: "telo" as never, theme: "markers" });
  return tokens.map((line) =>
    line.map((token) => ({
      text: token.content,
      kind: MARKERS.find((marker) => marker.color === token.color)?.kind ?? "",
    })),
  );
}

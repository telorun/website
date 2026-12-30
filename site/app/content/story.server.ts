// The three states of the expenses app, as the landing page shows them.
import api from "../../manifests/api/telo.yaml?raw";
import payment from "../../manifests/payment/telo.yaml?raw";
import screen from "../../manifests/screen/telo.yaml?raw";
import { addedLines, linesOf } from "../../content/manifest-growth.ts";
import type { CodeLine } from "../components/Code.tsx";
import type { Locale } from "../i18n/locales.ts";
import { sampleIn } from "../i18n/sample.ts";
import { highlightManifest } from "./manifest-highlight.server.ts";

export interface Stage {
  total: number;
  /** The whole file, with what this step added marked. */
  full: CodeLine[];
  /** Only what this step added, with a gap where lines are left out. */
  excerpt: CodeLine[];
}

export async function loadStages(locale: Locale): Promise<Stage[]> {
  const sources = [api, screen, payment].map(sampleIn(locale).manifest);
  return Promise.all(
    sources.map(async (source, step) => {
      const tokens = await highlightManifest(source);
      const added = new Set(step === 0 ? [] : addedLines(linesOf(sources[step - 1]), linesOf(source)));
      const full = tokens.map((line, index) => ({ tokens: line, added: added.has(index) }));
      const excerpt: CodeLine[] = [];
      if (step === 0) excerpt.push(...full);
      else {
        let previous = -1;
        for (const index of [...added].sort((a, b) => a - b)) {
          if (previous >= 0 && index > previous + 1) excerpt.push({ tokens: [], gap: true });
          excerpt.push({ tokens: tokens[index] });
          previous = index;
        }
      }
      return { total: tokens.length, full, excerpt };
    }),
  );
}

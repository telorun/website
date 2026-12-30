// The sample application the pages show, with the words of the page's language.
import { localizeManifest, localizeValues } from "../../content/manifests/localize.ts";
import { DEFAULT_LOCALE, type Locale } from "./locales.ts";
import { messagesOf } from "./messages.tsx";

export function sampleIn(locale: Locale) {
  const words = [messagesOf(DEFAULT_LOCALE, "app"), messagesOf(locale, "app")] as const;
  return {
    manifest: (source: string) => localizeManifest(source, ...words),
    /** A line of it, a request or what the CLI said about it. */
    values: (source: string) => localizeValues(source, ...words),
  };
}

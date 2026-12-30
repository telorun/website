// The text of the pages: `messages/<language>/<file>.json`, by the language of the address.
import { Fragment, type ReactNode } from "react";
import { useLocation } from "react-router";

import type app from "../../messages/en/app.json";
import type client from "../../messages/en/client.json";
import type common from "../../messages/en/common.json";
import type forAi from "../../messages/en/for-ai.json";
import type forDevelopers from "../../messages/en/for-developers.json";
import type forTeams from "../../messages/en/for-teams.json";
import type home from "../../messages/en/home.json";
import type landing from "../../messages/en/landing.json";
import { format, typeset, type Values } from "./format.ts";
import { type Locale, localeOf, localPath } from "./locales.ts";

interface English {
  app: typeof app;
  client: typeof client;
  common: typeof common;
  "for-ai": typeof forAi;
  "for-developers": typeof forDevelopers;
  "for-teams": typeof forTeams;
  home: typeof home;
  landing: typeof landing;
}
export type MessageFile = keyof English;
export type MessageKey<F extends MessageFile> = keyof English[F] & string;

const FILES = import.meta.glob<Record<string, string>>(["../../messages/*/*.json", "!**/sources.json"], {
  eager: true,
  import: "default",
});

type Tags = Record<string, (children: ReactNode) => ReactNode>;

const PLAIN_TAGS: Tags = {
  b: (children) => <b>{children}</b>,
  code: (children) => <code>{children}</code>,
  em: (children) => <em>{children}</em>,
};

/** Every message of one file. */
export function messagesOf<F extends MessageFile>(locale: Locale, file: F): English[F] {
  const messages = FILES[`../../messages/${locale}/${file}.json`];
  if (!messages) throw new Error(`There is no messages/${locale}/${file}.json`);
  return messages as English[F];
}

function render(text: string, tags: Tags, where: string): ReactNode {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(/<(\w+)>(.*?)<\/\1>/gs)) {
    const tag = tags[match[1]];
    if (!tag) throw new Error(`${where}: nothing says what <${match[1]}> is`);
    parts.push(text.slice(end, match.index), tag(render(match[2], tags, where)));
    end = match.index + match[0].length;
  }
  if (parts.length === 0) return text;
  parts.push(text.slice(end));
  return parts.map((part, index) => <Fragment key={index}>{part}</Fragment>);
}

export function translator<F extends MessageFile>(locale: Locale, file: F) {
  const messages = messagesOf(locale, file) as Record<string, string>;
  const t = (key: MessageKey<F>, values: Values = {}): string => {
    const where = `messages/${locale}/${file}.json: ${key}`;
    if (messages[key] === undefined) throw new Error(`${where} is missing`);
    const text = format(messages[key], values, locale);
    // The prompt is there to be copied.
    return key === "prompt" ? text : typeset(text, locale);
  };
  /** A message with elements in it: `<code>`, `<b>`, `<em>` and the ones `tags` names. */
  const rich = (key: MessageKey<F>, tags: Tags = {}): ReactNode =>
    render(t(key), { ...PLAIN_TAGS, ...tags }, `messages/${locale}/${file}.json: ${key}`);
  return { t, rich };
}

export const useLocale = (): Locale => localeOf(useLocation().pathname);

export const useMessages = <F extends MessageFile>(file: F) => translator(useLocale(), file);

/** Leads to a page of the site in the reader's language. */
export function useLocalPath() {
  const locale = useLocale();
  return (address: string) => localPath(locale, address);
}

/** What a tag of a message stands for when it is a link. */
export const link = (href: string) => (children: ReactNode) => <a href={href}>{children}</a>;

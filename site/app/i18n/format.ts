// How a message is completed, on the pages and in their scripts alike.
export type Values = Record<string, string | number>;

const FORMS: Intl.LDMLPluralRule[] = ["one", "few", "many"];

/**
 * `{count}` is a value, and `{count:linia|linie|linii}` the form of a word its number asks for:
 * one, few and many. A language with two forms writes two; what has no form of its own takes the last.
 */
export function format(text: string, values: Values, language: string): string {
  return text.replace(/\{(\w+)(?::([^}]*))?\}/g, (_, name: string, forms?: string) => {
    const value = values[name];
    if (value === undefined) throw new Error(`"${text}": {${name}} has no value`);
    if (forms === undefined) return String(value);
    const words = forms.split("|");
    const form = FORMS.indexOf(new Intl.PluralRules(language).select(Number(value)));
    return words[form] ?? words[words.length - 1];
  });
}

/** The spaces a line must not break at, by language. */
const UNBROKEN: Record<string, [RegExp, string][]> = {
  // No one-letter word is left at the end of a line.
  pl: [[/(?<=^|[\s(„>])([aiouwz]) /gi, "$1\u00a0"]],
  cs: [[/(?<=^|[\s(„>])([aikosuvz]) /gi, "$1\u00a0"]],
  // The space French puts inside its quotation marks and before its two-part punctuation.
  fr: [
    [/ (?=[:;!?»])/g, "\u00a0"],
    [/(?<=«) /g, "\u00a0"],
  ],
};

export const typeset = (text: string, language: string): string =>
  (UNBROKEN[language] ?? []).reduce((set, [space, unbroken]) => set.replace(space, unbroken), text);

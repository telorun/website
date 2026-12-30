// The sample application in another language: the texts and the status values its author would
// write, and nothing else, so every line stands where it does in the English manifest.
// `lang: en` stays: another language there promises translations of the modules' own messages, and
// `telo check` warns of each one missing. The words are `messages/<language>/app.json`: `text.…` and `value.…`.
type Words = Record<string, string>;

const pairs = (kind: string, english: Words, translated: Words) =>
  new Map(Object.keys(english).filter((key) => key.startsWith(kind)).map((key) => [english[key], translated[key]]));

const oneOf = (words: Map<string, string>) => [...words.keys()].join("|");

/** The status values, wherever a manifest, a request or the CLI's output names them. */
export function localizeValues(source: string, english: Words, translated: Words): string {
  const values = pairs("value.", english, translated);
  // Whole words, by letters: `\b` takes the ones English lacks for their end.
  return source.replace(new RegExp(`(?<![\\p{L}_])(${oneOf(values)})(?![\\p{L}_])`, "gu"), (value) => values.get(value)!);
}

export function localizeManifest(source: string, english: Words, translated: Words): string {
  const texts = pairs("text.", english, translated);
  const text = new RegExp(`\\b(title|text|label|message): (${oneOf(texts)})(?= *[,}]| *$)`);
  return source
    .split("\n")
    .map((line) => {
      // A text may hold the word of a value, so what follows it is all that is looked at again.
      let written = "";
      let rest = line;
      for (let found = text.exec(rest); found; found = text.exec(rest)) {
        written += `${localizeValues(rest.slice(0, found.index), english, translated)}${found[1]}: ${texts.get(found[2])}`;
        rest = rest.slice(found.index + found[0].length);
      }
      return written + localizeValues(rest, english, translated);
    })
    .join("\n");
}

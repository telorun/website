// What a manifest gained since the step before it: the lines of the longest common subsequence are
// the ones that stayed.

/** The indexes of the lines of `after` that are not in `before`. */
export function addedLines(before: string[], after: string[]): number[] {
  const common = Array.from({ length: before.length + 1 }, () => new Array<number>(after.length + 1).fill(0));
  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      common[i][j] = before[i] === after[j] ? common[i + 1][j + 1] + 1 : Math.max(common[i + 1][j], common[i][j + 1]);
    }
  }
  const added: number[] = [];
  let i = 0;
  for (let j = 0; j < after.length; ) {
    if (i < before.length && before[i] === after[j]) {
      i++;
      j++;
    } else if (i < before.length && common[i + 1][j] >= common[i][j + 1]) {
      i++;
    } else {
      added.push(j++);
    }
  }
  return added;
}

export const linesOf = (source: string): string[] => source.replace(/\n$/, "").split("\n");

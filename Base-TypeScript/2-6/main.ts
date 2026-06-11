// kadai 1
const longestWords: (words: string[]) => string | null = (words) => {
  let n = -1;
  let ans: string | null = null
  for (const word of words) {
    if (word.length > n) {
      n = word.length
      ans = word;
    }
  }
  return ans;
}

//Example IO
const words = ["apple", "banana", "kiwi"];
console.log(longestWords(words));
console.log(longestWords([]));

// kadai 2

function groupByTag(items: Array<{ name: string; tags: string[] }>): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  for (const item of items) {
    for (const tag of item.tags) {
      if (!result[tag]) result[tag] = []
      result[tag]!.push(item.name)
    }
  }
  return result
}
const items = [
  { name: "Article", tags: ["tech", "typescript"] },
  { name: "Workshop", tags: ["tech"] },
  { name: "Memo", tags: [] },
];
console.log(groupByTag(items));

//kadai 3
function flatten<T>(matrix: T[][]): T[] {
  const result: T[] = []
  for (const ar of matrix) {
    for (const item of ar) {
      result.push(item)
    }
  }
  return result;
}
//Example IO
const matrix = [[1, 2], [3], [], [4, 5]];
console.log(flatten(matrix));
console.log(flatten<string>([["a"], ["b", "c"]]));
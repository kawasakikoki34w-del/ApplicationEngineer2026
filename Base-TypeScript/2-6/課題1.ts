// 課題1
function longestWord(words: string[]): string | null{
    if (words.length === 0) {
        return null;
    }
    let longest = words[0];
    for (const word of words){
        if (word.length > longest.length){
            longest = word;
        }
    }
    return longest;
}
const words = ["apple", "banana", "kiwi"];
console.log(longestWord(words));
console.log(longestWord([]));
// banana
// null

// 課題2
function groupByTag(items: Array<{ name: string; tags: string[] }>): Record<string, string[]>{
    const grouped: Record<string, string[]> = {};
    for (const item of items) {
        for (const tag of item.tags) {
            if (!grouped[tag]) {
                grouped[tag] = [];
            }
            grouped[tag].push(item.name);
        }
    }
    return grouped;

}
const items = [
  { name: "Article", tags: ["tech", "typescript"] },
  { name: "Workshop", tags: ["tech"] },
  { name: "Memo", tags: [] },
];
console.log(groupByTag(items));
// { tech: ['Article', 'Workshop'], typescript: ['Article'] }

// 課題3
function flatten<T>(matrix: T[][]): T[] {
    const flattened: T[] = [];
    for (const part of matrix){
        for (const item of part){
            flattened.push(item);
        }
    }
    return flattened;
}
const matrix = [[1, 2], [3], [], [4, 5]];
console.log(flatten(matrix));
console.log(flatten<string>([["a"], ["b", "c"]]));
// [1, 2, 3, 4, 5]
// ['a', 'b', 'c']
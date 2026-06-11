const words = ["apple", "banana", "kiwi"];
function longestWord(words: string[]): string | null {
    if (words.length === 0) {
        return null;
    }
    let longest = words[0];
    for (const word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
console.log(longestWord(words));

const items = [
    { name: "Article", tags: ["tech", "typescript"] },
    { name: "Workshop", tags: ["tech"] },
    { name: "Memo", tags: [] },
];
function groupByTag(items: Array<{ name: string; tags: string[] }>): Record<string, string[]> {
    const result: Record<string, string[]> = {};
    for (const item of items) {
        for (const tag of item.tags) {
            if (!result[tag]) {
                result[tag] = [];
            }
            result[tag].push(item.name);
        }
    }
    return result;
}
console.log(groupByTag(items));

const matrix = [[1, 2], [3], [], [4, 5]];
function flatten<T>(matrix: T[][]): T[] {
    const result:T[]=[];
    for(const set of matrix){
        for(const num of set){
            result.push(num);
        }
    }
    return result;
}
console.log(flatten(matrix));
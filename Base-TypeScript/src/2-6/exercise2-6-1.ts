// 2.6 課題1
function longestWord(words: string[]): string | null {
    if (words.length === 0) {
        return null;
    }
    return words.reduce(
        (w1, w2) => w1.length > w2.length ? w1 : w2
    );
}

const fruits = ["apple", "orange", "pineapple", ""];
console.log(longestWord(fruits));
console.log(longestWord([]));

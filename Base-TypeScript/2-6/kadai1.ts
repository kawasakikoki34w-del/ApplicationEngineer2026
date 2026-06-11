const words = ["apple", "banana", "kiwi"];
function longestWord(words: string[]): string | null {
    if (words.length===0){
        return null;
    }
    let maxlength: number = 0;
    let i :number = 0;
    let maxnum :number = 0;
    for (const word of words){
        if (maxlength < word.length){
            maxlength = word.length;
            maxnum = i
        }
        i += 1;
    }
    return words[maxnum];
}
console.log(longestWord(words));
console.log(longestWord([]));
function longestWord(words: string[]): string | null{
    if(words.length===0){
        return null;
    }

    let max=words[0].length;
    let longestword =words[0];
    for (const word of words) {
        if (max<word.length){
            max=word.length;
            longestword=word;
        }
    }
    return longestword;
}

const words = ["apple", "banana", "kiwi"];

console.log(longestWord(words));
console.log(longestWord([]));


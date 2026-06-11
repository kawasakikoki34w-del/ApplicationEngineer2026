const words: string[] = ["apple", "orange", "grape"];
let wordslength: number = 0;
for (const word of words){
    //console.log(word.length)
    wordslength += word.length;
}
console.log(wordslength)
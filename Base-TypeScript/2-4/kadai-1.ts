const words: string[] = ["apple", "orange", "grape"];
let mojisu : number=0;
for (const word of words) {
    mojisu += word.length
}
console.log(mojisu)
// 課題1
const words: string[] = ["apple", "orange", "grape"];
let sum:number = 0;
for (const word of words) {
    sum += word.length;
}
console.log(sum);
// 課題2
const sourceValues: number[] = [12, 5, 18, 7, 20];
const targetValues: number[] = [];
for (const sourceValue of sourceValues) {
    if (sourceValue % 2 === 0) {
        targetValues.push(sourceValue);    
    }else{
        continue;
    }
}
console.log(targetValues);
// 課題3
const limit = 10;
const fibonacci: number[] = [1, 1];
for (let i = 2; i < limit; i++) {
  const nextNumber = fibonacci[i - 1] + fibonacci[i - 2];
  fibonacci.push(nextNumber);
}
console.log(fibonacci);

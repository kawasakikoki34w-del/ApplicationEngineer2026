// 課題１
const words: string[] = ["apple", "orange", "grape"];
let ans = 0;
for (const element of words) {
    ans += element.length;
}
console.log(ans);

//課題２
const sourceValues: number[] = [12, 5, 18, 7, 20];
const evenValues = sourceValues.filter((value) => value % 2 == 0)
console.log(evenValues);

//課題３
const limit = 10; 
let fibonacci = [0,1]
for (let i = 2; i < limit; i++) {
    fibonacci.push(fibonacci[i - 2] + fibonacci[i - 1]);
}
console.log(fibonacci);

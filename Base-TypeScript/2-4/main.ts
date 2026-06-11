// 課題１
const words: string[] = ["apple", "orange", "grape"];
let n = 0;
words.forEach((word) => { n += word.length })
console.log(n);

//課題２
const sourceValues: number[] = [12, 5, 18, 7, 20];
let evenValues: number[] = [];
sourceValues.forEach((value) => {
  if (value % 2 === 0) {
    evenValues.push(value);
  }
})
console.log(evenValues);

//課題３
const limit = 10;
const target: number[] = []
for (let i = 0; i < limit; i++) {
  if (i < 2) {
    target.push(i);
  } else {
    target.push(target[i - 1] as number + (target[i - 2] as number));
  }
}
console.log(target);
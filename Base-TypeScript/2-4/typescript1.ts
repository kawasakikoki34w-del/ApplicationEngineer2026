//課題1
const words: string[] = ["apple", "orange", "grape"];
const n1: number = words[0].length
const n2: number = words[1].length
const n3: number = words[2].length
console.log(n1 + n2 + n3)

//課題2
const sourceValues: number[] = [12, 5, 18, 7, 20];
const evenValues = sourceValues.filter((value) => value % 2 == 0);
console.log(evenValues)

//課題3
const limit = 10;
const Fibonacci: number[] = [];
for (let i = 0; i < limit; i += 1) {
    if (Fibonacci.length == 0) {
        Fibonacci.push(0)
    } else if (Fibonacci.length == 1) {
        Fibonacci.push(1)
    } else {
        Fibonacci.push(Fibonacci[Fibonacci.length - 2] + Fibonacci[Fibonacci.length - 1])
    }
}
console.log(Fibonacci)
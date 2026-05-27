// 2.4 課題3

const limit = 10;

const fibo: number[] = [0, 1];

while (fibo.length < limit) {
    const l = fibo.length;
    const next = fibo[l-1]! + fibo[l-2]!;
    fibo.push(next);
}

console.log(fibo);
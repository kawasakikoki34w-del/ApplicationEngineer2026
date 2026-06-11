const limit = 10;
let fibonacci: number[]=[0,1];
let i: number = 2;
while (i < limit){
    fibonacci.push(fibonacci[i-2] + fibonacci[i-1]);
    i += 1;
}

console.log(fibonacci)
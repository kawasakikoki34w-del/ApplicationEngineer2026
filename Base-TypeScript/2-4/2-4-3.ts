const limit = 10;
let numbers=[0,1]

for (let i=2; i<limit; i+=1){
    let x =numbers[i-2];
    let y =numbers[i-1];
    numbers.push(x+y);
}
console.log(numbers);
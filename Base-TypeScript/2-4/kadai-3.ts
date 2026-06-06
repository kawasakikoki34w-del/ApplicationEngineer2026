const limit = 10;
let fibonacci : number[]=[0,1];
let i = 2;
while (i < limit){
    const a=fibonacci[i-2];
    const b=fibonacci[i-1];
    if (a !== undefined && b !== undefined)
        fibonacci.push(a+b)
        i = i + 1  
};
for (let l = 0; l < fibonacci.length; l += 1) {
  console.log(fibonacci[l]);
}
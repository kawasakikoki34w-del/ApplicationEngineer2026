/*課題１*/
const words: string[] = ["apple", "orange", "grape"];
let totallength: number=0;
for (const word of words){
    totallength+=word.length
}
console.log(totallength);

/*課題２*/
const sourceValues: number[] = [12, 5, 18, 7, 20];
const even:number[]=[];
for(const num of sourceValues){
    if(num%2===0){
        even.push(num);
    }
}
console.log(even);

/*課題３*/
const limit = 10;
const fib:number[]=[0,1];
for(let i=2;i<limit;i++){
    const next=fib[i-1]+fib[i-2];
    fib.push(next);
}
console.log(fib)
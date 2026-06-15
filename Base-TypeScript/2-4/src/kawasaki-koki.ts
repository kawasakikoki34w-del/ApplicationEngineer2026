const words: string[]=["apple", "orange", "grape"];
const count = words.map(str => [...str].length);
const total: number = count.reduce((acc, cur) => acc + cur, 0);
console.log(total);

const sourceValues: number[] = [12, 5, 18, 7, 20];
const evenValues = sourceValues.filter((value) => value % 2 === 0);
console.log(evenValues);

const limit = 10;
if(limit > 2){
    let first: number = 0;
    console.log(first);
    let second: number = 1;
    console. log(second);
    for (let i = 0; i < limit-2; i += 1) {
        let third: number = first + second;
        console.log(third);
        first = second;
        second = third;
    }
}
else if(limit >= 2){
    console.log(0);
    console.log(1);
}
else {
    console.log(0);
}
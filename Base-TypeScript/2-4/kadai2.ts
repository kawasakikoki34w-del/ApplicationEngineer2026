const sourceValues: number[] = [12, 5, 18, 7, 20];
// let evenValues: number[] = [];
// for (const sourceValue of sourceValues){
//     if (sourceValue % 2 === 0){
//         evenValues.push(sourceValue);
//     }
// }
const evenValues = sourceValues.filter((value) => value % 2 === 0);
console.log(evenValues)
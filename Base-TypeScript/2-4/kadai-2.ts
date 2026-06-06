const sourceValues: number[] = [12, 5, 18, 7, 20];
const evenValues = sourceValues.filter((value) => value % 2 === 0); 
for (let l = 0; l < evenValues.length; l += 1) {
  console.log(evenValues[l]);
}

const words:string[]=["apple","orange","grape"];
let amount :number=0;
for(const word of words){
  amount += word.length;
}
console.log(amount);
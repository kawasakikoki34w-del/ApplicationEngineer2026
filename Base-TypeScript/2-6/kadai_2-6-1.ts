
function Longestword(words:string[]):string|null{
    let len = 0;
    let longest :string = "null";
    if (words.length !== 0){
        for ( const word of words){
            if (word.length > len){
                longest = word
                len = longest.length
            }
        }
        return(longest)
    }
    else {
        const type :string= "null"
        return(type)
    }
}

const words = ["apple", "banana", "kiwi"];
console.log(Longestword(words));
console.log(Longestword([]));

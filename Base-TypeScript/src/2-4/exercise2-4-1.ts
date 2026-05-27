// 2.4 課題1

const words: string[] = ["apple", "orange", "grape"];
const letterCount = words.map(word => word.length).reduce((previous, current) => previous + current, 0);

console.log(letterCount);

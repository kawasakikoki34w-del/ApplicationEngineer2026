// 2.6 課題3
function flatten<T>(matrix: T[][]): T[] {
    return matrix.reduce((prev, array) => [...prev, ...array], []);
}

const matirx = [[1, 2], [3], [], [4, 5]];
console.log(flatten(matirx));
console.log(flatten([["a"], ["b", "c"]]));

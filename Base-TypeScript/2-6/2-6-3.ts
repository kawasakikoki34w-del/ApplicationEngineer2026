function flatten<T>(matrix: T[][]): T[]{
    const newmatrix :T[]=[]
    for (let i = 0; i < matrix.length; i += 1) {
        for (let j = 0; j < matrix[i].length; j += 1) {
            newmatrix.push(matrix[i][j]);
        }
    }
    return newmatrix
}

const matrix = [[1, 2], [3], [], [4, 5]];
console.log(flatten(matrix));
console.log(flatten<string>([["a"], ["b", "c"]]));
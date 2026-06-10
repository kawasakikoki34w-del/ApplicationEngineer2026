function flatten<T>(matrix: T[][]): T[]{
    const merge : T[] = []
    for (const mat_1 of matrix){
        for (const mat_2 of mat_1){
            merge.push(mat_2)
        }
    }
    return merge;
}

const matrix = [[1, 2], [3], [], [4, 5]];
console.log(flatten(matrix));
console.log(flatten<string>([["a"], ["b", "c"]]));

const matrix = [[1, 2], [3], [], [4, 5]];
function flatten<T>(matrix: T[][]): T[]{
    const flat = matrix.reduce((acc, value) => {acc.push(...value);
    return acc;
    }, []);
return flat;
}
console.log(flatten(matrix));
console.log(flatten<string>([["a"], ["b", "c"]]));
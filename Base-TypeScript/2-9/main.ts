
// kadai 1
type SumLength<
  A extends unknown[],
  B extends unknown[],
> = [...A, ...B]["length"];

type PushUnknown<T extends unknown[]> = [...T, unknown];

type BuildTuple<
  N extends number,
  Acc extends unknown[] = []
> = Acc["length"] extends N ? Acc : BuildTuple<N, PushUnknown<Acc>>

type Zero = BuildTuple<0>; // ここが [] になるように実装してください
type Three = BuildTuple<3>; // ここが [unknown, unknown, unknown] になるように実装してください

// kadai 2
type Add<A extends number, B extends number> =
  SumLength<BuildTuple<A>, BuildTuple<B>> extends infer R extends number ? R : never; // TODO

type Five = Add<2, 3>; // ここが 5 になるように Add を実装してください

// kadai 3
type MakeRange<
  Start extends number,
  Count extends number,
  Acc extends number[] = [],
> = Acc["length"] extends Count ? Acc : MakeRange<Add<Start, 1>, Count, [...Acc, Start]>;

type FirstFive = MakeRange<0, 5>; // ここが [0, 1, 2, 3, 4] になるように MakeRange を実装してください
type ThreeNumbersFromFive = MakeRange<5, 3>; // ここが [5, 6, 7] になることを確認しましょう
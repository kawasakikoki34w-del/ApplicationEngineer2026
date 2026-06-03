//課題1
type BuildTuple<
  N extends number,
  Acc extends unknown[] = [],
> = Acc["length"] extends N ? Acc : BuildTuple<N, [...Acc, unknown]>;

type Zero = BuildTuple<0>; // ここが [] になるように実装してください
type Three = BuildTuple<3>; // ここが [unknown, unknown, unknown] になるように実装してください

type PushUnknown<T extends unknown[]> = [...T, unknown];
type SumLength<
  A extends unknown[],
  B extends unknown[],
  > = [...A, ...B]["length"];
//課題2
type Add<A extends number, B extends number> =
  [...BuildTuple<A>, ...BuildTuple<B>,]["length"];

type Five = Add<2, 3>; // ここが 5 になるように Add を実装してください


//課題3
type MakeRange<
  Start extends number,
  Count extends number,
  Counter extends unknown[] = [],
  Acc extends number[] = [],
> = Counter["length"] extends Count
  ? Acc
  : MakeRange<Start, Count, [...Counter,unknown], [...Acc, [...BuildTuple<Start>, ...Counter]["length"] & number]>;

type FirstFive = MakeRange<0, 5>; // ここが [0, 1, 2, 3, 4] になるように MakeRange を実装してください
type ThreeNumbersFromFive = MakeRange<5, 3>; // ここが [5, 6, 7] になることを確認しましょう
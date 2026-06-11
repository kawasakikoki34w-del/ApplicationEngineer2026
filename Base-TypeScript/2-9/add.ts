// 課題1
type BuildTuple<
  N extends number,
  Acc extends unknown[] = [],
> = Acc["length"] extends N ? Acc : BuildTuple<N ,[...Acc, unknown]>; 

type Zero = BuildTuple<0>;
type Three = BuildTuple<3>;

// 課題2
type Add<A extends number, B extends number> =
  [...BuildTuple<A>, ...BuildTuple<B>]["length"];

type Five = Add<2, 3>;

// 課題3
type MakeRange<
  Start extends number,
  Count extends number,
  Acc extends number[] = [],
> = Acc["length"] extends Count ? Acc : MakeRange<Start , Count , [...Acc,Add<Start, Acc["length"]>]>;

type FirstFive = MakeRange<0, 5>;
type ThreeNumbersFromFive = MakeRange<5, 3>;
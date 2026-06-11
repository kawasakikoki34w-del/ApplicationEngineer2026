type BuildTuple<
    N extends number,
    Acc extends unknown[] = [],
> = Acc["length"] extends N ? Acc : BuildTuple<N, [...Acc, unknown]>;
type SumLength<A extends unknown[], B extends unknown[],
> = [...A, ...B]["length"];
type Add<A extends number, B extends number
> = SumLength<BuildTuple<A>, BuildTuple<B>>;
type MakeRange<
    Start extends number,
    Count extends number,
    Acc extends number[] = [],
> = Acc["length"] extends Count
    ? Acc
    : MakeRange<Start, Count, [...Acc, Add<Start, Acc["length"]>]>;
type Zero = BuildTuple<0>;
type Three = BuildTuple<3>;
type Five = Add<2, 3>;
type FirstFive = MakeRange<0, 5>;
type ThreeNumberFrontFive = MakeRange<5, 3>
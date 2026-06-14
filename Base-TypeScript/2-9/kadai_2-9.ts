type BuildTuple<
  N extends number,
  Acc extends unknown[] = [],
> = 
Acc["length"] extends N 
  ? Acc
  :BuildTuple<
  N ,[...Acc,unknown]> ;

type Add<A extends number, B extends number> 
= [... BuildTuple<A> , ... BuildTuple<B> ]["length"]; 



type MakeRange<
  Start extends number,
  Count extends number,
  Acc extends number[] = [Start],
> = Acc["length"] extends Count 
? Acc
:MakeRange<
  Start,Count,[...Acc , Add<Start,Acc["length"]>]
  >;


type FirstFive = MakeRange<4, 5>;




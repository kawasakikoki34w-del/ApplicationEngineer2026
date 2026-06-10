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
  Acc extends number[] = [],
> = Acc["length"] extends Count 
? Acc : BuildTuple<Count , [...Acc ,Add<Start,Add<Acc["length"] , 1>> ]> ;

type FirstFive = MakeRange<0, 5>;




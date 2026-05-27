// Tがtrueでなければエラーを吐く型
type Expect<T extends true> = T;

// XとYが等しいならtrue、そうでなければfalseを返す型
// ConditionalTypes同士の比較ではextendsの後の部分で同一性比較がなされる仕様を利用している
// T,1,2に特別な意味はなく、2つの型で同じにしておけばXとYの比較を邪魔しない
// cf. https://zenn.dev/dozo13189/articles/abbd84d53381c9
type Equals<X, Y> =
    (<T>() => T extends X ? 1 : 2) extends
    (<T>() => T extends Y ? 1 : 2) ? true : false;

const list = ["a", "b"]
type Test1 = Expect<Equals<typeof list, string[]>>;

// 自然数Nを受け取り、N個のunknownのタプルを返す型
type TNumber<N extends number, Acc extends unknown[] = []> =
    Acc["length"] extends N ? Acc : TNumber<N, [...Acc, unknown]>;

type TestN0 = TNumber<0>;
type TestN1 = TNumber<1>;
type TestN5 = TNumber<5>;

// 自然数XとYを受け取り、X+Yを返す型
// &number（インターセクション）によってlengthプロパティがnumber型だと明示的に表現
type TAdd<X extends number, Y extends number> = 
    [...TNumber<X>, ...TNumber<Y>]["length"] & number;

type TestAT1 = TAdd<0, 0>;
type TestAT2 = TAdd<1, 0>;
type TestAT3 = TAdd<10, 20>;
type TestAT4 = TAdd<TAdd<1, 2>, 3>;

// 自然数StartとCountを受け取り、StartからCount個の連続した自然数が入ったタプルを返す型
type TRange<Start extends number, Count extends number, AccEnd extends number = Start, Acc extends number[] = [Start]> =
    Acc["length"] extends Count ? Acc : TRange<Start, Count, TAdd<AccEnd, 1>, [...Acc, TAdd<AccEnd, 1>]>;

type TestTR1 = TRange<0, 5>;
type TestTR2 = TRange<5, 4>;
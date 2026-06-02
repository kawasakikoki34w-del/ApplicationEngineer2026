import { useState } from "react";

export function useTabs(length: number): [
  index: number,
  selectTab: (index: number) => void,
  movePrevious: () => void,
  moveNext: () => void,
] {
  if (length <= 1) {
    return [
      0,
      (_) => {},
      () => {},
      () => {},
    ];
  }
  const [index, setIndex] = useState(0);
  return [
    index,
    setIndex,
    () => {
      setIndex(i => Math.max(i - 1, 0));
    },
    () => {
      setIndex(i => Math.min(i + 1, length - 1));
    },
  ];
}

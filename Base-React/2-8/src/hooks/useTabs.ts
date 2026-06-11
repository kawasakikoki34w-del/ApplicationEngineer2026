import { useState,useEffect,useCallback } from "react";

export default function useTabs<T extends HTMLElement | null>(ref: React.RefObject<T>[]) {
  const [current, setCurrent] = useState(-1);

  const selectTab = (id: number) => {
    if (id < -1 || id >= ref.length) return null
    if (id == -1) return ref[current].current?.blur()

    ref[id].current?.focus()
    ref[current].current?.setAttribute("aria-selected","false")
    ref[id].current?.setAttribute("aria-selected","true")
    setCurrent(id)
  };
  const moveNext = useCallback(() => {
    const n = current == ref.length - 1 ? 0 : current + 1
    ref[n].current?.focus()
    ref[current].current?.setAttribute("aria-selected","false")
    ref[n].current?.setAttribute("aria-selected","true")
    setCurrent(n)
  }, [current, ref]);
  const movePrevious = useCallback(() => {
    const p = current == 0 ? ref.length - 1 : current - 1
    ref[p].current?.focus()
    ref[current].current?.setAttribute("aria-selected","false")
    ref[p].current?.setAttribute("aria-selected","true")
    setCurrent(p)
  }, [current, ref]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") moveNext();
      if (e.key === "ArrowLeft") movePrevious();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moveNext, movePrevious]);

  return {
    current, selectTab, moveNext, movePrevious
  }
}

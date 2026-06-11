import { useState } from 'react';

export function useTabs(tabIds: string[]) {
  const [currentTabId, setCurrentTabId] = useState<string>(tabIds[0]);

  const selectTab = (id: string) => {
    setCurrentTabId(id);
  };

  const moveNext = () => {
    const currentIndex = tabIds.indexOf(currentTabId);
    if (currentIndex + 1 >= tabIds.length) {
      setCurrentTabId(tabIds[0]);
    } else {
      setCurrentTabId(tabIds[currentIndex + 1]);
    }
  };

  const movePrevious = () => {
    const currentIndex = tabIds.indexOf(currentTabId);
    if (currentIndex - 1 < 0) {
      setCurrentTabId(tabIds[tabIds.length - 1]);
    } else {
      setCurrentTabId(tabIds[currentIndex - 1]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      moveNext();
    }
    if (e.key === 'ArrowLeft') {
      movePrevious();
    }
  };
  return {
    currentTabId,
    selectTab,
    moveNext,
    movePrevious,
    handleKeyDown,
  };
}
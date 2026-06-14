import React, { useState } from "react";
export function useTabs(tabCount: number) {
    const [currentTab, setCurrentTab] = useState(0);
    const selectTab = (index: number) => {
        setCurrentTab(index);
    };
    const moveNext = () => {
        setCurrentTab((prev) => {
            if (prev !== tabCount - 1) {
                return prev + 1;
            }
            else {
                return 0;
            }
        });
    };
    const movePrevious = () => {
        setCurrentTab((prev) => {
            if (prev !== 0) {
                return prev - 1;
            }
            else {
                return tabCount - 1;
            }
        });
    };
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowRight") {
            moveNext();
        }
        if (e.key === "ArrowLeft") {
            movePrevious();
        }
    };
    const getTabProps = (index: number) => {
        return {
            role: "tab",
            "aria-selected": currentTab === index,
            tabIndex: currentTab === index ? 0 : -1,
            onClick: () => selectTab(index),
            onKeyDown: handleKeyDown,
        };
    };
    return {
        currentTab,
        selectTab,
        moveNext,
        movePrevious,
        handleKeyDown,
        getTabProps,
    };
}
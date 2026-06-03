import { useEffect, useRef, type CSSProperties } from "react";
import { useTabs } from "./useTabs";

function Page(props: {index: number}) {
  const { index } = props;
  return (
    <div
      style={{margin: "30px"}}
      id={`panel-${index}`}
      role="tabpanel"
      aria-labelledby={`tab-${index}`}
    >
      <p>This is page {index}.</p>
    </div>
  );
}

export function CustomHookPage() {
  const tabLength = 4;
  const [tabIndex, selectTab, movePrevious, moveNext] = useTabs(tabLength);

  useEffect(() => {
    window.addEventListener("keydown", (e) => {
      console.log(e.key);
      if (e.repeat) return;
      const key = e.key;
      if (key === "ArrowLeft") {
        movePrevious();
        return;
      }
      if (key === "ArrowRight") {
        moveNext();
        return;
      }
    });
  }, []);

  return (
    <div>
      <nav
        style={nav}
        role="tablist"
        aria-label="Sample Tabs"
      >
        <button onClick={movePrevious}>＜</button>
        {
          [...Array(tabLength)].map((_, i) => (
            i === tabIndex
            ? <button
                style={tabSelectedCSS}
                id={`tab-${i}`}
                role="tab"
                aria-selected="true"
                aria-controls={`panel-${i}`}
              >Page {i + 1}</button>
            : <button
                style={tabCSS}
                onClick={() => selectTab(i)}
                id={`tab-${i}`}
                role="tab"
                aria-selected="false"
                aria-controls={`panel-${i}`}
              >Page {i + 1}</button>
          ))
        }
        <button onClick={moveNext}>＞</button>
      </nav>
      <Page index={tabIndex + 1}/>
    </div>
  );
}

const nav: CSSProperties = {
  display: "flex",
  justifyContent: "space-evenly",
};

const tabCSS: CSSProperties = {
  color: "inherit",
  textDecoration: "none",
  background: "none",
  border: "none",
};

const tabSelectedCSS: CSSProperties = {
  ...tabCSS,
  color: "white",
};
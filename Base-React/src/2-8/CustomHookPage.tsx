import type { CSSProperties } from "react";
import { useTabs } from "./useTabs";

function Page(props: {index: number}) {
  const { index } = props;
  return (
    <div style={{margin: "30px"}}>
      <p>This is page {index}.</p>
    </div>
  );
}

export function CustomHookPage() {
  const tabLength = 4
  const [index, selectTab, movePrevious, moveNext] = useTabs(tabLength);
  return (
    <div>
      <nav style={nav}>
        <button onClick={movePrevious}>＜</button>
        {
          [...Array(tabLength)].map((_, i) => (
            i === index
            ? <span style={pageSelected}>Page {i + 1}</span>
            : <span onClick={() => selectTab(i)}>Page {i + 1}</span>
          ))
        }
        <button onClick={moveNext}>＞</button>
      </nav>
      <Page index={index + 1}/>
    </div>
  );
}

const nav: CSSProperties = {
  display: "flex",
  justifyContent: "space-evenly",
};

const pageSelected: CSSProperties = {
  color: "white",
};
import { useEffect, useState, type CSSProperties } from "react";

function SaveIndicator(props: {saved: boolean}) {
  const { saved } = props;

  const indicatorText: CSSProperties = {
    color: saved ? "lightgreen" : "pink",
    ...indicatorTextBase,
  };

  return (
    <div>
      <span style={indicatorText}>{saved ? "保存されました" : "保存されていません"}</span>
    </div>
  );
}

const indicatorTextBase: CSSProperties = {
  fontSize: "12px",
  fontWeight: "600",
};

export function AutoSaveForm() {
  const STORAGE_KEY = "form-content";

  const [content, updateContent] = useState<string>(() => {
    const initialContent = localStorage.getItem(STORAGE_KEY);
    if (initialContent !== null) {
      return initialContent;
    }
    return "";
  });

  const [saved, updateSaved] = useState(false);

  const timeoutIdList: number[] = [];

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, content);
      updateSaved(true);
    }, 1000);
    timeoutIdList.splice(0);
    updateSaved(false);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [content]);

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    event.preventDefault();
    const inputContent = event.target.value;
    updateContent(inputContent);
  }

  return (
    <div>
      <form action="#" method="post">
        <input type="text" onChange={onChange} defaultValue={content}/>
        <SaveIndicator saved={saved} />
      </form>
    </div>
  )
}
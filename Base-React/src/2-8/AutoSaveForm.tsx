import { useEffect, useRef, useState, type CSSProperties } from "react";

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

  const [content, setContent] = useState<string>(() => {
    const initialContent = localStorage.getItem(STORAGE_KEY);
    if (initialContent !== null) {
      return initialContent;
    }
    return "";
  });

  const [saved, setSaved] = useState(false);

  const timeoutIdRef = useRef<number>(null);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, content);
      setSaved(true);
    }, 1000);
    const previousTimeoutId = timeoutIdRef.current;
    if (previousTimeoutId !== null) {
      clearTimeout(previousTimeoutId);
    }
    timeoutIdRef.current = timeoutId;
    setSaved(false);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [content]);

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    event.preventDefault();
    const inputContent = event.target.value;
    setContent(inputContent);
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
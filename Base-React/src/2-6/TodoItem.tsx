import { useState, type CSSProperties } from "react";

interface Props {
  id: string;
  title: string;
  done: boolean;
  onToggle: (id: string) => void;
}

export function TodoItem(props: Props) {
  const { id, title, done, onToggle } = props;

  const [sDone, updateDone] = useState(done);

  function toggleDone() {
    updateDone(prev => !prev);
    onToggle(id);
  }

  return (
    <section key={id} style={itemLayout}>
      <h3 style={sDone ? titleLine : undefined}>{title}</h3>
      <div>
        <button onClick={toggleDone}>{sDone ? "完了済み" : "未完了"}</button>
      </div>
    </section>
  )
}

const itemLayout: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  margin: "10px 100px"
};

const titleLine: CSSProperties = {
  textDecoration: "line-through",
};

import type { CSSProperties } from "react";

interface Props {
    name: string;
    title: string;
    intro: string;
}

export function ProfileCard(props: Props){
    const { name, title, intro } = props;
    

    return (
        <div style={card}>
            <h1>{name}</h1>
            <h2>{title}</h2>
            <p>{intro}</p>
        </div>
    )
}

const card: CSSProperties = {
  borderRadius: "8px",
  border: "1px solid #cbd5f5",
  padding: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
}
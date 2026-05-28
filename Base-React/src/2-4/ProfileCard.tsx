import type { CSSProperties } from "react";

interface Props {
  name: string;
  status: string;
  description: string;
}

export function ProfileCard(props: Props) {
  const { name, status, description } = props;
  return (
    <section style={card}>
      <h3>{name}</h3>
      <div style={statusCSS}>{status}</div>
      <p>{description}</p>
    </section>
  )
}

const card: CSSProperties = {
  border: "1px solid black",
  borderRadius: "5px",
  padding: "20px",
  margin: "30px",
};

const statusCSS: CSSProperties = {
  color: "grey",
};

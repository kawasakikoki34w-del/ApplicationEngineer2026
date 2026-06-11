import type { CSSProperties } from "react"

interface Props {
  properties: Properties
}

interface Properties {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
  owner: {
    login: string;
  }
}

export default function RepositoryDetail(props: Props) {
  const { id, name, description, language, stars, owner } = props.properties

  return (
    <div id={id} style={card}>
      <h3>{name}{" of "}{owner.login}</h3>
      <p>{description}</p>
      <div style={metadata}>
        <span style={languageBadgeBase}>{language}</span>
        <span style={starCount}>スター：{stars}</span>
      </div>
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
};

const metadata: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const languageBadgeBase: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  fontSize: "14px",
  fontWeight: 600,
  borderRadius: "9999px",
  padding: "4px 12px",
};

const languageBadgeByName: Record<string, CSSProperties> = {
  TypeScript: {
    backgroundColor: "#1d4ed8",
    color: "#eff6ff",
  },
  JavaScript: {
    backgroundColor: "#facc15",
    color: "#422006",
  },
  Python: {
    backgroundColor: "#16a34a",
    color: "#ecfdf5",
  },
  Go: {
    backgroundColor: "#0ea5e9",
    color: "#f0f9ff",
  },
  Rust: {
    backgroundColor: "#78350f",
    color: "#fef3c7",
  },
};

const starCount: CSSProperties = {
  fontWeight: 600,
  color: "#4b5563",
};
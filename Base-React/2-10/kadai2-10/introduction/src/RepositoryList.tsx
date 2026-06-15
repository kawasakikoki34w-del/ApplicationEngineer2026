import { use } from "react";
import type { Repository } from "./api";
type Props = {
    selectedLanguage: string | undefined;
    promise: Promise<Repository[]>;
};
export function RepositoryList({ selectedLanguage, promise }: Props) {
    const repositories = use(promise);
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, margin: 0, textAlign: "left" }}>
            {repositories.map((repo) => (
                <div key={repo.name} style={{ border: "1px solid", borderRadius: 8, padding: 24, display: "flex", flexDirection: "column", backgroundColor: "white" }}>
                    <h3 style={{ textAlign: "center", marginTop: 0, marginBottom: 20 }}>
                        {repo.name}
                    </h3>
                    <p style={{ textAlign: "center", fontSize: 14, flexGrow: 1, marginBottom: 30 }}>
                        {repo.description}
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ backgroundColor: "#0088ff", color: "white", padding: "4px 16px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>
                            {repo.language || selectedLanguage}
                        </span>
                        <span style={{ fontSize: 14 }}>
                            スター：{repo.stars}
                        </span>
                    </div>
                </div>

            ))}
        </div>
    )
}
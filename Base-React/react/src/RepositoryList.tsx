import type { CSSProperties } from "react";
import { RepositoryCard } from "./RepositoryCard";

interface TrendingRepository {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
}

const trendingRepositories: TrendingRepository[] = [
  {
    id: "repo-001",
    name: "openai/mitra",
    description: "AI エージェントを構築するための TypeScript 向け SDK です。",
    language: "TypeScript",
    stars: 12840,
  },
  {
    id: "repo-002",
    name: "vercel/next.js",
    description:
      "React アプリケーションのためのフルスタック Web フレームワークです。",
    language: "JavaScript",
    stars: 124000,
  },
  {
    id: "repo-003",
    name: "prisma/prisma",
    description: "型安全な ORM。データベースアクセスをシンプルに表現できます。",
    language: "TypeScript",
    stars: 43000,
  },
];

export function RepositoryList() {
  return (
    <div style={layout}>
      {trendingRepositories.map((repository) => (
        <RepositoryCard
          key={repository.id}
          name={repository.name}
          description={repository.description}
          language={repository.language}
          stars={repository.stars}
        />
      ))}
    </div>
  );
}


const layout: CSSProperties = {
  padding: "24px 0",
  display: "grid",
  gap: "16px",
  gridTemplateColumns: "1fr 1fr 1fr",
}
import type { CSSProperties } from "react";
import { use } from "react"
import { Link } from "react-router-dom";
import { RepositoryCard } from "./RepositoryCard";
import { GithubAPI } from "./tools/api";
import type { Repository } from "./tools/api";

export interface TrendingRepository {
  id: string;
  name: string;
  description: string;
  language: string;
  stars: number;
}

interface Props {
  language: string | undefined
}

const promiseCache = new Map<string, Promise<Repository[]>>()

function getPromise(language: string | undefined): Promise<Repository[]> {
  if (!language) return Promise.resolve([])
  if (!promiseCache.has(language)) {
    promiseCache.set(language, GithubAPI(language))
  }
  return promiseCache.get(language)!
}

export function RepositoryList(props: Props) {
  const { language } = props
  const trendingRepositories = use(getPromise(language))
  return (
    <div style={layout}>
      {trendingRepositories.map((repository) => (
        <Link to={`/repositories/${repository.owner}/${repository.name}`}>
          <RepositoryCard
            key={repository.id}
            name={repository.name}
            description={repository.description}
            language={repository.language}
            stars={repository.stars}
          />
        </Link>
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
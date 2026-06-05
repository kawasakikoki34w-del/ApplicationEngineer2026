import { cache, Suspense, use, useMemo, type CSSProperties } from "react";
import { fetchTrendingRepositories, type Repository } from "./api";
import { Link } from "react-router-dom";
import { badgeCSS, cardCSS } from "./commonCSS";

function RepositoryCard(props: {repository: Repository}) {
  const { repository } = props;

  return (
    <div style={cardCSS}>
      <h3>{repository.name}</h3>
      <div>
        <span style={badgeCSS}>{repository.language}</span>
        <span style={badgeCSS}>{repository.stars} stars</span>
      </div>
      <p>{repository.description}</p>
    </div>
  );
}

function RepositoryListComponent(props: {repositoriesPromise: Promise<Repository[]>}) {
  const { repositoriesPromise } = props;
  const repositories = use(repositoriesPromise);
  return repositories.map((item) => (
    <Link to={`/repositories/${item.owner}/${item.name}`} style={noDecoration}>
      <RepositoryCard repository={item} />
    </Link>
  ));
}

const noDecoration: CSSProperties = {
  color: "inherit",
  textDecoration: "none",
};

const loadRepositories = cache(async (language: string) => await fetchTrendingRepositories(language));

export function RepositoryList(props: {language: string}) {
  const { language } = props;

  const repositoriesPromise = useMemo(() => loadRepositories(language), [language]);

  return <div>
    <Suspense fallback={<p>Loading...</p>}>
      <RepositoryListComponent repositoriesPromise={repositoriesPromise} />
    </Suspense>
  </div>;
}
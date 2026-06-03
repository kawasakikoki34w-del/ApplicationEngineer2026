import { cache, Suspense, use, useMemo, type CSSProperties } from "react";
import { fetchTrendingRepositories, type Repository } from "./api";
import { Link } from "react-router-dom";

function RepositoryCard(props: {repository: Repository}) {
  const { repository } = props;

  return (
    <div style={card}>
      <h3>{repository.name}</h3>
      <div>
        <span style={badge}>{repository.language}</span>
        <span style={badge}>{repository.stars} stars</span>
      </div>
      <p>{repository.description}</p>
    </div>
  );
}

const card: CSSProperties = {
  padding: "20px",
  margin: "20px",
  borderRadius: "10px",
  border: "1px solid grey",
};

const badge: CSSProperties = {
  display: "inline-block",
  margin: "10px",
  padding: "5px 15px",
  color: "black",
  backgroundColor: "lightgrey",
  borderRadius: "10000px",
};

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
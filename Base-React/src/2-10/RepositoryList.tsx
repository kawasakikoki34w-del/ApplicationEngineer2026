import { cache, Suspense, use, useEffect, useMemo } from "react";
import { fetchTrendingRepositories, type Repository } from "./api";

function RepositoryCard(props: {repository: Repository}) {
  const { repository } = props;

  return (
    <div>
      <h3>{repository.name}</h3>
      <div>
        <span>{repository.language}</span>
        <span>stars {repository.stars}</span>
      </div>
      <p>{repository.description}</p>
    </div>
  );
}

function RepositoryListComponent(props: {repositoriesPromise: Promise<Repository[]>}) {
  const { repositoriesPromise } = props;
  const repositories = use(repositoriesPromise);
  return repositories.map((item) => (
    <RepositoryCard repository={item} />
  ));
}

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
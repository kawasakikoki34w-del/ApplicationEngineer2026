import { cache, Suspense, use, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchRepositoryDetail, type Repository } from "./api";
import { badgeCSS, cardCSS } from "./commonCSS";

function RepositoryDetailComponent(props: {repositoryPromise: Promise<Repository>}) {
  const { repositoryPromise } = props;
  const repository = use(repositoryPromise);
  return <div style={cardCSS}>
    <h2>{repository.name}</h2>
    <div>
      <span style={badgeCSS}>{repository.language}</span>
      <span style={badgeCSS}>{repository.stars}</span>
    </div>
    <p>{repository.owner}</p>
    <p>{repository.description}</p>
  </div>
}

const loadRepository = cache(async (owner: string, name: string) => await fetchRepositoryDetail(owner, name));

export function RepositoryDetailPage() {
  const { owner, name } = useParams();

  if (!owner) {
    throw new Error("owner is undefined");
  }
  if (!name) {
    throw new Error("name is undefined");
  }

  const repositoryPromise = useMemo(() => loadRepository(owner, name), [owner, name]);

  return <div>
    <div>
      <Link to={"/exercise2-10"}>一覧ページへ戻る</Link>
    </div>
    <Suspense fallback={<p>Loading...</p>}>
      <RepositoryDetailComponent repositoryPromise={repositoryPromise} />
    </Suspense>
  </div>;
}

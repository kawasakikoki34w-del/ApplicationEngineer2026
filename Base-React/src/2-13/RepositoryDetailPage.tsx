import { useParams } from "react-router-dom";

export function RepositoryDetailPage() {
  const { owner, name } = useParams();

  if (!owner) {
    throw new Error("owner is undefined");
  }
  if (!name) {
    throw new Error("name is undefined");
  }

  return <div>
    <p>{owner}</p>
    <p>{name}</p>
  </div>;
}
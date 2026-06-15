import { use } from "react";
import { fetchTrendingRepositories, type Repository } from "./api";
type Props = {
    selectedLanguage: string | undefined;
};
export function RepositoryList({ selectedLanguage }: Props) {
    let repositoryPromise: Promise<Repository[]>;
    if (!selectedLanguage) {
        repositoryPromise = Promise.resolve([]);
    }
    else {
        repositoryPromise = fetchTrendingRepositories(selectedLanguage);
    }
    return (
        <div>
        </div>
    )
}
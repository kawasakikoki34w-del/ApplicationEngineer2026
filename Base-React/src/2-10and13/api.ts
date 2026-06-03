import axios from "axios";

function getToken(): string {
  const token = import.meta.env.VITE_GITHUB_TOKEN;

  if (!token) {
  throw new Error("環境変数 VITE_GITHUB_TOKEN が設定されていません。");
  }
  
  return token;
}

export interface Repository {
  name: string;
  description: string;
  language: string;
  stars: number;
  owner: string;
}

export async function fetchTrendingRepositories(language: string, perPage: number = 30): Promise<Repository[]> {
  const token = getToken();

  const response = await axios.get(
    "https://api.github.com/search/repositories",
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2026-03-10",
      },
      params: {
        q: `language:${language}`,
        sort: 'stars',
        per_page: perPage,
      },
      timeout: 5000,
    },
  );

  return response.data.items.map((item: any) => ({
    name: item.name,
    description: item.description,
    language: item.language,
    stars: item.stargazers_count,
    owner: item.owner.login,
  }));
}

// Mock
// export async function fetchTrendingRepositories(language: string, perPage: number = 30): Promise<Repository[]> {
//   await new Promise(resolve => setTimeout(resolve, 10));

//   return [
//     {
//       name: "repo1",
//       description: "mock repository 1",
//       language: language,
//       stars: 100000,
//     },
//     {
//       name: "repo2",
//       description: "mock repository 2",
//       language: language,
//       stars: 1,
//     },
//   ];
// }

export async function fetchRepositoryDetail(owner: string, name: string): Promise<Repository> {
  const token = getToken();

  const response = await axios.get(
    `https://api.github.com/repos/${owner}/${name}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2026-03-10",
      },

    }
  );

  const item = response.data;

  return {
    name: item.name,
    description: item.description,
    language: item.language,
    stars: item.stargazers_count,
    owner: item.owner.login,
  };
}
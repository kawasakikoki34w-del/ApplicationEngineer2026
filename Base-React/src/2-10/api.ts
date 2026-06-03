import axios from "axios";

export interface Repository {
  name: string;
  description: string;
  language: string;
  stars: number;
}

export async function fetchTrendingRepositories(language: string, perPage: number = 30): Promise<Repository> {
  const response = await axios.get(
    "https://api.github.com/search/repositories",
    {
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
  }));
}
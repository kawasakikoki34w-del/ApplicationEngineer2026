export interface Repository {
  id: string,
  name: string;
  description: string;
  language: string;
  stars: number;
  owner: {
    login:string;
  }
}

interface GithubAPIResponse {
  id: string,
  name: string,
  description: string,
  language: string,
  stargazers_count: number,
  owner: {
    login: string
  }
}

export const GithubAPI = async (lang: string): Promise<Repository[]> => {
  if (lang === "") return []
  try {
    const url = new URL("https://api.github.com/search/repositories")
    url.searchParams.append("q", `language:${lang}`)
    url.searchParams.append("sort", "stars")
    url.searchParams.append("order", "desc")
    const response = await fetch(url, {
      headers: {
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2026-03-10"
      }
    })
    const data = await response.json()
    const items = data.items
    const result: Repository[] = items.map((item: GithubAPIResponse) => {
      return {
        id: item.id,
        name: item.name,
        description: item.description,
        language: item.language,
        stars: item.stargazers_count,
        owner: item.owner.login
      }
    })

    return result
  } catch (e) {
    console.log(e)
    return []
  }
}

export async function fetchRepositoryDetail(
  owner: string,
  name: string
): Promise<Repository> {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${name}`
  );

  const item = await response.json();

  return {
    id:item.id,
    name: item.name,
    description: item.description,
    language: item.language,
    stars: item.stargazers_count,
    owner: {
      login: item.owner.login as string,
    },
  };
}
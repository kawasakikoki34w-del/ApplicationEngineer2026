import axios from "axios";
export interface Repository {
    name: string;
    description: string;
    language: string;
    stars: number;
};
export const fetchTrendingRepositories = async (language: string): Promise<Repository[]> => {
    try {
        const url = `https://api.github.com/search/repositories?q=language:${language}&sort=stars`;
        const response = await axios.get(url);
        const repositories = response.data.items.map((item: any) => {
            return {
                name: item.name,
                description: item.description,
                language: item.language,
                stars: item.stargazers_count,
            };
        });
        return repositories;
    }
    catch (error) {
        console.error(error);
        return [];
    }
}
from typing import Any

import requests

def fetch_trending_repositories(language: str, per_page: int = 30) -> list[dict[str, Any]]:
    response = requests.get(
        url="https://api.github.com/search/repositories",
        headers={
            'X-GitHub-Api-Version': '2026-03-10',
        },
        params={
            "q": f"language:{language}",
            "sort": "stars",
            "per_page": per_page,
        },
        timeout=5,
    )

    response.raise_for_status()

    return response.json()["items"]

data = fetch_trending_repositories("Python")
print(len(data))
print(data[0])

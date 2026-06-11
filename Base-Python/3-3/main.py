# /// script
# requires-python = ">=3.10"
# dependencies = ["requests"]
# ///

from typing import Any
import json

import requests


def fetch_trending_repositories(language: str, *, per_page: int = 30) -> list[dict[str, Any]]:
    """GitHub Search API を使って人気リポジトリ情報を取得する。"""
    payload = {
      "q":"language:"+language,
      "sort":"stars",
      "per_page":per_page
    }
    response = requests.get("https://api.github.com/search/repositories",params=payload)
    response.raise_for_status()
    data = response.json()

    return data["items"]


data = fetch_trending_repositories("Python")
print(len(data))
print(data[0])
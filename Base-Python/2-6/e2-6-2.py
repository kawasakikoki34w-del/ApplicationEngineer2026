from typing import Callable

def group_by[T, K](items: list[T], key: Callable[[T], K]) -> dict[K, list[T]]:
    ret: dict[K, list[T]] = {}

    for item in items:
        k = key(item)
        if k in ret.keys():
            ret[k].append(item)
        else:
            ret[k] = [item]

    return ret

def group_by_initial(items: list[str]) -> dict[str, list[str]]:
    if any(len(item) == 0 for item in items):
        raise ValueError("found empty string in items")
    return group_by(items, lambda s: s[0])

print(group_by_initial(["apple", "ant", "banana", "Berry"]))
print(group_by_initial(["apple", "banana", "boolean", ""]))
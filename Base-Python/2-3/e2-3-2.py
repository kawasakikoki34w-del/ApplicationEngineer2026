import random


def bubble_sort(values: list[int]) -> list[int]:
    res = values[:]
    if len(res) <= 1:
        return res
    
    for i in range(len(res) - 1):
        for j in range(i + 1, len(res)):
            if res[i] > res[j]:
                res[i], res[j] = res[j], res[i]

    return res

def quick_sort(values: list[int]) -> list[int]:
    if len(values) <= 1:
        return values[:]
    
    pivot = random.choice(values)

    start = quick_sort([value for value in values if value < pivot])
    mid = quick_sort([value for value in values if value == pivot])
    end = quick_sort([value for value in values if value > pivot])
    
    return [*start, *mid, *end]


values = [9, 1, 5, 4, 2]
print(bubble_sort(values))
print(quick_sort(values))
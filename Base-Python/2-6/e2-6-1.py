def average(numbers: list[int]) -> float | None:
    if len(numbers) == 0:
        return None
    return sum(numbers) / len(numbers)

print(average([1, 5, 2, 3]))
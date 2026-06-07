def factorial(n: int) -> int | None:
    if n < 0:
        return None
    if n <= 1:
        return 1
    return factorial(n - 1) * n

print(factorial(6))
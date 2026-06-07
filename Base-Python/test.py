class A:
    def __init__(self, num: int) -> None:
        self.num = num

    @classmethod
    def from_sum(cls, numbers: list[int]) :
        return cls(sum(numbers))
    
    @classmethod
    def from_sum_safe(cls, numbers: list[int], *args, **kwargs):
        return cls(sum(numbers), *args, **kwargs)


class B(A):
    def __init__(self, num: int, message: str) -> None:
        super().__init__(num)
        self.message = message


# messageが指定されずエラー
# instance = B.from_sum([1, 2, 3])

instance_safe = B.from_sum_safe([1, 2, 3], message="hello")
print(instance_safe.message)
## 課題１
def average(numbers: list[int]) -> int | None:
  if not numbers:
    return None
  return sum(numbers) / len(numbers)

print(average([2, 4, 6]))
print(average([]))

##課題２

def group_by_initial(words: list[str]) -> dict[str, list[str]]:
  dic:dict[str,list[str]] = {}
  for word in words:
    pref = word[0]
    if not pref in dic:
      dic[pref] = []
    dic[pref].append(word)
  return dic

words = ["apple", "ant", "banana", "Berry"]
print(group_by_initial(words))
# {'a': ['apple', 'ant'], 'b': ['banana'], 'B': ['Berry']}

## 課題３
def factorial(n: int) -> int | None :
  if n < 0:
    return None
  ans = 1
  for i in range(1,n+1):
    ans *= i
  return ans

print(factorial(5))
print(factorial(-1))
# 120
# None
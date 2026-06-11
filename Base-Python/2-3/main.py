## 課題１
numbers = [3, 7, 11, 2]
ans = 0
for item in numbers:
  ans += item
print(ans)

## 課題２
values = [9, 1, 5, 4, 2] 
for i in range(len(values)):
  for j in range(i,len(values)):
    if values[j] < values[i]:
      values[i], values[j] = values[j],values[i]

sorted_values = values
print(sorted_values)

## 課題３
for n in range(1,31):
  a = ""
  if n % 3 == 0:
    a += "Fizz"
  if n % 5 == 0:
    a += "Buzz"
  if a == "":
    a = str(n)
  print(a)
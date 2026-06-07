for i in range(1, 30 + 1):
    fizz = (i % 3 == 0)
    buzz = (i % 5 == 0)
    
    if fizz and (not buzz):
        print("Fizz")
        continue
    if (not fizz) and buzz:
        print("Buzz")
        continue
    if fizz and buzz:
        print("FizzBuzz")
        continue
    print(i)
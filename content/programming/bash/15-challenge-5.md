---
tags:
  - Bash/Challenge-5
Description: "Loop from 1 to 20 and use the remainder operator to label each number as even or odd."
Time: 2026-11-06
---

# Challenge 5 · Even and odd numbers

- Concepts tested: Numerical C-style for loops (for ((...))), if statements inside loops.

- Task: Write a script that loops from 1 to 20:

1. If the number is even, print "[Number] is even"

2. If the number is odd, print "[Number] is odd"


#### breakdown the code
1. C-Style for Loop (for ((i=1; i<=20; i++)); do):

- i=1: Initializes our counter variable i at 1.

- i<=20: The condition; the loop keeps running as long as i is less than or equal to 20.

- i++: Increments i by 1 after each iteration.

2. The Modulo Operator (((i % 2))):

- The % operator gives the remainder of division. Dividing any even number by 2 leaves a remainder of 0, while dividing an odd number leaves a remainder of 1.

3. Numerical Equality Test (-eq 0):

- -eq is used inside arithmetic/numeric tests to check if two numbers are equal. If the remainder is 0, it prints that the number is even; otherwise, it goes to the else block and prints that it is odd.



### My script

```bash
#!/usr/bin/env bash

for ((i=1; i<=20; i++)); do
if [ $((i % 2)) -eq 0 ]; then
    echo "$i is even"
  else
    echo "$i is odd"
  fi
done
```

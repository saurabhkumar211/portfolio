---
tags:
  - Bash/Challenge-1
Description: "Prompt for a name and birth year, then print a greeting with an estimated age."
Time: 2026-11-06
---

# Challenge 1 · Greeting and age calculator

- Concepts tested: Variables, User Input (read), and basic echo.
- Task: Write a script that:

1. Prompts the user to enter their name and stores it in a variable.

2. Prompts the user to enter their birth year.

3. Calculates their approximate age (assuming the current year is 2026).

4. Prints a friendly message like: "Hello [Name], you are approximately [Age] years old!"


#### breakdown The code 

1. Shebang (#!/usr/bin/env bash): This is the correct, portable way to declare your script interpreter.

2. read -r -p: Using -p to prompt the user directly on the same line and -r to prevent backslashes from acting as escape characters are both best practices in Bash.

3. Arithmetic Expansion ($((...))): This is the correct native syntax in Bash to perform math calculations (subtracting the birth year from 2026).

4. Variable Interpolation ($Name, $age): Double quotes correctly allow Bash to substitute the variables inside the string.



### My script

```bash
#!/usr/bin/env bash
read -r -p  "Enter your Name:" Name
read -r -p "Enter your Birth Year:" Year

current_year=2026
age=$((current_year - Year))
echo "Hello $Name, you are approximately $age year old!"
```

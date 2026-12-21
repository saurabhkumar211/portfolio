---
tags:
  - Bash/Challenge-8
Description: "Build a repeating menu that displays the time or working directory until the user chooses to exit."
Time: 2026-11-06
---

# Challenge 8 · Interactive menu

Concepts tested: while loops, case statements, and user input prompts.

The Task:
Write a script that runs an interactive menu loop:

Display a simple menu with options:

1) Show current date and time

2) Show current working directory

3) Exit

Read the user's choice using read.

Use a case block to execute the corresponding command for choices 1 and 2, and break/exit the loop if choice 3 is selected.

#### Breakdown
while true; do:

This creates a loop that runs continuously. It will never stop on its own until it hits a break command.

read -r -p ... choice:

Prompts the user to type a number and saves whatever they type into a variable named choice.

case "$choice" in:

A case statement is like a cleaner version of multiple if/elif/else statements. It looks at the value of choice and matches it against patterns.

- 1) ... ;; runs if the user typed 1. The ;; means "end of this option block".

- 3) ... break ;; runs if the user typed 3. The break command kills the while loop and exits the script.

- *) acts as the catch-all (like an else statement) if the user types a random letter or wrong number.

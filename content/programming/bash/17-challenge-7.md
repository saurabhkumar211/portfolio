---
tags:
  - Bash/Challenge-7
Description: "Use command -v and an exit status to report whether a shell command is available."
Time: 2026-11-06
---

# Challenge 7 · Check command availability

- Concepts tested: Command availability checks, conditional branching, and special parameters ($?).

The Task:
- Write a script that checks if a specific command or utility exists on your system:

- Prompt the user to enter a command name (e.g., git, curl, or python3).

- Use command -v [name] or check its exit code ($?) to see if it is installed.

- If it exists, print a success message saying it's available. If it does not exist, print a warning message and exit gracefully.


#### Package installed or not checker 

read -r -p ...:

Asks the user for input directly in the terminal and saves whatever they type into the cmd variable.

command -v "$cmd":

This is a built-in shell tool that safely checks if a command exists. If it finds it, it returns a success status (0). If not, it returns a failure status.

&> /dev/null:

A clean-up trick! It redirects any error messages away from the terminal screen so your script output stays neat and readable.

if ... then ... else ... fi:

Handles the two outcomes: if the command was found (then), or if it wasn't found (else).


### My script

```bash
#!/usr/bin/env bash

read -r -p "Enter a package name: " cmd

if command -v "$cmd" &> /dev/null; then
  echo "package is already installed on system"
else
  echo "package is not 😭 installed: 💔💔💔"
  exit 1
fi
```

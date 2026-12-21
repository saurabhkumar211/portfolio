---
tags:
  - Bash/Challenge-2
Description: "Read a filename from a command-line argument or prompt for it when the argument is missing."
Time: 2026-11-06
---

# Challenge 2 · File argument or prompt

- Concepts tested: Command-line arguments ($1), Conditionals (if/else), and fallback user input (read). (This matches the exact pattern in your notebook notes!)

- Task: Write a script that checks for a filename passed as an argument ($1):

1. If an argument was provided, use it as the filename.

2. If no argument was provided, prompt the user using read to enter a filename.

3. Finally, use the file command (or check if it exists) to display information about that file.

#### breakdown The code
1. The Interpreter Declaration

```bash
#!/usr/bin/env bash
```

What it does: Tells the operating system to run the script using Bash, located dynamically via the system's env command.

2. The Argument Check & Fallback (if / else)

```bash
if [ -n "$1" ]; then
  filename="$1"
  echo "Using filename provided via argument: $filename"
else 
  read -r -p "No argument provided. Please enter a filename: " filename
fi
```

if [ -n "$1" ]; then: Checks if the first command-line argument ($1) is not empty (-n). (Note: The spaces inside [ ] are required!)

filename="$1": If an argument was provided, saves it into the filename variable.

else ... read ...: If no argument was passed, prompts the user interactively to type a filename using read.

fi: Closes this if block.

3. The File Verification & Execution (if / else)

```bash
if [ -e "$filename" ]; then
  echo "File Information"
  file "$filename"
else
  echo "Error: File '$filename' does not exist."
fi
```

if [ -e "$filename" ]; then: Checks if the file path stored in filename actually exists on disk (-e).

file "$filename": If it exists, runs the system utility file to inspect and print its file type.

else: If the file does not exist, prints a friendly error message.

fi: Closes the final if block.



### My script

```bash
#!/usr/bin/env bash
if [ -n "$1" ]; then
  filename="$1"
  echo "Using filename provied via argument: $filename"
else 
  read -r -p "No argument provied. please enter a filename" filename
fi

if [ -e "$filename" ]; then
  echo "File Information"
  file "$filename"
else
  echo "Error: File '$filename' does not exist."
fi
```

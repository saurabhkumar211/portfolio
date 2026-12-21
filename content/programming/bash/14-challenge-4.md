---
tags:
  - Bash/Challenge-4
Description: "Check whether a file exists before creating a backup with a .bak extension."
Time: 2026-11-06
---

# Challenge 4 · File checks and backups

- Concepts tested: Conditionals (if [ -f ... ]), operators.

- Task: Write a script that takes a filename as an argument:

1. Check if the file actually exists in the current directory.

2. If it exists, print a message saying "File found! Creating a backup..." and copy it to filename.bak.

3. If it does not exist, print an error message: "Error: File does not exist." and exit.


#### breakdown the code
1. Argument Validation ([ -z "$1" ]):

- The -z flag checks if the first argument is empty (meaning you didn't pass a filename). If it's empty, it prints an error and exits the script immediately using exit 1.

2. File Existence & Type Check ([ -f "$filename" ]):

- The -f flag verifies two things: that the file exists and that it is a regular file (not a directory).

3. Backing Up (cp):

- If the file is found, the cp command copies the original file to a new file with .bak appended to the end (e.g., notes.txt becomes notes.txt.bak).

4. Error Handling (else):

- If the file doesn't exist, it prints the error message you requested and exits gracefully.

5. Give this a try by creating a test file (like test.txt) and running your script against it




### My script

```bash
#!/usr/bin/env bash

if [ -z "$1" ]; then
  echo "Error: Please provide a filename as an argument"
  exit 1
fi

filename="$1"

if [ -f "$filename" ]; then
  echo "File found creating a backup..."
  cp "$filename" "${filename}.bak"
  echo "backup created successful: ${filename}.bak"
else
  echo "Error: file does not exist"
  exit 1
fi
```

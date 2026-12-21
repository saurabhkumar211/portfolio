---
tags:
  - Bash/Challenge-6
Description: "Validate two extension arguments and rename matching files in the current directory."
Time: 2026-11-06
---

# Challenge 6 · Rename files by extension

- Concepts tested: Positional arguments ($1, $2), for loops, and string manipulation/file renaming (mv).

- The Task:
Write a script that takes two file extensions as arguments (e.g., .txt and .md).

1. Check if both arguments were provided. If not, print an error and exit.

2. Loop through all files in the current directory matching the first extension ($1).

3. Rename each file to use the second extension ($2) instead, and print a confirmation message for each file changed.

#### breakdown the code
- Bash has built-in string cutting: ${file%$ext1} means "take the filename and chop off whatever matches ext1 from the right side".

- Once we have the clean base name, we just attach ext2 to the end of it ("${base_name}${ext2}"), and use mv to update it!



### My script

```bash
#!/usr/bin/env bash

if [ -z "$1" ] || [ -z "$2" ]; then
  echo "Error: Please provide two extensions. Eg: .txt .md"
  exit 1
fi

ext1="$1"
ext2="$2"

for file in *"$ext1"; do
  if [ -f "$file" ]; then
    base_name="${file%$ext1}"
    new_name="${base_name}${ext2}"

    mv "$file" "$new_name"
    echo "Renamed: $file -> $new_name"
  fi
done
```

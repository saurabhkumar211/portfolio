---
tags:
  - Bash/Challenge-3
Description: "Use a Bash loop to create five numbered text files and write a line to each one."
Time: 2026-11-06
---

# Challenge 3 · Batch file creator

- Concepts tested: for loops, variables, and file creation (touch).

Task: Write a script that uses a for loop to create 5 text files automatically.

- Name them note_1.txt, note_2.txt, note_3.txt, note_4.txt, and note_5.txt.

- Inside each file, write a line of text using echo (e.g., "This is file number X").

#### breakdown The code
1. for i in {1..5}; do:

- This creates a numerical sequence loop. The variable i will take on the values 1, 2, 3, 4, and 5 one by one through each iteration.

2. filename="note_${i}.txt":

This dynamically names each file using the loop number. When i is 1, it becomes note_1.txt; when i is 2, it becomes note_2.txt, and so on.

3. echo "This is file number $i" > "$filename":

The echo command generates the text string.

The redirection operator (>) creates the file if it doesn't exist (acting like touch), and writes the text inside of it. If the file already exists, >  will overwrite its contents.

4. done:

Marks the end of the for loop block.




### My script

```bash
#!/usr/bin/env bash

for i in {1..5}; do
  filename="note_${i}.txt"

  echo "This is file number $i" > "$filename"

  echo "Created: $filename"

done
```

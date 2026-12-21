---
tags:
  - Bash/Chapter-1
Description: "Navigate directories, search files with grep and combine shell commands using pipes and redirection."
Time: 2026-10-31
---

# Chapter 1 · The shell, commands, and pipelines

### 1.1 Basic
- Terminal work as a **REPL:** = Read Eval Print Loop
    - **Read:** Takes the input (e.g., `echo hi`)
    - **Eval (Evaluate):** Understands what you gave it
    - **Print:** Shows the output/value
```bash
echo hiI
```
Anatomy of syntax
- `echo` = Print command.
- `filename` = Value / target.

### 1.2 Simple command for Daily usage
- ls = list 
- ls -la = list all include hiden file 
- pwd = it print the current working directory 
- mkdir = make directory
- alias = create alias the command 
	- eg: alias =>  rm = 'rm -i'
		- check alias => alias rm 
- cd = back to directory 



>Tips
> Control + L => clear history shoutcut


### 2. Searching and Pattern Matching (`grep` & Redirection)
- **`cat file.txt`**: Prints the full content of a file.
    
- **`grep`**: Searches for specific patterns/keywords inside files.
    
    - `grep '^dave'` matches lines **starting with** "dave".
        
    - `grep 'dave$'` matches lines **ending with** "dave".
        
    - `grep -i 'dave' file.txt` performs a **case-insensitive** search.
        
    - `grep -o '^d.' file.txt` matches lines starting with 'd' followed by any single character.
        
- **Redirection Operators:**
    
    - `>`: **Overwrite** output to a file (e.g., `echo "hello" > file.txt`).
        
    - `>>`: **Append** output to the end of a file without overwriting.


### 3. Pipelines & Paging Files

- **Pipeline (`|`)**: Sends the output of one command as the input to another.
    
    - _Example:_ `cat file.txt | grep -i 'dave'`
        
- **Paging Files (`less` vs `more`)**:
    
    - `less`: Allows scrolling page-by-page through large files (e.g., `less /usr/share/dict/words`). `less` is generally preferred over `more` because it offers better navigation.
        
- **`man` (Manual)**: Displays documentation/help for commands. Works for both internal and external commands.
    
- **`which`**: Shows the full path location of a command/program.
    
- **`type`**: Shows whether a command is a shell builtin, alias, or external file.
    
- **`compgen -b`**: Prints all shell builtin commands.

### 4. File Information & Variables

- **`file`**: Determines the file type.
    
    - _Example:_ `file Songs.txt` might output `ASCII text`.

- **Variables (`$`)**: Used to store and reference values.

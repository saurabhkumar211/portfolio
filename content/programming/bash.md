---
tags:
  - Bash
Description: "Practice Bash commands, variables, pipelines and file permissions, then build a directory report."
Time: 2026-12-21
---

# Bash

## Shell basics and navigation

### Challenge 1 · Show the current directory

Print the absolute path of the working directory.

Example

```bash
#!/usr/bin/env bash
pwd
```

### Challenge 2 · List hidden files

List all files in the current directory, including hidden files, in order of modification time.

## Variables, quoting, and input

### Challenge 1 · Preserve a name

Read a full name and print a greeting without losing spaces or backslashes.

### Challenge 2 · Set a default

Use a default output directory when the caller supplies no path.

## Arguments and exit codes

### Challenge 1 · Check the arguments

Accept exactly two filenames. Print a usage message to standard error if either is missing.

### Challenge 2 · Report success

Return a different exit status for identical files, different files, and unreadable input.

## Conditions and pattern matching

### Challenge 1 · Classify a path

Tell the user whether a path points to a file, directory, symbolic link, or missing entry.

### Challenge 2 · Choose a format

Use `case` to recognize JSON, CSV, and text files by extension.

## Loops and arrays

### Challenge 1 · Print a numbered list

Store tasks in an array and print each task with its position.

### Challenge 2 · Count nonempty lines

Read a file line by line and count the lines containing more than whitespace.

## Pipes and redirection

### Challenge 1 · Separate output streams

Capture a command’s normal output and error messages in separate files.

### Challenge 2 · Summarize a list

Build a pipeline that counts repeated words and lists the most frequent first.

## Text processing and regular expressions

### Challenge 1 · Filter a report

Extract lines beginning with a date and containing the word `ERROR` from a sample log.

### Challenge 2 · Calculate totals

Use `awk` to total quantities by item in a tab-separated inventory.

## Functions and reusable scripts

### Challenge 1 · Format a message

Write a function that accepts a label and message and prints both with a timestamp.

### Challenge 2 · Share a function

Move the function into a separate file and reuse it from two scripts.

## Files, directories, and permissions

### Challenge 1 · Find large files

List files above a configurable size in a sample directory, including paths with spaces.

### Challenge 2 · Compare permissions

Report which files in a test directory are readable, writable, or executable by the current user.

## Processes and job control

### Challenge 1 · Wait for a task

Run a background task and report its exit status when it finishes.

### Challenge 2 · Limit concurrency

Process a list of input files with at most three workers at once.

## Error handling and debugging

### Challenge 1 · Handle a failed pipeline

Detect a failure in the middle of a pipeline and report which step failed.

### Challenge 2 · Clean up on exit

Create a temporary working directory and use a trap to clean it up on exit.

## Project · Directory report

### Challenge 1 · Build a command-line report

Accept a directory and print file counts, total size, and the five largest files.

### Challenge 2 · Test edge cases

Check the report against empty directories, unreadable entries, and paths containing spaces.

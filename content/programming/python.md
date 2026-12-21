---
tags:
  - Python
Description: "Practice Python data structures, functions, file handling and tests while building a command-line expense tracker."
Time: 2026-12-21
---

# Python

## Variables, types, and input

### Challenge 1 · Convert minutes

Convert 135 minutes into hours and remaining minutes.

Example

```python
minutes = 135
hours, remainder = divmod(minutes, 60)
print(f"{hours} h {remainder} min")
```

### Challenge 2 · Read a duration

Ask for a duration in minutes and reject negative or nonnumeric input.

## Strings and formatting

### Challenge 1 · Clean a title

Trim extra spaces and convert a sentence into a lowercase filename with hyphens.

### Challenge 2 · Format a receipt

Print product names, quantities, and prices in aligned columns.

## Conditions and loops

### Challenge 1 · Categorize scores

Group scores into ranges and reject values outside 0 to 100.

### Challenge 2 · Find a streak

Find the longest sequence of consecutive positive numbers in a list.

## Lists, tuples, sets, and dictionaries

### Challenge 1 · Remove duplicates

Keep the first occurrence of each item while preserving its original position.

### Challenge 2 · Count words

Return a dictionary of word frequencies, ignoring case and punctuation.

## Functions and comprehensions

### Challenge 1 · Calculate an average

Write a function that ignores missing values and handles an empty collection.

### Challenge 2 · Transform a list

Use a comprehension to extract the names of available products below a price limit.

## Files, paths, CSV, and JSON

### Challenge 1 · Convert a dataset

Read a CSV file with headers and save the rows as a JSON array.

### Challenge 2 · Inventory a directory

Use `pathlib` to group files by extension and calculate the total size of each group.

## Exceptions and context managers

### Challenge 1 · Handle malformed input

Load a JSON settings file and distinguish a missing file from invalid JSON.

### Challenge 2 · Measure elapsed time

Create a context manager that reports elapsed time even when a task fails.

## Classes and data models

### Challenge 1 · Model a library

Create a book class with checkout and return methods that prevent invalid state changes.

### Challenge 2 · Sort records

Represent books with a dataclass and sort them by publication year and title.

## Iterators and generators

### Challenge 1 · Stream a large file

Yield nonempty lines from a file without reading the entire file into memory.

### Challenge 2 · Create batches

Write a generator that groups items into fixed-size batches and preserves the final partial batch.

## Modules, packages, and type hints

### Challenge 1 · Create a package

Split file reading, validation, and reporting into importable modules.

### Challenge 2 · Document data types

Annotate the public functions and use a typed record for report entries.

## Testing and asynchronous tasks

### Challenge 1 · Test a parser

Write unit tests for valid, empty, and malformed input.

### Challenge 2 · Coordinate tasks

Run simulated tasks with `asyncio` and collect results in input order.

## Project · Expense tracker

### Challenge 1 · Build a command-line tool

Use `argparse` to add expenses and list records from a local file.

### Challenge 2 · Summarize spending

Group expenses by month and category, then export a CSV summary.

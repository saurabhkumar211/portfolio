---
tags:
  - Rust
Description: "Explore ownership, borrowing, error handling and concurrency in Rust, then build a text analysis tool."
Time: 2026-12-21
---

# Rust

## Cargo, variables, and types

### Challenge 1 · Print a total

Create a Cargo project that multiplies an item price by a quantity and prints the result.

Example

```rust
fn main() {
    let price: u32 = 25;
    let quantity = 3;
    println!("Total: {}", price * quantity);
}
```

### Challenge 2 · Explore mutability

Compare updating a mutable binding with shadowing an immutable binding.

## Functions and control flow

### Challenge 1 · Convert a temperature

Write a function that converts a Celsius value to Fahrenheit.

### Challenge 2 · Find the first match

Loop through a list and stop at the first value above a threshold.

## Ownership and moves

### Challenge 1 · Trace ownership

Pass a `String` into a function, return it, and explain when the caller can use it again.

### Challenge 2 · Compare copies and clones

Compare assigning an integer with assigning a string and explicitly cloning a string.

## Borrowing, references, and slices

### Challenge 1 · Borrow a string

Return the first word of a borrowed string without allocating a new string.

### Challenge 2 · Edit a slice

Write a function that reverses a mutable slice in place.

## Structs, enums, and pattern matching

### Challenge 1 · Describe a shape

Define a shape enum with rectangle and circle variants and calculate each area using `match`.

### Challenge 2 · Add methods

Implement a constructor and a display method for a measurement struct.

## Collections and UTF-8 strings

### Challenge 1 · Group records

Use a `HashMap` to group names by their first character.

### Challenge 2 · Clean a list

Remove duplicate entries from a vector while retaining the initial order.

## Option, Result, and error propagation

### Challenge 1 · Handle missing values

Find the largest value in a slice and return `None` for an empty slice.

### Challenge 2 · Propagate errors

Parse a list of numeric strings and return the first parsing error using the `?` operator.

## Generics, traits, and lifetimes

### Challenge 1 · Define shared behavior

Create a summary trait and implement it for two record types.

### Challenge 2 · Return a borrowed result

Return the longer of two string slices and describe how its lifetime relates to the inputs.

## Iterators and closures

### Challenge 1 · Transform a collection

Filter a list of prices, apply a discount, and collect the results.

### Challenge 2 · Aggregate results

Use `fold` to compute a count and total in one pass.

## Modules, files, and testing

### Challenge 1 · Split a crate

Move a text parser into a library module and call it from a binary.

### Challenge 2 · Test file handling

Write tests covering a valid file, an empty file, and a path that does not exist.

## Smart pointers and concurrency

### Challenge 1 · Share state

Use `Arc` and `Mutex` to share a counter across worker threads.

### Challenge 2 · Send results

Send worker results through a channel and join every thread before exiting.

## Project · Text statistics tool

### Challenge 1 · Build a command-line tool

Read a filename from the command line and count lines, words, and Unicode characters.

### Challenge 2 · Process several files

Report totals for multiple files and show a separate error for each file that could not be read.

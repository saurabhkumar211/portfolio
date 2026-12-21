---
tags:
  - Go
Description: "Practice Go with slices, interfaces, error handling and goroutines, then build an HTTP reporting service."
Time: 2026-12-21
---

# Go

## Packages, variables, and types

### Challenge 1 · Print a greeting

Create a main package and print a greeting using a local variable.

Example

```go
package main

import "fmt"

func main() {
    name := "Sam"
    fmt.Println("Hello,", name)
}
```

### Challenge 2 · Convert units

Convert a distance from meters to kilometers and print the result to two decimal places.

## Control flow and loops

### Challenge 1 · Classify a number

Use a switch to label a number as negative, zero, or positive.

### Challenge 2 · Find a sum

Use a loop to sum all multiples of three within a given range.

## Arrays and slices

### Challenge 1 · Filter readings

Build a new slice containing only readings within a specified range.

### Challenge 2 · Inspect shared storage

Modify a subslice, observe the original slice, then repeat the exercise with a copy.

## Maps, strings, and runes

### Challenge 1 · Count characters

Count occurrences of each rune in a string containing several languages.

### Challenge 2 · Build a word index

Map each word in a document to the line numbers where it appears.

## Functions and error handling

### Challenge 1 · Return multiple values

Return the minimum and maximum of a slice, with an error for empty input.

### Challenge 2 · Preserve error context

Wrap a parsing error with the line number and check the underlying error with `errors.Is`.

## Structs, pointers, and methods

### Challenge 1 · Model an inventory item

Define a struct with a name, quantity, and unit price in cents. Add a method for total value.

### Challenge 2 · Update stock

Use a pointer receiver to adjust stock and reject updates that would make the quantity negative.

## Interfaces and composition

### Challenge 1 · Format a report

Write a report to an `io.Writer` and verify the output using a buffer.

### Challenge 2 · Exchange implementations

Define a small storage interface and implement it with a map and a file.

## Files, JSON, and modules

### Challenge 1 · Read a file

Scan a local file line by line, check for read errors, and close the file with `defer`.

### Challenge 2 · Create a reusable package

Move JSON encoding and decoding into a package within a Go module.

## Goroutines and channels

### Challenge 1 · Coordinate workers

Distribute a slice of numbers across workers and collect their squares through a channel.

### Challenge 2 · Preserve the order

Return the results in input order even when workers finish at different times.

## Context and synchronization

### Challenge 1 · Cancel a task

Pass a context with a deadline to a worker and stop the worker when the deadline expires.

### Challenge 2 · Protect a counter

Compare a mutex-protected counter with a counter updated by a single goroutine.

## Testing and benchmarks

### Challenge 1 · Use table-driven tests

Cover normal, empty, and invalid inputs for a data parser.

### Challenge 2 · Measure performance

Benchmark two ways to assemble a report and compare their memory allocations.

## Project · Report service

### Challenge 1 · Serve a report

Use `net/http` to return a JSON summary of a local dataset.

### Challenge 2 · Test the handler

Use `httptest` to check the response status, content type, and body for valid and invalid requests.

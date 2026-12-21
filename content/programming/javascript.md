---
tags:
  - JavaScript
Description: "Explore JavaScript values, functions, DOM events and asynchronous requests, then build a reading list."
Time: 2026-12-21
---

# JavaScript

## Values, variables, and operators

### Challenge 1 · Calculate a total

Multiply the unit price in cents by the quantity and display the total with two decimal places.

Example

```javascript
const priceInCents = 250;
const quantity = 3;
const total = priceInCents * quantity;
console.log((total / 100).toFixed(2));
```

### Challenge 2 · Compare values

Compare a number with its string representation using loose and strict equality. Explain the results.

## Control flow and loops

### Challenge 1 · Choose a greeting

Return a greeting based on the hour and handle invalid values.

### Challenge 2 · Find a missing number

Find the first missing positive integer in an ordered sequence.

## Functions, scope, and closures

### Challenge 1 · Create a counter

Use a closure to create two counters that maintain independent state.

### Challenge 2 · Delay a callback

Build a debounce function that only calls its callback after input settles.

## Arrays and transformations

### Challenge 1 · Filter a catalog

Filter products by availability and return their names in alphabetical order.

### Challenge 2 · Group transactions

Use `reduce` to calculate totals for each category.

## Objects, maps, and sets

### Challenge 1 · Merge settings

Combine user preferences with defaults without modifying either object.

### Challenge 2 · Find shared interests

Compare two lists of interests and return each shared interest once.

## DOM updates and events

### Challenge 1 · Render a list

Create list elements from an array of names and display each name as plain text.

### Challenge 2 · Handle clicks

Use event delegation to mark an item complete when its button is clicked.

## Forms and browser storage

### Challenge 1 · Validate a form

Show an inline message for required fields and move focus to the first invalid field.

### Challenge 2 · Save preferences

Store a theme choice locally and restore it after a page reload.

## Promises and async functions

### Challenge 1 · Sequence tasks

Wait for a simulated data load before transforming the result.

### Challenge 2 · Handle partial failures

Use `Promise.allSettled` to display the results of several independent tasks.

## Fetch, JSON, and error handling

### Challenge 1 · Load a dataset

Read a local JSON file and display loading, success, empty, and error states.

### Challenge 2 · Cancel a request

Cancel a pending fetch when the user changes the selected dataset.

## Prototypes and classes

### Challenge 1 · Model a playlist

Create a playlist class with methods for adding, removing, and reordering songs.

### Challenge 2 · Explore shared methods

Check which properties belong to an instance and which come from its prototype.

## Modules and testing

### Challenge 1 · Extract utilities

Move sorting and filtering functions into an ES module and import them in a separate file.

### Challenge 2 · Test edge cases

Write tests for duplicate values, missing fields, and empty arrays.

## Project · Reading list

### Challenge 1 · Build the list

Create a page where readers can add books, mark them read, and filter by status.

### Challenge 2 · Restore a session

Save the reading list locally and handle missing or malformed saved data.

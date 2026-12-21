---
tags:
  - TypeScript
Description: "Use type inference, unions, generics and validation to build a typed task board."
Time: 2026-12-21
---

# TypeScript

## Type annotations and inference

### Challenge 1 · Type a function

Write a function that takes a name and returns a greeting.

Example

```typescript
function greet(name: string): string {
  return "Hello, " + name;
}

console.log(greet("Sam"));
```

### Challenge 2 · Inspect inference

Create an array of numbers and check what the compiler reports when you try to add a string.

## Arrays, tuples, and readonly values

### Challenge 1 · Model coordinates

Represent a point as a pair of numbers and calculate the distance between two points.

### Challenge 2 · Preserve an input array

Accept a readonly list of scores and return a sorted copy.

## Interfaces and type aliases

### Challenge 1 · Define a record

Describe a product with an identifier, price, and optional description.

### Challenge 2 · Combine data models

Create a cart item that includes product information and a quantity.

## Unions and narrowing

### Challenge 1 · Format identifiers

Accept a string or number and return a normalized string identifier.

### Challenge 2 · Handle unknown data

Write a type guard that checks whether an unknown value is a product.

## Functions and overloads

### Challenge 1 · Type a callback

Define a function that accepts a list of records and a predicate.

### Challenge 2 · Support two input forms

Use overloads to format a single date or an array of dates with matching return types.

## Generics and constraints

### Challenge 1 · Return the first item

Write a generic function that returns the first element or `undefined` for an empty array.

### Challenge 2 · Select a property

Use `keyof` to restrict a property lookup to keys present on the supplied object.

## Utility and mapped types

### Challenge 1 · Create an update type

Use `Partial` and `Omit` to model editable fields while protecting the identifier.

### Challenge 2 · Map form errors

Create a mapped type that assigns an optional validation message to each form field.

## Discriminated unions

### Challenge 1 · Represent request states

Model idle, loading, success, and failure states so only successful responses carry data.

### Challenge 2 · Check every branch

Use `never` to catch unhandled states in a switch statement.

## Classes and composition

### Challenge 1 · Implement a repository

Create an in-memory repository that implements a typed storage interface.

### Challenge 2 · Swap implementations

Inject a second storage implementation without changing the calling code.

## Async functions and runtime validation

### Challenge 1 · Parse a response

Read a local JSON fixture as `unknown` and validate its fields before using it.

### Challenge 2 · Return a typed result

Return either validated data or a descriptive error from an asynchronous function.

## Compiler settings and testing

### Challenge 1 · Enable strict checks

Enable strict mode and handle nullable values without non-null assertions.

### Challenge 2 · Test public types

Add tests for valid function calls and use `@ts-expect-error` to check invalid calls.

## Project · Typed task board

### Challenge 1 · Design the data model

Define tasks, priorities, and allowed status transitions.

### Challenge 2 · Persist the board

Validate saved JSON before restoring tasks and describe any invalid records.

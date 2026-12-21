---
tags:
  - JavaScript/Study Guide
Description: "A study guide to JavaScript fundamentals, branching, loops, collections, functions and scope."
Time: 2026-12-21
---

# JavaScript Notes · Handwritten study guide

A reading guide to the 49-page handwritten JavaScript notebook. Page numbers follow the original PDF.

### Language fundamentals

| Pages | Topic | Key idea |
| --- | --- | --- |
| 1–2 | JavaScript and ECMAScript | Brendan Eich developed JavaScript at Netscape. ECMAScript defines the language standard, which TC39 maintains. |
| 3 | Variables | Use `const` for bindings that stay fixed and `let` for values that need reassignment. Older code often uses `var`. |
| 4–5 | Types and conversion | JavaScript has primitive values and objects. Use `Number(value)` and `String(value)` for explicit conversion. |
| 6 | Strings | Indexes start at zero. Methods such as `trim()`, `slice()`, and `toUpperCase()` return new strings. |
| 7–8 | Missing values and large integers | A missing property usually evaluates to `undefined`. Use `null` for an intentional absence and `BigInt` for integers beyond the safe range of `Number`. |
| 9–11 | Conditions and equality | A ternary expression selects one of two values. Strict equality avoids type coercion. An empty array is truthy, while an empty string is falsy. |

### Branching and repetition

- **Pages 12–14.** A flowchart helps trace decisions. Use `if` for conditions and `switch` for distinct cases. A `break` ends a switch branch.
- **Pages 15–17.** A `for` loop groups initialization, a condition, and an update. A `while` loop tests before each iteration. A `do...while` loop runs its body at least once.
- **Pages 18–19.** A function declaration names parameters. A call supplies arguments. Functions group reusable work behind a name.

### Arrays and objects

- **Pages 20–22.** Arrays can grow and contain mixed types. Use `push` and `pop` at the end, or `unshift` and `shift` at the beginning. Both `sort` and `reverse` modify the original array.
- **Pages 23–25.** Assigning an object to another variable shares its reference. Spread syntax makes a shallow copy. Destructuring assigns values by position, and a rest element collects the remaining values.
- **Pages 26–28.** Dot notation accesses a known property. Brackets support dynamic keys. A `for...in` loop visits enumerable string keys, including inherited ones.
- **Pages 29–30.** `Object.keys`, `Object.values`, and `Object.entries` list an object’s own enumerable string properties. Object destructuring can supply defaults for missing values.

### Functions and scope

- **Pages 31–33.** Arrow functions use concise syntax. Function declarations can be called before their declaration. Accessing a `let` or `const` binding before initialization raises a reference error.
- **Pages 34–35.** Lexical scope determines which variables a function can access. `let` and `const` are block-scoped, while `var` is function-scoped inside a function.
- **Pages 36–39.** Default parameters handle omitted or undefined arguments. Rest parameters collect extra arguments. Destructured parameters unpack objects, and callbacks pass behavior into another function.

### Collections and object behavior

- **Pages 40–41.** A `Set` stores unique values in insertion order. Its main methods include `add`, `delete`, `has`, and `clear`.
- **Pages 42–43.** A `Map` accepts keys of any type. Use `set` and `get` to store and retrieve entries, and `keys` to iterate over keys.
- **Pages 44–45.** A method is a function stored on an object. For an ordinary method call, the object before the dot supplies `this`.
- **Pages 46–47.** `call` takes separate arguments and `apply` takes an array-like collection. `bind` returns a function with a chosen receiver.
- **Pages 48–49.** Objects can share methods through a prototype. Calling a constructor with `new` creates an object, links its prototype, and invokes the constructor with that object as `this`.

---
tags:
  - JavaScript/Operators
Description: "Examples of arithmetic, assignment, comparison, logical, unary and conditional operators."
Time: 2026-12-13
---

# Chapter 3 · Operators

- Operators are special symbols or keywords in JavaScript used to perform operations on values(operands).

- You’ll use them in calculations, comparisons, logic, assignments, and even type checks.

- Think of them as the verbs of your code — they act on data.

### 1. Arithmetic Operators
**Used for basic math.**

```js
+ // addition

- // subtraction

* // multiplication

/ // division

% // modulus (remainder)

** // exponentiation (power)
```
**Example:**

```js
let a = 10, b = 3;

console.log(a + b); // 13

console.log(a % b); // 1

console.log(2 ** 3); // 8
```

### 2. Assignment Operators
**Assign values to variables.**

```js
= // assigns value

+= // a += b => a = a + b

-= // a -= b

*=, /=, %=
```
**Example:**
```js
let score = 5;

score += 2; // score = 7
```

### 3. Comparison Operators

**Used in condition checks.**
```js
== // equal (loose, comaprision and value check, type not check)

=== // equal (strict – value + type)

!= // not equal (loose)

!== // not equal (strict)

> < >= <=
```

**Example:**
```js
console.log(5 == "5"); // true

console.log(5 === "5"); // false
```

### 4. Logical Operators
**Used to combine multiple conditions.**
```js
&& // AND – both Side must be true

|| // OR – either one true

! // NOT – negates truthiness
```

**Example:**
```js
let age = 20, hasID = true;

if (age >= 18 && hasID) {

console.log("Allowed");

}
```


### 5. Unary Operators
**Used on a single operand.**
```js
+ // tries to convert to number

- // negates

++ // increment

-- // decrement

typeof // returns data type
```
**Example:**
```js
let x = "5";

console.log(+x); // 5 (converted to number)
```

### 6. Ternary Operator (Conditional)
**Shorthand for** if...else
```js
condition ? valueIfTrue : valueIfFalse
```
**Example:**
```js
let score = 80;

let grade = score > 50 ? "Pass" : "Fail";
```

### 7. typeof 
- it is use with Primitive (string, number, boolean, null, undefined, symbol, bigint) value
```js
typeof 123 // "number"

typeof "hi" // "string"

typeof null // "object" (JS bug) <-- Problem

typeof [] // "object" <-- Problem

typeof {} // "object"  <-- problem

typeof function(){} // "function"
```

#### Common Confusions

"5" + 1 **is** "51" **(string concat), but** "5" - 1 **is** 4 **(number subtract)**

!!value **is a quick trick to convert anything into a boolean**

**Pre-increment (++i) vs post-increment (i++) return different results**


#### Operators make logic happen.

They help you make decisions, combine values, and create expressions.

**Try to:**

**Use** === **instead of** == **to avoid type bugs.**

**Use ternary for quick decisions, not complex ones.**

**Think in truthy/falsy when using** && **,** || **,** ! 


### 8. Instanceof
- it always work with reference value ( *arrays, objects, functions
          []      {}       ()* )
- it is use to find Oregon of value

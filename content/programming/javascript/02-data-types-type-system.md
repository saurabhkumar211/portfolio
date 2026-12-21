---
tags:
  - JavaScript/Data Types Type System
Description: "Explore JavaScript’s primitive and reference values, type checks and conversions."
Time: 2026-12-12
---

# Chapter 2 · Data Types + Type System

### 📦 What Are Data Types?

- **In JavaScript, every**

- **value has a type.**

- **These types define what kind of data is being stored — a number, text, boolean, object, etc.**

### **There are two categories:**

**Primitive types – stored directly.**

**Reference types – stored as memory references.**
1. Primitives → Values that give you a real, independent copy when copied
- Types: string, number, boolean, null, undefined, symbol, bigint

2. Reference → Values that do not give you a real copy when copied; instead, you get a reference
- (link) to the original parent
- Types: arrays, objects, functions
          []      {}       ()


### 1. Primitive
#### 1. String
```js
	 ''  -> Single quotes
	 ""  -> double quotes
	 ``  -> backticks
```
#### 2. Number
```js
 12 -> integer number
 12.3 -> integer number
```

#### 3. Boolean
```js
True 
False
```

#### 4. Null 
> **`null`** means you have intentionally assigned no value (an empty value on purpose).
> 
> **Example:** Suppose I have 5 students, and I don't know yet who will be selected. In that case, I can assign `null` as a placeholder value until someone is chosen.

```js
let selectedStudent = null; // Intentionally empty for now
```

#### 5. Undefined
> *undefined* means you created a variable without giving it a value, so JavaScript assigns `undefined` to it by default.

```js
let selectedStudent; // Value is automatically `undefined`
```

#### 6. Symbol
// Symbol → Creates a unique, unchangeable (immutable) value
Eg: 1
```js
let u1 = Symbol("uid");
let u2 = Symbol("uid");
```

```js
console.log(u1 === u2); // false (Even with the same description, every Symbol is guaranteed to be unique)
```

Eg: 2
```js
let obj = {
  uid: 1,
  name: "harsh",
  age: 12,
  email: "test@test.com",
};

let u1 = Symbol("uid");
obj[u1] = "001"; // Adds a new unique property without overwriting `uid: 1`

console.log(obj.uid);  // 1 (Original `uid` stays safe)
console.log(obj[u1]);  // "001" (Stored separately under the Symbol key)

```


#### 7. Bigint
> **BigInt:** Regular integers in JavaScript have a maximum safe limit, which is `Number.MAX_SAFE_INTEGER` (`9007199254740991`). If you go beyond this limit, JavaScript loses precision and gives inaccurate math results. To safely store and calculate numbers larger than this limit, we use **`BigInt`** by adding an `n` to the end of the number.


```js
// 1. Problem with regular Numbers past MAX_SAFE_INTEGER
let max = Number.MAX_SAFE_INTEGER; // 9007199254740991
console.log(max + 1); // 9007199254740992 ✅
console.log(max + 2); // 9007199254740992 ❌ (Wrong! Lost precision)

// 2. Solution using BigInt (add 'n' at the end)
let bigNum = 9007199254740991n;
console.log(bigNum + 2n); // 9007199254740993n ✅ (Accurate!)
```


### 2. Reference
> **Reference Types:** Unlike primitives, these types store a reference (memory address) rather than a direct copy. If you copy one to another variable and change it, the original also changes.

#### 1. Arrays `[]`

An **Array** stores an ordered list of multiple items inside square brackets `[]`.

```js
let fruits = ["apple", "banana", "mango"];
console.log(fruits[0]); // "apple"
```



#### 2. Objects `{}`

An **Object** stores related data as `key: value` pairs inside curly braces `{}`.

```js
let user = {
  name: "Harsh",
  age: 22
};
console.log(user.name); // "Harsh"
```



#### 3. Functions `()`

A **Function** is a reusable block of code that performs a specific task when called using parentheses `()`.

```js
function greet(name) {
  return "Hello " + name;
}
console.log(greet("Harsh")); // "Hello Harsh"
```

### Dynamic Typing
- Dynamic Typing → JavaScript does not have static typing; it uses dynamic typing.
- This means you can change a variable's data type at any time because types are flexible (dynamic).

```js
let data = 12;        // Number
data = "Harsh";       // Changed to String (Allowed!)
data = true;          // Changed to Boolean (Allowed!)
```

### typeof Quirks
- typeof Quirks → Unexpected results returned by the `typeof` operator in JavaScript

```js
typeof null;        // "object"   (Famous historical JS bug—null is actually a primitive!)
typeof [];          // "object"   (Arrays are technically objects under the hood)
typeof NaN;         // "number"   (Not-a-Number is still classified as a numeric type)
typeof function(){}; // "function" (Functions are objects, but `typeof` gives them a special label)
```

### Type Coercion **(Auto-Conversion)** 
### Type Coercion → JavaScript automatically converts one data type into another when comparing or operating on them.

// ==  (Loose Equality)  → Converts types first, then compares values
// === (Strict Equality) → Compares BOTH value and data type without converting (Recommended!)

```js
console.log(5 == "5");   // true  (String "5" is coerced into Number 5)
console.log(5 === "5");  // false (Different types: Number vs String)
console.log(1 == true);  // true  (Boolean true is coerced into 1)
console.log(1 === true); // false (Different types: Number vs Boolean)


"5" + 1 // "51"  → number converted to string
"5" - 1 // 4   → string converted to number
true + 1 // 2
null + 1 // 1

undefined + 1 // NaN


```

### Truthy vs. Falsy Values
### Truthy vs. Falsy → How JavaScript evaluates non-boolean values inside conditions (like `if` statements).

// Falsy Values (Only 7 values in JS are falsy — everything else is truthy!):
// false, 0, -0, 0n (BigInt zero), "", null, undefined, NaN

// Truthy Values → Everything not on the falsy list above:
// "0", "false", " ", [], {}, function(){}

```js
if ("0") {
  console.log("Runs! Because a non-empty string is truthy.");
}

if (0) {
  console.log("Does not run! Because 0 is falsy.");
}


if ("0") {

console.log("Runs"); // "0" is a non-empty string = truthy

}

```

> Falsy Values → Always evaluate to `false` in boolean contexts (like `if` conditions)
> 0, false, "", null, undefined, NaN, document.all  ──▶ false

> Truthy Values → Everything else in JavaScript evaluates to `true`
> Rest all (e.g., "0", "false", [], {}, -1, " ")     ──▶ true

```js
// Quick Trick: Use `!!` (double NOT) to check if any value is truthy or falsy
console.log(!!0);            // false
console.log(!!document.all); // false
console.log(!!"hello");      // true
console.log(!![]);           // true
```

### Type Coercion (+ vs - Operators)
- Type Coercion → A concept where JavaScript automatically converts one data type into another.
- The `+` operator does BOTH addition and string concatenation (joining text).
- If either side is a string, JS converts the other side to a string and joins them:
```js
"5" + 1;  // "51" (Number 1 is coerced into String "1")
```
- The `-`, `*`, and `/` operators ONLY do math.
- So JS converts strings into numbers to perform the calculation:
```js
"5" - 1;  // 4    (String "5" is coerced into Number 5)
```

```js
"5" + 1 // "51" "5" - 1 // 4 true + 1 // 2

null + 1 // 1

undefined + 1 // NaN

→ number converted to string

→ string converted to number
```



Question To solve: 
// Predict the result: true + false, null + 1, 5 + "5", !!undefined

---
tags:
  - JavaScript/Functions
Description: "Define functions, pass arguments, return values and work with default and rest parameters."
Time: 2026-12-12
---

# Chapter 6 · Functions

### What are Functions?
- Functions are *blocks of reusable logic*.
- Instead of repeating the same task again and again, wrap it in a function and *reuse it with different inputs*.

Think of a function like a vending machine:
- Input: you give money + item code
- Output: it gives you the item
- Logic: hidden inside

### Function Declarations
```js
function greet() {

console.log("Welcome to Sheryians!");

}

greet();
```
**You define it once, then call it whenever needed.**

### Parameters vs Arguments
```js
function greet(name) {

console.log("Hello " + name);

}

greet("Harsh");
```
- name **is a parameter**

- "Harsh" **is the argument you pass**

### Return Values
```js
function sum(a, b) {

return a + b;

}

let total = sum(5, 10); // total is 15
```
- return **sends back a result to wherever the function was called**

- **After** return **, function exits**

### Function Expressions
```js
const greet = function () {

console.log("Hello!");

};
```
- **Cleaner syntax**

- **No own** this **, no** arguments **object**

### Default + Rest + Spread
```js
function multiply(a = 1, b = 1) {

return a * b;

}

function sum(...nums) {

return nums.reduce((acc, val) => acc + val, 0);

}

let nums = [1, 2, 3];

console.log(sum(...nums)); // Spread
```
- a = 1 **→ default parameter**

- ...nums **→ rest parameter**

- ...nums **(in call) → spread operator**

### First-Class Functions
**JavaScript treats functions as `values`:**

- **Assign to variables**

- **Pass as arguments**

- **Return from other functions**

```js
function shout(msg) {

return msg.toUpperCase();

}

function processMessage(fn) {

console.log(fn("hello"));

}

processMessage(shout);
```

### Higher-Order Functions (HOF)
- **Functions that accept other functions or return functions.**
```js
function createMultiplier(x) {

return function (y) {

return x * y;

};

}

let double = createMultiplier(2);

console.log(double(5)); // 10
```
### Closures & Lexical Scope
- **Closures =**

**when a function remembers its parent scope, even after the parent has finished.**
```js
function outer() {

let count = 0;

return function () {

count++;

console.log(count);

};

}

let counter = outer();

counter(); // 1

counter(); // 2
```
- **Even after** outer **is done,** counter **still remembers** count **.**

### IIFE – Immediately Invoked Function Expression
```js
(function () {

console.log("Runs immediately");

})();
```
**Used to create private scope instantly.**

### Hoisting: Declarations vs Expressions
```js
hello(); // works

function hello() {

console.log("Hi");

}
greet(); // error

const greet = function () {

console.log("Hi");

};
```

**Declarations are hoisted**

**Expressions are not**

### Common Confusions
- **Arrow functions don’t have their own** this

- **You can’t break out of** forEach

- **Closures often trap old variable values**

- **Return vs console.log – don't mix them up**

Note:
**Functions are your `logic blocks + memory holders (via closure)`.**

**They keep your code `clean, DRY, and reusable.`**

 **Practice Zone**

**1.** **Write a BMI calculator function**

**2.** **Create a greet function with default name**

**3.** **Sum all numbers using rest parameter**

**4.** **Create a closure counter function**

**5.** **Write a function that returns another function**

**6.** **Use a function to log even numbers in array**

**7.** **Create a pure function to add tax**
**8. Use IIFE to show welcome message**

**9. Write a discount calculator (HOF style)**

**10. Make a toUpperCase transformer using HOF**

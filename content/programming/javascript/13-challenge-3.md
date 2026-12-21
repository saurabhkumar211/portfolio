---
tags:
  - JavaScript/Challenge-3
Description: "Diagnose and correct errors involving block scope, hoisting and variable declarations."
Time: 2026-12-16
---

# Challenge 3 · Scope and hoisting errors

The following program contains multiple errors. Identify each error, explain why it occurs and rewrite the program so that it produces the expected output.

```js
console.log(employeeName); 
let employeeName = "Saurabh";

const salary = 30000;
salary += 5000;

let age = 25;
let age = 26;

if (true) {
    let bonus = 5000;
}

console.log(bonus);

console.log(`Employee: ${employeeName}`);
console.log(`Salary: ${salary}`);
console.log(`Age: ${age}`);
```

**Expected output after fixing:**

```js
Employee: Saurabh
Salary: 35000
Age: 26
Bonus: 5000
```

Remove the initial debugging log and avoid duplicate output.

**Restriction:** Do not fix every error by replacing all declarations with `var`.

Concepts: Block scope, hoisting, TDZ, reassignment, redeclaration.
Target time: 15 minutes
### Solution
```js
// console.log(employeeName);        <- TDZ
let employeeName = "Saurabh"; 

// const salary = 30000;         <- reassign 
let salary = 30000;
salary += 5000;

let age = 25;
age = 26;

let bonus;   //     <--  before condition need Initalization 
if (true) {
  bonus = 5000;
}


console.log(`Employee: ${employeeName}`);
console.log(`Salary: ${salary}`);
console.log(`Age: ${age}`);
console.log(`Bonus: ${bonus}`)        // <- print
```

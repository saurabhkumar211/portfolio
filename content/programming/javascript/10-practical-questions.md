---
tags:
  - JavaScript/Practice
Description: "Short exercises in formatting profile data, calculating shopping totals and checking JavaScript values."
Time: 2026-12-13
---

# Practical coding questions

### Q01. Personal profile generator

Create variables for your name, age, profession, city and employment status. Print a formatted introduction using template literals. Increment your age by one and print the updated value.

**Expected output:**

```js
Name: Saurabh
Age: 25
Profession: Security Analyst
City: Bhopal
Employed: false
Age next year: 26
```

Concepts: let, const, data types, template literals.

```js
//Declare variable

const name = "Saurabh";
let age = 25;
const profession = "Security Analyst";
const city = "Bhopal";
const isEmployed = false;

console.log(`Name: ${name}
Age: ${age}
profession: ${profession}
City: ${city}
Employed: ${isEmployed}`)

age++
console.log(`Age next year: ${age}`)

```

- Used `const` for variables that do not require reassignment.  
- Used `let` for `age` because its value changes.
- Used appropriate string, number and boolean data types.
- Used template literals and string interpolation correctly.
- Used the increment operator `age++` correctly.
- Avoided unnecessary code.

### **improvements**

Your code has no logical errors. However, I recommend two minor formatting improvements:
- Add semicolons for consistent coding style.
- Capitalize `profession:` to match the other output labels.

### Q02 Shopping bill calculator

Calculate the total price of a product, apply a 10% discount, and then add 18% GST to the discounted amount.

**Input:**

```
const price = 500;
const quantity = 3;
const discount = 10;
const gst = 18;
```

**Expected output:**

```
Subtotal: 1500
Discount: 150
Amount after discount: 1350
GST: 243
Final amount: 1593
```

Concepts: Arithmetic operators, variables, calculations.



```js
const price = 500;
const quantity = 3;
const discount = 10;
const gst = 18;

const subtotal = 500 * 3
const discountAmount = (subtotal * discount) / 100;
const amountAfterDiscount = subtotal - discountAmount;
const gstAmount = (amountAfterDiscount * gst) / 100;
const final = amountAfterDiscount + gstAmount;
console.log(`Subtotal: ${subtotal}
Discount: ${discount}
Amount After Discount: ${amountAfterDiscount}
GST: ${gstAmount}
Final amount: ${final}`)
```

Extend your existing program with the following requirements:
- If the subtotal is ₹5,000 or more, apply a 20% discount.
- If the subtotal is ₹2,000 or more but below ₹5,000, apply a 10% discount.
- Otherwise, apply a 5% discount.
- If the final amount after GST is below ₹1,000, add a ₹100 delivery charge.

```js
const price = 500;
const quantity = 3;
const gst = 18;

const subtotal = price * quantity;

let discount = 0;

if (subtotal >= 5000) {
  discount = 20;
} else if (subtotal >= 2000) {
  discount = 10;
} else {
  discount = 5;
}

const discountAmount = (subtotal * discount) / 100;
const amountAfterDiscount = subtotal - discountAmount;
const gstAmount = (amountAfterDiscount * gst) / 100;
let final = amountAfterDiscount + gstAmount; // Changed const to let

let deliveryprice = 0;
if (final < 1000) { // Changed finalAmount to final
  deliveryprice = 100;
  final += deliveryprice;
}

console.log(`Subtotal: ${subtotal}
Discount: ${discountAmount}
Amount After Discount: ${amountAfterDiscount}
GST: ${gstAmount}
Delivery charge: ${deliveryprice}
Final amount: ${final}`);

```
### Q03 Data type analyzer

Write a program that identifies the data type of every element in the following array.

```
const values = [
    "JavaScript",
    100,
    true,
    undefined,
    null,
    123n,
    [],
    {},
    NaN
];
```

Your program should correctly distinguish arrays, null and NaN from ordinary objects and numbers.

Concepts: typeof, primitive types, arrays, conditional logic.


```js
const values = [
  "JavaScript",
  100,
  true,
  undefined,
  null,
  123n,
  [],
  {},
  NaN
];

for (const item of values) {
  let type = "";

  if (item === null) {
    type = "null";
  } else if (Array.isArray(item)) {
    type = "Array";
  } else if (Number.isNaN(item)) {
    type = NaN;
  } else {
    type = typeof item;
  }

  let displayValue = item;
  if (Array.isArray(item)) {
    displayValue = "[]";
  } else if (typeof item === "object" && item !== null) {
    displayValue = "{}";
  }
  console.log(`${String(displayValue).padEnd(10)}: ${type}`);
}


```

### Q04 Even or odd number checker

Write a program that determines whether a number is even or odd. Also determine whether it is positive, negative or zero.

| Input | Expected output |
| ----- | --------------- |
| 24    | Positive, Even  |
| -7    | Negative, Odd   |
| 0     | Zero, Even      |
| -10   | Negative, Even  |

Concepts: Modulus, comparison operators, if-else.

```js

function classifyNumber(n) {
  let sign;
  if (n > 0) {
    sign = "Positive";
  } else if (n < 0) {
    sign = "Negative";
  } else {
    sign = "Zero";
  }
  const parity = n % 2 === 0 ? "Even" : "Odd";
  return `${sign}, ${parity}`

}

for (const value of [24, -7, 0, -10]) {
  console.log(`${value} -> ${classifyNumber(value)}`);
}
```

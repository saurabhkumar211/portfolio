---
tags:
  - JavaScript/Challenge-7
Description: "Extract digits from a positive integer to calculate their sum, range and even or odd counts."
Time: 2026-12-16
---

# Challenge 7 · Number digit analyzer

`#JavaScript` `#WhileLoop` `#ArithmeticOperators` `#LogicBuilding`

**Difficulty:** Medium to challenging  
**Target time:** 25–30 minutes  
**Concepts:** `while` loop, modulus operator, division, conditional statements, counters and accumulators.

### **1. Problem statement**

Write a JavaScript program that extracts individual digits from a number and performs mathematical analysis on them.

### **2. Input**

```
const number = 58324;
```

### **3. Requirements**

**Implementation checklist**

0/10

Validate that the input is a positive integer.

Count the total number of digits.

Calculate the sum of all digits.

Find the largest digit.

Find the smallest digit.

Count even digits.

Count odd digits.

Reverse the original number.

Preserve the original number.

Display a formatted report.

### **4. Expected output**

```js
-------- Number Digit Analyzer --------

Original number: 58324
Total digits: 5
Sum of digits: 22
Largest digit: 8
Smallest digit: 2
Even digits: 3
Odd digits: 2
Reversed number: 42385
```


```js
const number = 58324;

if (
  typeof number !== "number" ||
  !Number.isSafeInteger(number) ||
  number <= 0
) {
  console.log("Invalid input. Enter a positive safe interger greater then 0");
} else {
  let temp = number;
  let totalDigits = 0;
  let digitSum = 0;
  let largestDigit = 0;
  let smallestDigit = 0;
  let evenDigits = 0;
  let oddDigits = 0;
  let reversedNumber = 0;

  while (temp > 0) {
    const digit = temp % 10;
    totalDigits++;
    digitSum += digit;

    if (digit > largestDigit) {
      largestDigit = digit;
    }

    if (digit < smallestDigit) {
      smallestDigit = digit;
    }

    if (digit % 2 === 0) {
      evenDigits++;
    } else {
      oddDigits++;
    }

    reversedNumber = reversedNumber * 10 + digit;
    temp = Math.floor(temp / 10);
  }

  console.log("-------- Number Digit Analyzer --------\n");
  console.log(`Original number: ${number}`);
  console.log(`Total digits: ${totalDigits}`);
  console.log(`Sum of digits: ${digitSum}`);
  console.log(`Largest digit: ${largestDigit}`);
  console.log(`Smallest digit: ${smallestDigit}`);
  console.log(`Even digits: ${evenDigits}`);
  console.log(`Odd digits: ${oddDigits}`);
  console.log(`Reversed number: ${reversedNumber}`);


}

```

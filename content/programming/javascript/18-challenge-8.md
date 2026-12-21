---
tags:
  - JavaScript/Challenge-8
Description: "Validate an inclusive range of integers and calculate separate counts and sums for even and odd numbers."
Time: 2026-12-19
---

# Challenge 8 · Number range analyzer

Write a program that analyzes all integers between a starting and ending number, inclusive.

**Input:**

```
const start = 1;
const end = 20;
```

Calculate the total numbers, even numbers, odd numbers, sum of even numbers, sum of odd numbers and sum of all numbers.

**Expected output:**

```
Start: 1
End: 20

Total numbers: 20
Even numbers: 10
Odd numbers: 10
Sum of even numbers: 110
Sum of odd numbers: 100
Total sum: 210
```

**Validation:** Reject non-integer inputs and cases where `start > end`.

**Concepts:** `for` loop, modulus, counters and accumulators.

**Target time:** 10 minutes.


```js
function analyzeRange(start, end) {
  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    throw new TypeError("Both start and end must be integers.");
  }

  if (start > end) {
    throw new RangeError("start must be less then or equal to end");
  }

  let totalNumber = 0;
  let evenCount = 0;
  let oddCount = 0;
  let evenSum = 0;
  let oddSum = 0;
  let totalSum = 0;

  for (let current = start; current <= end; current++) {
    totalNumber++;
    totalSum += current;

    if (current % 2 === 0) {
      evenCount++;
      evenSum += current;
    } else {
      oddCount++;
      oddSum += current;
    }
  }

  return {
    start,
    end,
    totalNumber,
    evenCount,
    oddCount,
    evenSum,
    oddSum,
    totalSum,
  };
}

function formateReport(starts) {
  return [
    `Start: ${starts.start}`,
    `End: ${starts.end}`,
    "",
    `Total number: ${starts.totalNumber}`,
    `Even number: ${starts.evenCount}`,
    `Odd numbers: ${starts.oddCount}`,
    `Sum of even numbers: ${starts.evenSum}`,
    `Sum of odd number: ${starts.oddSum}`,
    `Total sum: ${starts.totalSum}`,
  ].join("\n");
}

const start = 1;
const end = 20;

const result = analyzeRange(start, end);
console.log(formateReport(result));

```

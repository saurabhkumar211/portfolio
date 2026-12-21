---
tags:
  - JavaScript/Challenge-1
Description: "Calculate monthly and annual take-home pay from a base salary, allowances and a provident fund deduction."
Time: 2026-12-16
---

# Challenge 1 · Employee salary calculator

| Chapter | Topics                                              |
| ------- | --------------------------------------------------- |
| 01      | Variables, declarations, scope, hoisting, TDZ       |
| 02      | Data types, type coercion, truthy and falsy values  |
| 03      | Arithmetic, comparison, logical and unary operators |
| 04      | Conditional statements, switch-case                 |
| 05      | Loops, break, continue, nested loops                |


Write a program that calculates an employee's monthly and annual net salary.

**Input:**

```js
const employeeName = "Saurabh";
const basicSalary = 35000;
const hraPercentage = 20;
const daPercentage = 10;
const pfPercentage = 12;
```

**Requirements:**

- Calculate HRA and DA based on basic salary.
    
- Calculate gross salary.
    
- Deduct PF based on basic salary.
    
- Calculate monthly and annual net salary.
    

**Expected output:**

```js
Employee: Saurabh
Basic salary: 35000
HRA: 7000
DA: 3500
Gross salary: 45500
PF deduction: 4200
Monthly net salary: 41300
Annual net salary: 495600
```

Concepts: Variables, constants, arithmetic operators, template literals.
Target time: 10 minutes 

```js
const employeeName = "Saurabh";
const basicSalary = 35000;
const hraPercentage = 20;
const daPercentage = 10;
const pfPercentage = 12;

const hra = (basicSalary * hraPercentage) / 100;
const da = (basicSalary * daPercentage) / 100;
const pfDeduction = (basicSalary * pfPercentage) / 100;
const GrossSalary = basicSalary + hra + da;
const MonthlySalary = GrossSalary - pfDeduction;
const anuallSalary = MonthlySalary * 12;

const report = `Employee: ${employeeName}
Basic Salary: ${basicSalary}
HRA: ${hra}
DA: ${da}
Gross salary: ${GrossSalary}
PF deduction: ${pfDeduction}
Monthly net salary: ${MonthlySalary}
Anumal net salary: ${anuallSalary}`;

console.log(report);
```
 It take me around 20 minutes
#### what i need to improve
**Improvement 1 — Follow camelCase naming conventions**

In JavaScript, ordinary variable names generally follow camelCase.

| Your variable   | Recommended variable |
| --------------- | -------------------- |
| `GrossSalary`   | `grossSalary`        |
| `MonthlySalary` | `monthlyNetSalary`   |
| `anuallSalary`  | `annualNetSalary`    |
| `hra`           | `hraAmount`          |
| `da`            | `daAmount`           |

There are four common naming conventions:

| Convention       | Example          | Common usage                  |
| ---------------- | ---------------- | ----------------------------- |
| camelCase        | `grossSalary`    | Variables and functions       |
| PascalCase       | `GrossSalary`    | Classes and constructors      |
| snake_case       | `gross_salary`   | Common in Python              |
| UPPER_SNAKE_CASE | `MONTHS_IN_YEAR` | Fixed configuration constants |

Your variable names are valid JavaScript, but consistent naming improves maintainability.
### Question Bonus coding challenge — Dynamic salary calculator

**Difficulty:** Medium  
**Concepts:** Conditional statements, logical operators, variables and arithmetic.

Extend your existing program by introducing the following rules.

| Basic salary             | HRA | DA  |
| ------------------------ | --- | --- |
| Below ₹25,000            | 10% | 5%  |
| ₹25,000 to below ₹50,000 | 20% | 10% |
| ₹50,000 and above        | 30% | 15% |

Additional requirements:

- PF deduction remains 12% of basic salary.
    
- Deduct 10% tax from the monthly salary after PF if it exceeds ₹50,000.
    
- Give a ₹5,000 performance bonus if the employee rating is 4 or higher.
    
- Reject negative, zero or invalid basic salary values.
    
- Reject ratings outside the range of 1–5.
    
- Include all calculations in the salary report.
    

**Input:**

```
const employeeName = "Saurabh";
const basicSalary = 60000;
const performanceRating = 4;
```

**Expected output:**

```
Employee: Saurabh
Basic salary: 60000
HRA: 18000
DA: 9000
Gross salary: 87000
PF deduction: 7200
Salary after PF: 79800
Tax deduction: 7980
Performance bonus: 5000
Monthly net salary: 76820
Annual net salary: 921840
```

For this exercise, assume the performance bonus is monthly and added after tax. These are fictional payroll rules for coding practice.

**Restriction:** Use only Chapters 1–5 concepts. Do not use custom functions.

Code:
```js
const employeeName = "Saurabh";
const basicSalary = 60000;
const performanceRating = 4;

const isValidSalary =
  typeof basicSalary === "number" &&
  Number.isFinite(basicSalary) &&
  basicSalary > 0;

const isValidRating = typeof performanceRating === "number" && Number.isFinite(performanceRating) && performanceRating >= 1 && performanceRating <= 5;

if (!isValidSalary) {
  console.log("Invalid basic salary. Enter a positive finite number.");
} else if (!isValidRating) {
  console.log("Invalid performance Rating. Enter a number from 1 to 5.");
} else {
  let hraPercentage = 0;
  let daPercentage = 0;

  if (basicSalary < 25000) {
    hraPercentage = 10;
    daPercentage = 5;
  } else if (basicSalary < 50000) {
    hraPercentage = 20;
    daPercentage = 10;
  } else {
    hraPercentage = 30;
    daPercentage = 15;
  }

  const pfPercentage = 12;
  const hra = (basicSalary * hraPercentage) / 100;
  const da = (basicSalary * daPercentage) / 100;
  const grossSalary = basicSalary + hra + da;

  const pfDeduction = (basicSalary * pfPercentage) / 100;
  const salaryAfterPF = grossSalary - pfDeduction;

  let textDeduction = 0;
  if (salaryAfterPF > 50000) {
    textDeduction = (salaryAfterPF * 10) / 100;
  }

  let performanceBonus = 0;
  if (performanceRating >= 4) {
    performanceBonus = 5000;
  }
  const monthlyNetSalary = salaryAfterPF - textDeduction + performanceBonus;
  const annualNetSalary = monthlyNetSalary * 12;

  const report = `Employee: ${employeeName}
Basic Salary: ${basicSalary}
HRA: ${hra}
DA: ${da}
Gross salary: ${grossSalary}
PF deduction: ${pfDeduction}
Salary after PF ${salaryAfterPF}
Tax dection: ${textDeduction}
Performance bonus: ${performanceBonus}
Monthly net salary: ${monthlyNetSalary}
Annual net salary: ${annualNetSalary}`;

  console.log(report);
}
```
> It take me around 25 minutes
### What i improve 
**Improvement 1 — Format long conditional expressions**

Your rating validation works correctly, but writing everything on one line makes it harder to read.

```
const isValidRating =
  typeof performanceRating === "number" &&
  Number.isFinite(performanceRating) &&
  performanceRating >= 1 &&
  performanceRating <= 5;
```

This makes each validation requirement independently visible.

**Improvement 2 — Avoid unnecessary initialization**

You wrote:

```
let hraPercentage = 0;
let daPercentage = 0;
```

You can simply write:

```
let hraPercentage;
let daPercentage;
```

Every branch of your `if-else` statement assigns values to these variables, so initializing them to zero is unnecessary.

**Improvement 3 — Use ternary operators for simple conditions**

**Your implementation:**

```
let performanceBonus = 0;

if (performanceRating >= 4) {
  performanceBonus = 5000;
}
```

**Alternative implementation:**

```
const performanceBonus =
  performanceRating >= 4 ? 5000 : 0;
```

Both are correct. The second version is more concise and allows you to use `const`.

You can apply the same approach to tax calculations.

```
const taxDeduction =
  salaryAfterPF > 50000
    ? (salaryAfterPF * 10) / 100
    : 0;
```

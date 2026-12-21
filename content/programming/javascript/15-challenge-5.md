---
tags:
  - JavaScript/Challenge-5
Description: "Validate HTTP status codes, count responses by category and calculate the success rate."
Time: 2026-12-16
---

# Challenge 5 · HTTP status code classifier

Build a console-based program that classifies HTTP status codes from a predefined array.

```js
const statusCodes = [
    100, 200, 201, 204,
    301, 302, 304,
    400, 401, 403, 404, 429,
    500, 502, 503,
    999
];
```

**Classification rules:**

|Range|Category|
|---|---|
|100–199|Informational|
|200–299|Success|
|300–399|Redirection|
|400–499|Client Error|
|500–599|Server Error|
|Outside these ranges|Invalid|

**Expected output:**

```js
100 : Informational
200 : Success
201 : Success
204 : Success
301 : Redirection
302 : Redirection
304 : Redirection
400 : Client Error
401 : Client Error
403 : Client Error
404 : Client Error
429 : Client Error
500 : Server Error
502 : Server Error
503 : Server Error
999 : Invalid

--- Summary ---
Total status codes: 16
Informational: 1
Success: 3
Redirection: 3
Client errors: 5
Server errors: 3
Invalid: 1
```

**Bonus:** Calculate the percentage of successful responses out of all supplied values.

Concepts: for-of, counters, logical operators, comparison operators.Target time: 20 minutes


### Solution
```js
const statusCodes = [
  100, 200, 201, 204,
  301, 302, 304,
  400, 401, 403, 404, 429,
  500, 502, 503,
  999
];

let informational = 0;
let success = 0;
let redirection = 0;
let clientError = 0;
let serverError = 0;
let invalid = 0;

for (const code of statusCodes) {
  let category = "Invalid"

  if (code >= 100 && code <= 199) {
    category = "Informational";
    informational++;
  } else if (code >= 200 && code <= 299) {
    category = "Success";
    success++;
  } else if (code >= 300 && code <= 399) {
    category = "Redirection";
    redirection++;
  } else if (code >= 400 && code <= 499) {
    category = "Client Error";
    clientError++;
  } else if (code >= 500 && code <= 599) {
    category = "Server Error";
    serverError++;
  } else {
    invalid++;
  }

  console.log(`${code} : ${category}`)
}

const totalCode = statusCodes.length;
const successPrcentage = totalCode > 0 ? (success / totalCode) * 100 : 0;

console.log("\n---------Summary----------");
console.log(`Total status code: ${totalCode}`);
console.log(`Informational: ${informational}`);
console.log(`Success: ${success}`);
console.log(`Redirection: ${redirection}`);
console.log(`Client error: ${clientError}`);
console.log(`Server error: ${serverError}`);
console.log(`Invalid: ${invalid}`);
console.log(`Success rate: ${successPrcentage.toFixed(2)}%`);
```

### where i improve 
### **Improvement 1 — Input validation and type coercion**

Your program works correctly for the provided array. However, consider these additional inputs:

```
const statusCodes = [
  200,
  "200",
  200.5,
  null,
  undefined,
  NaN,
  Infinity,
  -200
];
```

Your current implementation incorrectly accepts `"200"` and `200.5` as successful HTTP status codes.

Why?

```
console.log("200" >= 200); // true
console.log("200" <= 299); // true

console.log(200.5 >= 200); // true
console.log(200.5 <= 299); // true
```

JavaScript's relational operators can perform automatic type coercion. Additionally, your range checks do not distinguish integers from decimal numbers.

You can solve both problems using:

```
Number.isInteger(code)
```

For example:

```
console.log(Number.isInteger(200));      // true
console.log(Number.isInteger("200"));    // false
console.log(Number.isInteger(200.5));    // false
console.log(Number.isInteger(NaN));      // false
console.log(Number.isInteger(Infinity)); // false
```

Add a validation condition before classification.

```
if (!Number.isInteger(code)) {
  invalid++;
} else if (code >= 100 && code <= 199) {
  category = "Informational";
  informational++;
}
```

This is an additional robustness improvement beyond the original supplied inputs.

### **Improvement 2 — Naming conventions**

Your variable names are valid, but you can make them more descriptive.

|Your variable|Recommended|
|---|---|
|`informational`|`informationalCount`|
|`success`|`successCount`|
|`redirection`|`redirectionCount`|
|`clientError`|`clientErrorCount`|
|`serverError`|`serverErrorCount`|
|`invalid`|`invalidCount`|
|`totalCode`|`totalCodes`|

Adding `Count` communicates that these variables store quantities rather than actual HTTP responses.

### **Improvement 3 — Simplify range conditions**

Your current implementation:

```
if (code >= 100 && code <= 199) {
  // Informational
} else if (code >= 200 && code <= 299) {
  // Success
}
```

Once you have validated that the status code is an integer between 100 and 599, you can simplify the conditions:

```
if (code < 200) {
  // Informational
} else if (code < 300) {
  // Success
} else if (code < 400) {
  // Redirection
} else if (code < 500) {
  // Client Error
} else {
  // Server Error
}
```

Because an `else if` chain evaluates conditions sequentially, the earlier branches already eliminate the lower ranges.

### **Improvement 4 — Consistent coding style**

Add the missing semicolons:

```
let category = "Invalid";

console.log(`${code} : ${category}`);
```

Also, change `Total status code` to `Total status codes`.

### **4. Improved version of your code**

I've preserved your original approach while adding stricter validation and simplifying the conditional logic. No custom functions or advanced array methods are required.

```

const statusCodes = [
  100, 200, 201, 204,
  301, 302, 304,
  400, 401, 403, 404, 429,
  500, 502, 503,
  999
];

let informationalCount = 0;
let successCount = 0;
let redirectionCount = 0;
let clientErrorCount = 0;
let serverErrorCount = 0;
let invalidCount = 0;

for (const code of statusCodes) {
  let category = "Invalid";

  // Validate the status code
  if (
    !Number.isInteger(code) ||
    code < 100 ||
    code > 599
  ) {
    invalidCount++;
  } else if (code < 200) {
    category = "Informational";
    informationalCount++;
  } else if (code < 300) {
    category = "Success";
    successCount++;
  } else if (code < 400) {
    category = "Redirection";
    redirectionCount++;
  } else if (code < 500) {
    category = "Client Error";
    clientErrorCount++;
  } else {
    category = "Server Error";
    serverErrorCount++;
  }

  console.log(`${code} : ${category}`);
}

// Calculate statistics
const totalCodes = statusCodes.length;

const successPercentage =
  totalCodes > 0
    ? (successCount / totalCodes) * 100
    : 0;

// Generate summary
const report = `
--------- Summary ----------
Total status codes: ${totalCodes}
Informational: ${informationalCount}
Success: ${successCount}
Redirection: ${redirectionCount}
Client errors: ${clientErrorCount}
Server errors: ${serverErrorCount}
Invalid: ${invalidCount}
Success rate: ${successPercentage.toFixed(2)}%`;

console.log(report);
```

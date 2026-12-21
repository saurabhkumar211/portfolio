---
tags:
  - JavaScript/Challenge-2
Description: "Distinguish finite numbers and numeric strings from invalid inputs in an array."
Time: 2026-12-16
---

# Challenge 2 · Numeric input validator

Create a program that checks whether each value in an array is a valid finite number, a numeric string, or an invalid numeric input.
```js
const values = [
    "100",
    200,
    "hello",
    "",
    "  ",
    null,
    undefined,
    true,
    NaN,
    Infinity,
    "-25",
    "3.14"
];
```

```js
Expected output:
"100"     : Numeric string
200       : Valid number
"hello"   : Invalid
""        : Invalid
"  "      : Invalid
null      : Invalid
undefined : Invalid
true      : Invalid
NaN       : Invalid
Infinity  : Invalid
"-25"     : Numeric string
"3.14"    : Numeric string

Valid numbers: 1
Numeric strings: 3
Invalid inputs: 8
```


Pay particular attention to JavaScript's automatic type conversion.
Concepts: typeof, Number(), NaN, type coercion, strict equality, loops.Target time: 15 minutes

```js
const values = [
  "100",
  200,
  "hello",
  "",
  "  ",
  null,
  undefined,
  true,
  NaN,
  Infinity,
  "-25",
  "3.14"
];

let validNumber = 0;
let numericStrings = 0;
let invaildInputs = 0;

for (const value of values) {
  let status = "Invalid";


  if (typeof value === "number" && Number.isFinite(value)) {
    status = "Valid Number";
    validNumber++;
  } else if (typeof value === "string" && value.trim() !== "") {
    const num = Number(value);
    if (Number.isFinite(num)) {
      status = "Numeric string"
      numericStrings++;
    } else {
      invaildInputs++;
    }
  } else {
    invaildInputs++;
  }

  const label = typeof value === "string" ? `"${value}"` : String(value);
  console.log(`${label.padEnd(10)} : ${status}`);

}

console.log();
console.log(`Valid number: ${validNumber}`);
console.log(`Numeric strings: ${numericStrings}`);
console.log(`Invalid inputs: ${invaildInputs}`);
```
it take 30 minutes 
### what i improve -
1. Avoid unnecessary initialization in past question that i follow :
```js
let validNumbers ; 
let numericStrings ; 
let invalidInputs ;
```
- **First match (`validNumbers++`):** `undefined` is converted to `NaN` for numeric addition, and `NaN + 1` stays **`NaN`**.

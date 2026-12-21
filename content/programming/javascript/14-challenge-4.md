---
tags:
  - JavaScript/Challenge-4
Description: "Calculate an electricity bill using progressive rates and report the cost for each usage tier."
Time: 2026-12-16
---

# Challenge 4 · Electricity bill calculator

Calculate an electricity bill using progressive slab rates.

```
const units = 350;
```

| Units consumed  | Rate per unit |
| --------------- | ------------- |
| First 100 units | ₹3            |
| Next 100 units  | ₹5            |
| Next 100 units  | ₹7            |
| Above 300 units | ₹10           |

Add a fixed service charge of ₹100.

**Expected output:**

```
Units consumed: 350

First 100 units: 300
Next 100 units: 500
Next 100 units: 700
Remaining 50 units: 500

Electricity charge: 2000
Service charge: 100
Total bill: 2100
```

Test your program with these values:

| Units | Expected total |
| ----- | -------------- |
| 0     | ₹100           |
| 50    | ₹250           |
| 100   | ₹400           |
| 150   | ₹650           |
| 300   | ₹1,600         |
| 350   | ₹2,100         |
| 500   | ₹3,600         |

Reject negative units and non-numeric inputs. These are fictional billing rates for programming practice.

Concepts: Arithmetic, comparison operators, if-else-if, conditional logic.Target time: 20 minutes

### Solution
```js
const units = 350;
const serviceCharge = 100;

if (typeof units !== "number" || !Number.isFinite(units) || units < 0) {
  console.log("Invalid units. Enter a non-negative.");

} else {
  let slab1Units = 0;
  let slab2Units = 0;
  let slab3Units = 0;
  let remainingUnits = 0;

  if (units <= 100) {
    slab1Units = units;
  } else if (units <= 200) {
    slab1Units = 100;
    slab2Units = units - 100;
  } else if (units <= 300) {
    slab1Units = 100;
    slab2Units = 100;
    slab3Units = units - 200;
  } else {
    slab1Units = 100;
    slab2Units = 100;
    slab3Units = 100;
    remainingUnits = units - 300;
  }
  const first100 = slab1Units * 3;
  const next100 = slab2Units * 5;
  const third100 = slab3Units * 7;
  const remainingcharge = remainingUnits * 10;

  const electricityCharge =
    first100 + next100 + third100 + remainingcharge;

  const totalBill = electricityCharge + serviceCharge;



  console.log(`Units consumed: ${units}\n`);

  console.log(`First 100 units: ${first100}`);
  console.log(`Next 100 units: ${next100}`);
  console.log(`Remaining 50 units: ${remainingcharge}\n`);

  console.log(`Electricity charge: ${electricityCharge}`);
  console.log(`Service charge: ${serviceCharge}`);
  console.log(`Total bill: ${totalBill}`);



}
```

### what i improve
### **Mistake 1 — Missing third slab in the report**

You correctly calculated:

```js
const third100 = slab3Units * 7;
```

However, you forgot to display it in your report.

Add:

```js
console.log(`Third 100 units: ${third100}`);
```

Your total bill is correct, but the displayed breakdown is incomplete.

### **Mistake 2 — Hardcoded output label**

**Your code:**

```js
console.log(`Remaining 50 units: ${remainingcharge}\n`);
```

This works for 350 units, but if consumption changes to 500 units, the label will still display `Remaining 50 units`.

**Correct approach:**

```js
console.log(`Remaining ${remainingUnits} units: ${remainingCharge}\n`);
```

Always use dynamic values when the output depends on the input.

### **Mistake 3 — Naming and error messages**

|Your code|Recommended|
|---|---|
|`remainingcharge`|`remainingCharge`|
|`first100`|`slab1Charge`|
|`next100`|`slab2Charge`|
|`third100`|`slab3Charge`|
|`Enter a non-negative.`|`Enter a non-negative finite number.`|

The name `slab1Charge` is more descriptive because the first slab may contain fewer than 100 units.

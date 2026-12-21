---
tags:
  - JavaScript/Variables Declarations
Description: "Compare var, let and const through examples of scope, hoisting, reassignment and redeclaration."
Time: 2026-12-12
---

# Chapter 1 · Variables & Declarations

### What is JavaScript?

- **JavaScript** is a programming language used to make websites **interactive and dynamic**.
- It was created by **Brendan Eich in 1995**.
- JavaScript is standardized and developed through **ECMAScript**.
- The **TC39 committee** of **Ecma International** is responsible for developing and maintaining the ECMAScript standard.
- **ES5** stands for **ECMAScript 5**.
- **ES6** stands for **ECMAScript 2015** and introduced many modern JavaScript features.

> console.log() function is predominantly used for debugging purposes.
### Hero (Veriable)

Var , let , Const

### 1. var — Old and Risky

var is the older way to declare variables in JavaScript.

- Introduced before modern JavaScript (ES6).
- Function-scoped → it is not limited to { } blocks.
- Can be reassigned.
- Can also be redeclared with the same name.
- It is hoisted, so before the declaration its value is undefined.
- In a browser, a global var becomes a property of the window object.

```Javascript
var name = "Saurabh";

var name = "Rahul";  // ✅ allowed
name = "Amit";       // ✅ allowed

console.log(name);   // Amit
```


### What is Declaration and Initalization

Eg:

```Javascript
Var a;   // delcare karna

Var a = 12;  //declare and Initalization (First time add value karna)

```

### var vs let

| Feature | `var` | `let` |
| --- | --- | --- |
| Introduced | Older JavaScript | ES6 (2015) |
| Scope | **Function scope** | **Block scope** |
| Redeclare | ✅ Yes | ❌ No |
| Reassign | ✅ Yes | ✅ Yes |
| Hoisted | ✅ Yes, value is `undefined` | ✅ Yes, but cannot be used before declaration |
| Recommended today | ❌ Generally avoid | ✅ Preferred |

### 2. let variable

- let is a modern way to create a variable in JavaScript.
- It was introduced in ES6 (2015).

#### Creating a variable

```Javascript
let age = 27;
```

Here:

- let → creates the variable
- age → variable name
- 27 → value

#### You can change the value

```Javascript
let age = 27;

age = 28;

console.log(age); // 28
```

*So, let allows reassignment.*

#### You cannot declare the same variable again in the same scope

```Javascript
let age = 27;

let age = 28; // ❌ Error
```

But you can change its value:

```Javascript
let age = 27;

age = 28; // ✅
```

#### let is block-scoped

A block is code inside { }.

```Javascript
if (true) {
    let message = "Hello";
    
    console.log(message); // ✅ Hello
}

console.log(message); // ❌ Error
```

The message variable exists only inside the if block.

#### let and var difference

```Javascript
if (true) {
    var x = 10;
    let y = 20;
}

console.log(x); // ✅ 10
console.log(y); // ❌ Error
```

var → function scope
let → block scope

### Note

let = change the value ✅
let = redeclare ❌
let = block scoped ✅

### 3. const Variable

- const is used to create a variable whose binding cannot be reassigned after initialization.
- It was introduced in ES6 (2015).

#### Creating a const variable

```Javascript
const age = 27;
```

Here:

- const → creates the variable
- age → variable name
- 27 → value

#### You cannot reassign it

```Javascript
const age = 27;

age = 28; // ❌ Error
```

Once age gets a value, you cannot assign a new value to it.

#### const must be initialized

This is not allowed:

```Javascript
const age; // ❌ Error
```

You must give it a value when declaring it:

```Javascript
const age = 27; // ✅
```

#### const is block-scoped

Like let, const works inside its block.

```Javascript
if (true) {
    const name = "Saurabh";
    console.log(name); // ✅
}

console.log(name); // ❌ Error
```

#### const vs let

```Javascript
let age = 27;
age = 28;       // ✅ allowed
```

But

```Javascript
const age = 27;
age = 28;       // ❌ not allowed
```

### Note

let   → value can change
const → value cannot be reassigned

let   → change ✅
const → change ❌
both  → block scoped

### `var` vs `let` vs `const`

### `var`

- Old way to declare variables.
- Function-scoped.
- Can be **redeclared**.
- Can be **reassigned**.
- Can be declared without a value.
- Generally avoided in modern JavaScript.

### `let`

- Modern way to declare variables.
- Block-scoped.
- Cannot be **redeclared** in the same scope.
- Can be **reassigned**.
- Can be declared without a value.

### `const`

- Modern way to declare variables.
- Block-scoped.
- Cannot be **redeclared**.
- Cannot be **reassigned**.
- Must be **initialized** when declared.

### Remember

> **var → redeclare + reassign**  
> **let → reassign only**  
> **const → no reassignment


### Reassignment
```js
var a = 12;   
a = 32;      // without var or let reassignment value both are allow 

let b = 22;
b = 28;
```

### Redeclaration 

```js
var a = 12;   
var a = 32;      // without var or let reassignment value, but let ❌ not allow 

let b = 22;
var b = 28;
```

### Temporal Dead Zone (TDZ)
- **The Temporal Dead Zone, or TDZ, is basically the "danger zone" for a `let` or `const` variable before the code actually reaches the line where you declare it.** If you try to use the variable during that gap, JavaScript throws an error.
**R**eason

When JavaScript reads your code, it reserves memory for all variables first. Unlike `var`—which gets a default value of `undefined`—`let` and `const` stay completely empty and locked until the code reaches their exact line. This stops you from accidentally using variables too early.

**E**xample

javascript

```
console.log(age); // ❌ Error! `age` is in the TDZ

let age = 25;     // ✅ TDZ ends here, `age` is ready
```

Use code with caution.

**P**oint

Simply put, the TDZ just forces you to declare your `let` and `const` variables before you use them.

> TDZ - utna area jitne mein js ko pata to hai variable exist krta hai par wo aapko value nahi de sakta.
> and TDZ kitna hai , console.log se define value = 1 (Space line ko) hai gap ko kaha jata hai 
> ye var mai nai hota, baki sab mai hota hai .


### Hoisting impact per type
> Hoisting -> ek variable ko jab js mein banaate hai to wo variable do hisso mein toot jaata hai and uska declare part upar chala jaata hai uska initialization part neeche reh jata hai

>  **Hoisting:** When a variable is created in JavaScript, it breaks into two parts—its **declaration** part moves to the top, while its **initialization** part stays at the bottom.


```js
var a = undefined; // Declaration moves to the top
// ^
// |

var a = 12;        // Original line of code

// |
// v
a = 12;            // Initialization stays at the bottom

```

`var` ➔ Hoisted ➔ Initialized with `undefined`
`let` ➔ Hoisted ➔ ❌ Uninitialized (stays in TDZ)
`const` ➔ Hoisted ➔ ❌ Uninitialized (stays in TDZ)


---
---

> If you want to log two or more values, simply separate them with commas. 
> Spaces will be automatically added between each argument during concatenation:

```js
var thisvar = 'first value';
var thatvar = 'second value';
console.log("thisVar:", thisvar, "and thatvar", thatvar);

>> thisVar: first value and thatvar second value
```



Single line Comment //

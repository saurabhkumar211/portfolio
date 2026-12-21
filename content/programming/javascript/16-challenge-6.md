---
tags:
  - JavaScript/Challenge-6
Description: "Validate two players’ choices and decide who wins a round of rock, paper, scissors."
Time: 2026-12-16
---

# Challenge 6 · Rock, paper, scissors

`#JavaScript` `#ControlFlow` `#LogicalOperators` `#CodingChallenge`

**Difficulty:** Medium  
**Target time:** 15–20 minutes  
**Concepts:** Variables, strict equality, logical operators, conditional statements and input validation.

### 1. Problem statement

Write a JavaScript program that takes two players' choices, validates their inputs and determines the winner.

### 2. Input

```
const player1 = "rock";
const player2 = "scissors";
```

### 3. Game rules

|Player 1|Player 2|Result|
|---|---|---|
|Rock|Scissors|Player 1 wins|
|Paper|Rock|Player 1 wins|
|Scissors|Paper|Player 1 wins|
|Rock|Paper|Player 2 wins|
|Scissors|Rock|Player 2 wins|
|Paper|Scissors|Player 2 wins|
|Same choice|Same choice|Draw|


### 4. Expected output

```
------ Rock Paper Scissors ------

Player 1: rock
Player 2: scissors

Winner: Player 1
Reason: Rock beats Scissors
```
### Code
```js
const player1 = "rock";
const player2 = "scissors";

const isValidP1 =
  typeof player1 === "string" &&
  (player1 === "rock" || player1 === "paper" || player1 === "scissors");

const isValidP2 =
  typeof player2 === "string" &&
  (player2 === "rock" || player2 === "paper" || player2 === "scissors");

if (!isValidP1 || !isValidP2) {
  console.log("Error: Invalid choice");
  console.log("Please enter rock, paper, scissors");
} else {
  console.log("------- Rock Paper Scissors-------\n");
  console.log(`Player1: ${player1}`);
  console.log(`Player2: ${player2}\n`);
  if (player1 === player2) {
    console.log("Result: Draw");
  } else if (
    (player1 === "rock" && player2 === "scissors") ||
    (player1 === "paper" && player2 === "rock") ||
    (player1 === "scissors" && player2 === "paper")
  ) {
    let reason = "";
    if (player1 === "rock") {
      reason = "Rock beats Scissors";
    } else if (player1 === "paper") {
      reason = "Paper beats Rock";
    } else {
      reason = "Scissors beats Paper";
    }

    console.log("Winner: Player1");
    console.log(`Reason: ${reason}`);
  } else {
    let reason = "";
    if (player2 === "rock") {
      reason = "Rock beats Scissors";
    } else if (player2 === "paper") {
      reason = "Paper beats Rock";
    } else {
      reason = "Scissors beats Paper";
    }

    console.log("Winner: Player2");
    console.log(`Reason: ${reason}`);
  }
}
```

It take me around more then 30 minutes 
### what i improve 
### **Improvement 1 — Remove redundant type checks**

Your code:

```
const isValidP1 =
  typeof player1 === "string" &&
  (player1 === "rock" ||
   player1 === "paper" ||
   player1 === "scissors");
```

Because you are using strict equality against strings, the `typeof` check is technically unnecessary.

```
const isValidP1 =
  player1 === "rock" ||
  player1 === "paper" ||
  player1 === "scissors";
```

For example:

```
console.log(100 === "rock");  // false
console.log(null === "rock"); // false
console.log(true === "rock"); // false
```

Your original validation is not wrong. It is simply redundant for this particular implementation.

### **Improvement 2 — Follow the DRY principle**

You have repeated the following logic in both winning branches:

```
let reason = "";

if (player1 === "rock") {
  reason = "Rock beats Scissors";
} else if (player1 === "paper") {
  reason = "Paper beats Rock";
} else {
  reason = "Scissors beats Paper";
}
```

Then you repeat nearly identical code for Player 2.

Instead, determine the winner first, store the winning and losing choices, and generate the reason dynamically.

```
const winningChoice = player1;
const losingChoice = player2;

const reason = `${winningChoice} beats ${losingChoice}`;
```

Output:

```
rock beats scissors
```

This eliminates the need for additional nested conditional statements.

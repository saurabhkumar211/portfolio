---
tags:
  - Bash/Chapter-2
Description: "Choose a script interpreter, read user input, loop over values and check exit codes in Bash."
Time: 2026-10-31
---

# Chapter 2 · Scripts, loops, and user input

### 2.1 Script Fundamentals    
- **Shebang (`#!`)**: Placed at the very top of a script to define the interpreter (e.g., `#!/bin/bash`).

Here is how all the standard variations compare:

📊 Bash Shebang Breakdown

| Shebang Syntax            | 🧭 Portability                                                                                                | 🛡️ Security                                                                                   | ⚙️ Best Used For...                                                                                                                                 |
| ------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`#!/usr/bin/env bash`** | **Highest.** Works on almost all Linux distros, macOS, and BSD systems by searching the user's `$PATH`.       | **Lower.** Can be tricked if a malicious binary named `bash` is placed earlier in the `$PATH`. | **Cross-platform scripts**, open-source tools, and developer environments (macOS/Linux parity).                                                     |
| **`#!/bin/bash`** | **Medium.** Assumes Bash is in the root `/bin/` directory. (Fails on modern macOS out of the box or FreeBSD). | **Highest.** Hardcodes the exact system path, eliminating `$PATH` hijacking risks.             | **System administration**, internal corporate infrastructure, and strict Linux-only environments.                                                   |
| **`#!/bin/sh`**           | **High.** Targets the system's POSIX-compliant standard shell.                                                | **High.** Points directly to the system default shell.                                         | **Legacy portability.** Note: On Ubuntu/Debian, this runs `dash`, _not_ Bash. Advanced Bash-specific features (arrays, double brackets) will break. |
| **`#!/bin/bash --posix`** | **Medium.** Forces Bash into POSIX compliance mode.                                                           | **Highest.** Hardcoded and strict execution.                                                   | Testing compatibility or writing strict scripts without full POSIX shell switching.                                                                 |

---

The best choice for both macOS and every Linux distribution is **`#!/usr/bin/env bash`**.

- **Universal Portability:** It resolves location mismatches by dynamically searching the user's active `$PATH`.
- **Fixes macOS Paths:** It correctly detects custom Bash installations, such as those installed via Homebrew (`/opt/homebrew/bin/bash`).
- **Prevents Linux Crashes:** It ensures the system uses actual Bash rather than defaulting to restricted shells like `dash` on Ubuntu.
- **Standard Practice:** It is the modern industry standard for writing open-source, cross-platform scripts.

> **TIP Vim 😀**

- Press `o`: Insert text on a **new line below**.      
- Press `Shift + o`: Insert text on a **new line above**.
### 2.2 Loops in Bash

- **For Loop Syntax:**
    
    ```
    for thing in foo bar baz; do
        echo "The thing is $thing"
    done
    ```

### Debugging & Error Checking

- **`bash -n script.sh`**: Checks a script for syntax errors without executing it.
    
- **`echo $?`**: Prints the exit status of the last executed command.
    
    - `0` indicates success. A non-zero value indicates an error or issue.


### 2.3 User Input (`read`)

- **`read`**: A shell builtin used to accept input from the user.
    
- **Prompting for Input (`-p`)**:
    
    ```
    read -p "Enter your name: " name
    echo "Hello $name"
    ```
    
- **Executing Scripts with Arguments:**
    
    - Inside script: `name=$1` (where `$1` is the first positional argument passed from the terminal).
        
    - Run in terminal: `./hello.sh Saurabh` -> Output: `hello Saurabh`.

### 2.4 Conditional Statements (`if / else`)

- **Conditional Syntax with Fallback Input:**
    
    ```
    if [ -n "$1" ]; then
        name=$1
    else
        read -p "Enter your name: " name
    fi
    echo "Hello $name"
    ```
    
- **Logic:** It first checks if an argument was provided (`[ -n "$1" ]`). If not, it falls back to reading input from the user and then prints the greeting.

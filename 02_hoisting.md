# Hoisting

## What It Is

Hoisting is JavaScript’s behavior of moving declarations to the top of their scope during the Memory Creation Phase. Only declarations are hoisted, not initializations.

## How It Works


| Declaration         | Hoisted? | Initial Value        |
| ------------------- | -------- | -------------------- |
| `var`               | Yes      | `undefined`          |
| `function`          | Yes      | Full definition      |
| `let` / `const`     | Yes      | TDZ (unusable)       |
| Function expression | No       | `undefined` (if var) |


## Temporal Dead Zone (TDZ)

`let` and `const` are hoisted but stay in the TDZ until their declaration line. Accessing them before that causes a `ReferenceError`.

## Interview Points

- Function declarations are fully hoisted; function expressions are not.
- `var` can be used before declaration (returns `undefined`); `let`/`const` cannot.
- Prefer `let`/`const` to avoid hoisting-related bugs.


# let vs var vs const

## Quick Comparison

| Feature       | var        | let        | const      |
|---------------|------------|------------|------------|
| Scope         | Function   | Block      | Block      |
| Reassign      | Yes        | Yes        | No         |
| Redeclare     | Yes        | No         | No         |
| Hoisting      | Yes (undefined) | TDZ  | TDZ        |

## Scope

- **var** – Function-scoped; can “leak” out of blocks like `if` or `for`.
- **let / const** – Block-scoped; only visible inside `{}`.

## const and Objects

`const` prevents reassigning the variable, but you can still change object properties:

```js
const obj = { a: 1 };
obj.a = 2;  // OK
obj = {};   // TypeError
```

## Interview Points

- Use `const` by default; `let` when reassignment is needed; avoid `var`.
- `var` in loops can cause shared variable issues; `let` creates a new binding per iteration.

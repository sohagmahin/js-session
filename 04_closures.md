# Closures

## What It Is

A closure is a function that keeps access to variables from its outer (lexical) scope, even after that outer function has finished running.

## How It Works

When a function is created, it captures a reference to its surrounding scope. That scope stays in memory as long as the inner function can still be called.

## Common Uses

- **Data privacy** – Private variables via returned methods.
- **Partial application** – Fixing some arguments of a function.
- **Event handlers** – Callbacks that need to remember state.
- **Factories** – Functions that create configured functions.

## Interview Points

- Closures “close over” variables from their lexical environment.
- Useful for encapsulation and maintaining state.
- Watch for unintended closures in loops (e.g., `var` in `setTimeout`).

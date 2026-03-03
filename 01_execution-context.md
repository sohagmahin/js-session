# JavaScript Execution Context

## What It Is

The environment where JavaScript code is evaluated and executed. Each time code runs, the engine creates an execution context.

## Two Phases

1. **Memory Creation Phase** – Variables are allocated memory and initialized to `undefined`. Function declarations are stored in full.
2. **Code Execution Phase** – Code runs line by line. Assignments and logic are applied.

## Call Stack

Each function call creates a new execution context and pushes it onto the call stack. When the function returns, its context is popped. The stack is LIFO (Last In, First Out).

## Interview Points

- Global context is created first, then function contexts as functions are called.
- `var` variables are hoisted and initialized to `undefined` in the memory phase.
- Understanding the call stack helps explain execution order and stack traces.


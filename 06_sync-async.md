# Synchronous vs Asynchronous

## Synchronous

Code runs in order, one statement after another. Each line blocks until it finishes before the next runs.

## Asynchronous

Some operations (e.g. `setTimeout`, `fetch`, I/O) are offloaded. The rest of the code continues, and a callback runs later when the operation completes.

## Event Loop

1. **Call stack** – Executes synchronous code.
2. **Callback queue** – Holds callbacks from async APIs.
3. **Microtask queue** – Holds promise callbacks; runs before the callback queue.
4. **Event loop** – Moves tasks from queues to the call stack when it’s empty.

## Interview Points

- `setTimeout(fn, 0)` still runs after all synchronous code.
- Microtasks (promises) run before macrotasks (setTimeout, I/O).
- Async code never runs until the call stack is empty.

# Promises

## What It Is

A Promise represents the eventual result (or failure) of an asynchronous operation. It can be pending, fulfilled, or rejected.

## States

- **Pending** – Initial state; neither fulfilled nor rejected.
- **Fulfilled** – Operation completed successfully.
- **Rejected** – Operation failed.

## API

- `new Promise((resolve, reject) => { ... })` – Create a promise.
- `.then(onFulfilled, onRejected)` – Handle success or failure.
- `.catch(onRejected)` – Handle rejection.
- `.finally(onSettled)` – Run when the promise settles (success or failure).

## Chaining

`.then()` returns a new promise, so you can chain:

```js
fetch(url).then(r => r.json()).then(data => console.log(data));
```

## Interview Points

- Promises avoid callback nesting (“callback hell”).
- Errors propagate down the chain until a `.catch()` handles them.
- `Promise.all()` waits for all; `Promise.race()` returns when the first settles.

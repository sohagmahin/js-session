# Async/Await

## What It Is

Syntactic sugar over Promises. `async` functions always return a Promise. `await` pauses execution until a Promise settles, and can only be used inside `async` functions.

## Syntax

```js
async function fetchData() {
  const result = await somePromise();
  return result;
}
```

## Error Handling

Use `try/catch` for synchronous-style error handling:

```js
async function safeFetch() {
  try {
    const data = await fetch(url);
    return await data.json();
  } catch (err) {
    console.error(err);
  }
}
```

## Interview Points

- `async` functions always return a Promise (wraps non-Promise return values).
- `await` only pauses the current `async` function, not the whole program.
- `await` can be used with any thenable, not only native Promises.

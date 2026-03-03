/**
 * TOPIC: Promises
 *
 * Promise: represents eventual completion (or failure) of an async operation
 * States: pending -> fulfilled (resolve) or rejected (reject)
 * .then() for success, .catch() for errors, .finally() runs either way
 */

// ========== Example 1: Creating and consuming a Promise ==========
console.log("--- Example 1: Create and consume Promise ---");

const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Data fetched!");
  } else {
    reject("Something went wrong");
  }
});

promise
  .then((result) => console.log(result)) // "Data fetched!"
  .catch((err) => console.error(err))
  .finally(() => console.log("Done"));

// ========== Example 2: Promise chaining ==========
console.log("\n--- Example 2: Promise chaining ---");

Promise.resolve(10)
  .then((n) => n + 5)
  .then((n) => n * 2)
  .then((n) => {
    console.log("Result:", n); // 30
    return n;
  });

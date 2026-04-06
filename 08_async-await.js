/**
 * TOPIC: Async/Await
 *
 * async function always returns a Promise
 * await pauses execution until Promise settles (only inside async function)
 * Syntactic sugar over .then() - cleaner async code
 * Use try/catch for error handling
 */

// ========== Example 1: Basic async/await ==========
console.log("--- Example 1: Basic async/await ---");

async function fetchData() {
  const result = await Promise.resolve("Async data");

  console.log(result);
  return result;
}

fetchData().then((r) => console.log("Returned:", r));
// "Async data" then "Returned: Async data"

// ========== Example 2: Error handling with try/catch ==========
console.log("\n--- Example 2: try/catch with async ---");

async function mightFail() {
  try {
    const value = await Promise.reject("Oops!");
    console.log(value);
  } catch (err) {
    console.log("Caught:", err); // "Caught: Oops!"
  }
}

mightFail();

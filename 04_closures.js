/**
 * TOPIC: Closures
 *
 * A closure is when a function "remembers" its lexical scope
 * even when executed outside that scope.
 * Inner function has access to outer function's variables.
 */

// ========== Example 1: Basic closure - function remembers outer variable ==========
console.log("--- Example 1: Basic closure ---");

function outer() {
  const message = "Hello from outer";
  function inner() {
    console.log(message); // inner "closes over" message
  }
  return inner;
}

const fn = outer();
fn(); // "Hello from outer" - inner still has access to message

// ========== Example 2: Practical use - counter factory ==========
console.log("\n--- Example 2: Counter with closure ---");

function createCounter() {
  let count = 0;
  return {
    increment() {
      count++;
      return count;
    },
    getCount() {
      return count;
    },
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount()); // 2
// count is private - only accessible via returned methods
